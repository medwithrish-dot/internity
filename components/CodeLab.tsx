"use client";
import { useState, useEffect, useCallback, useRef } from "react";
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
import { challenges, tracks, type Task } from "@/lib/challenges";
import type { TestOutput } from "@/lib/runCode";
import { rows, type Notebook } from "@/lib/notebook";
import { useNotebook } from "@/lib/useNotebook";
import { format } from "@/lib/types";
const Editor = dynamic(() => import("./CodeEditor"), {
  ssr: false,
  loading: () => <div className="codeMirror">Loading editor…</div>,
});
export default function CodeLab({
  q,
  initial,
}: {
  q: Task;
  initial: Notebook;
}) {
  const { book, save, error, saving } = useNotebook(initial);
  const done = rows(book, "code").some((i) => i.id === q.id);
  const next = challenges[challenges.findIndex((t) => t.id === q.id) + 1];
  const [source, write] = useState(q.starter),
    [version, reset] = useState(0),
    [taskTab, tab] = useState("Problem"),
    [custom, input] = useState(JSON.stringify(q.tests[0].args)),
    [customMode, setCustom] = useState(false),
    [output, show] = useState<TestOutput[]>([]),
    [message, notice] = useState(""),
    [running, wait] = useState(false),
    [full, expand] = useState(false);
  const [deadline, clock] = useState(0),
    [left, tick] = useState(0);
  const runRef = useRef<Worker | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const cancel = useCallback(() => {
    runRef.current?.terminate();
    runRef.current = null;
    clearTimeout(timer.current);
  }, []);
  useEffect(() => cancel, [cancel]);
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
      wait(false);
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
    wait(true);
    function fail() {
      cancel();
      wait(false);
      notice(
        "The runner stopped. Check for an infinite loop or refresh to reload the editor.",
      );
    }
    try {
      const worker = new Worker(
        new URL("../lib/code.worker.ts", import.meta.url),
        { type: "module" },
      );
      runRef.current = worker;
      timer.current = setTimeout(fail, 8000);
      worker.onerror = fail;
      worker.onmessage = ({ data }) => {
        cancel();
        wait(false);
        if (data.error) {
          notice(data.error);
          return;
        }
        show(data.results);
        if (!one && !done && data.results.every((x: TestOutput) => x.passed))
          void save("code", q.id, true);
      };
      worker.postMessage({ source, cases });
    } catch {
      fail();
    }
  }
  const passed = output.filter((x) => x.passed).length;
  const complete =
    output.length > 0 && !customMode && passed === q.tests.length;
  return (
    <main className="lab wrap stack">
      <div className="row spread">
        <Link className="link" href="/coding/challenges">
          <ArrowLeft size={17} /> Challenges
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
                    void save("code", q.id, null);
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
          {tracks[q.track]} · {q.concept}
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
                      solve({t.args.map((x) => JSON.stringify(x)).join(", ")})
                      {"\n"}→ {JSON.stringify(t.expected)}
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
                  Use console.log(value) to inspect a variable. Return your
                  final answer from solve. The examples use JavaScript.
                </p>
                <Link href="/coding/lessons" className="link">
                  Open the coding handbook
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
                <CodeXml size={18} /> solution.js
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
              <span>JavaScript · Runs locally</span>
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
                stay on this page. Only completion is saved.
              </small>
            )}
            {(message || error) && <p role="alert">{message || error}</p>}
            {complete && (
              <div role="status" className="notice">
                <b>All tests passed</b>
                <p>{q.probe}</p>
                <Link
                  className="link"
                  href={
                    next
                      ? "/coding/challenges/" + next.id
                      : "/coding/hackathons"
                  }
                >
                  {next ? "Next · " + next.title : "Try a hackathon brief"}{" "}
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
                      JSON.stringify(q.tests[i].args) +
                      "\nExpected   " +
                      JSON.stringify(q.tests[i].expected) +
                      "\n"}
                  {o.error || "Returned   " + o.actual}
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
