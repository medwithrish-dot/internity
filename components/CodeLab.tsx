"use client";
import { useState, useEffect, useCallback } from "react";
import { useCodeRunner } from "@/lib/useCodeRunner";
import { setPythonProgress, usePythonProgress } from "@/lib/usePythonProgress";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Play,
  RotateCcw,
  Timer,
  Lightbulb,
  CodeXml,
  FileText,
  Expand,
  Shrink,
} from "lucide-react";
import type { Task } from "@/lib/challenges";
import type { TestOutput } from "@/lib/runPython";
import { rows, type Notebook } from "@/lib/notebook";
import { useNotebook } from "@/lib/useNotebook";
import { format } from "@/lib/types";
const Editor = dynamic(() => import("./CodeEditor"), {
  ssr: false,
  loading: () => <div className="codeMirror">Loading editor…</div>,
});
function display(value: unknown): string {
  if (typeof value === "boolean") return value ? "True" : "False";
  if (value === null) return "None";
  if (Array.isArray(value)) return "[" + value.map(display).join(", ") + "]";
  if (typeof value === "object")
    return (
      "{" +
      Object.entries(value)
        .map(([k, v]) => JSON.stringify(k) + ": " + display(v))
        .join(", ") +
      "}"
    );
  return JSON.stringify(value);
}
export default function CodeLab({
  q,
  initial,
  canSync,
  track,
  next,
}: {
  q: Task;
  initial: Notebook;
  canSync: boolean;
  track: string;
  next?: Pick<Task, "id" | "title">;
}) {
  const { book, save, error, saving } = useNotebook(initial);
  const local = usePythonProgress(!canSync);
  const synced = rows(book, "code").some((i) => i.id === q.id);
  const done = synced || local.has(q.id);
  const home = "/coding/python";
  const [source, write] = useState(q.starter),
    [version, reset] = useState(0),
    [taskTab, tab] = useState("Problem"),
    [custom, input] = useState(JSON.stringify(q.tests[0].args)),
    [customMode, setCustom] = useState(false),
    [output, show] = useState<TestOutput[]>([]),
    [message, notice] = useState(""),
    [full, expand] = useState(false);
  const [deadline, clock] = useState(0),
    [left, tick] = useState(0);
  const { runCode, running, cancel } = useCodeRunner();
  function record(solved: boolean) {
    if (!canSync && !setPythonProgress(q.id, solved))
      notice("This browser couldn’t save your progress.");
    if (canSync && solved !== synced)
      void save("code", q.id, solved ? true : null);
  }
  useEffect(() => {
    if (!deadline) return;
    const t = setInterval(() => {
      const l = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      tick(l);
      if (!l) clearInterval(t);
    }, 250);
    return () => clearInterval(t);
  }, [deadline]);
  const change = useCallback(
    (s: string) => {
      cancel();
      write(s);
      show([]);
      notice("");
    },
    [cancel],
  );
  function run(one: boolean) {
    cancel();
    notice("");
    show([]);
    setCustom(one);
    let cases = q.tests;
    if (one) {
      try {
        const args = JSON.parse(custom);
        if (!Array.isArray(args) || args.length !== q.tests[0].args.length)
          throw Error();
        cases = [{ args, expected: undefined }];
      } catch {
        notice(
          "Enter a JSON array with " +
            q.tests[0].args.length +
            " arguments, like " +
            JSON.stringify(q.tests[0].args) +
            ".",
        );
        return;
      }
    }
    runCode(
      source,
      cases,
      (results) => {
        show(results);
        if (
          !one &&
          (!done || (canSync && !synced)) &&
          results.length === q.tests.length &&
          results.every((x) => x.passed)
        )
          record(true);
      },
      notice,
    );
  }
  const passed = output.filter((x) => x.passed).length;
  const complete =
    output.length > 0 && !customMode && passed === q.tests.length;
  return (
    <main className="lab wrap stack">
      <div className="row spread">
        <Link className="link" href={home}>
          <ArrowLeft size={17} /> Python challenges
        </Link>
        <div className="row">
          {done && (
            <>
              <span className="row good">
                <CheckCircle2 size={18} />
                Solved
              </span>
              <button
                className="link"
                disabled={saving}
                onClick={() => {
                  if (
                    confirm("Remove this completion from your coding progress?")
                  )
                    record(false);
                }}
              >
                Mark unsolved
              </button>
            </>
          )}
          <button
            className="link"
            onClick={() => {
              tick(q.minutes * 60);
              clock(deadline ? 0 : Date.now() + q.minutes * 60000);
            }}
          >
            <Timer size={17} />
            {deadline
              ? left
                ? format(left) + " · Stop"
                : "Time up · Reset"
              : "Try " + q.minutes + " min"}
          </button>
        </div>
      </div>
      <div>
        <span className="eyebrow">
          {track} · {q.concept}
        </span>
        <h1>{q.title}</h1>
      </div>
      <div className={"labGrid " + (full ? "wideLab" : "")}>
        {!full && (
          <div className="panel stack lesson">
            <div className="miniTabs">
              {["Problem", "Learn", "Solution"].map((t) => (
                <button
                  key={t}
                  aria-pressed={t === taskTab}
                  onClick={() => tab(t)}
                >
                  {t}
                </button>
              ))}
            </div>
            {taskTab === "Problem" ? (
              <>
                <p>{q.brief}</p>
                {q.tests.slice(0, 2).map((t, i) => (
                  <div key={i}>
                    <b>Example {i + 1}</b>
                    <pre>
                      solve({t.args.map(display).join(", ")}){"\n"}→{" "}
                      {display(t.expected)}
                    </pre>
                  </div>
                ))}
                <details>
                  <summary>
                    <Lightbulb size={17} /> Show a hint
                  </summary>
                  <p>{q.hint}</p>
                </details>
                <button className="link" onClick={() => tab("Learn")}>
                  Teach me this concept <ArrowRight size={16} />
                </button>
              </>
            ) : taskTab === "Learn" ? (
              <>
                <h3>{q.concept}</h3>
                <p>{q.lesson}</p>
                <div className="notice">
                  <b>Try this first</b>
                  <p>{q.hint}</p>
                </div>
                <p>
                  Use print(value) to inspect a variable. Return your final
                  answer from solve.
                </p>
                <Link href="/coding/python" className="link">
                  Open the Python walkthrough
                </Link>
              </>
            ) : (
              <>
                <h3>One approach</h3>
                <pre>{q.solution}</pre>
                <b>Time and memory</b>
                <p>{q.cost}</p>
                <div className="notice">
                  <b>Explain it aloud</b>
                  <p>{q.probe}</p>
                </div>
              </>
            )}
          </div>
        )}
        <section className="stack editorWrap">
          <div className="editorBox">
            <div className="row spread codeTop">
              <span className="row">
                <CodeXml size={18} /> solution.py
              </span>
              <span className="row">
                <button
                  title="Reset starter code"
                  aria-label="Reset code"
                  onClick={() => {
                    if (
                      source === q.starter ||
                      confirm("Replace your edits with the starter code?")
                    ) {
                      change(q.starter);
                      reset(version + 1);
                    }
                  }}
                >
                  <RotateCcw size={17} />
                </button>
                <button
                  aria-label="Toggle editor width"
                  onClick={() => expand(!full)}
                >
                  {full ? <Shrink size={17} /> : <Expand size={17} />}
                </button>
              </span>
            </div>
            <Editor key={version} initial={q.starter} change={change} />
            <div className="row spread runBar">
              <span>MicroPython · Runs locally</span>
              {running && (
                <button type="button" className="link" onClick={cancel}>
                  Stop run
                </button>
              )}
              <button
                className="btn"
                data-run
                disabled={running || saving}
                onClick={() => run(false)}
              >
                <Play size={15} fill="currentColor" />
                {running ? "Running…" : "Run tests"}
              </button>
            </div>
          </div>
          <div className="panel stack testPanel">
            <div className="row spread">
              <b className="row">
                <FileText size={17} />
                Test results
              </b>
              {!!output.length && !customMode && (
                <strong className={complete ? "good" : "bad"}>
                  {passed} / {q.tests.length} passed
                </strong>
              )}
            </div>
            {!output.length && !message && (
              <small>
                Run all {q.tests.length} tests with Ctrl or ⌘ + Enter. Edits
                stay on this page.{" "}
                {canSync
                  ? "Only completion syncs to your notebook."
                  : "Only completion is saved in this browser."}{" "}
                MicroPython supports a subset of the standard library.
              </small>
            )}
            {(message || error) && <p role="alert">{message || error}</p>}
            {complete && (
              <div role="status" className="notice">
                <b>All tests passed</b>
                <p>{q.probe}</p>
                <Link
                  className="link"
                  href={next ? home + "/" + next.id : home + "#exercises"}
                >
                  {next ? "Next · " + next.title : "Review your challenges"}{" "}
                  <ArrowRight size={16} />
                </Link>
              </div>
            )}
            {output.map((o, i) => (
              <details key={i} open={customMode || !o.passed}>
                <summary
                  className={customMode ? "" : o.passed ? "good" : "bad"}
                >
                  {customMode
                    ? "Custom output"
                    : "Test " +
                      (i + 1) +
                      (o.passed ? " · Passed" : " · Check result")}
                </summary>
                <pre>
                  {!customMode &&
                    "Arguments  " +
                      display(q.tests[i].args) +
                      "\nExpected   " +
                      display(q.tests[i].expected) +
                      "\n"}
                  {o.error || "Returned   " + display(JSON.parse(o.actual))}
                  {o.logs.length ? "\nConsole    " + o.logs.join("\n") : ""}
                </pre>
              </details>
            ))}
            <details>
              <summary>Try your own input</summary>
              <label>
                Arguments as a JSON array
                <input
                  value={custom}
                  maxLength={2000}
                  onChange={(e) => {
                    input(e.target.value);
                    show([]);
                  }}
                />
              </label>
              <button
                className="link"
                disabled={running}
                onClick={() => run(true)}
              >
                Run example
              </button>
            </details>
          </div>
        </section>
      </div>
    </main>
  );
}
