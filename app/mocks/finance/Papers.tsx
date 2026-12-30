"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Assessment, { AnswerReview, type Attempt } from "../Assessment";
import s from "../mocks.module.css";
import f from "./papers.module.css";
import { accounts, markets, type Paper } from "./cases";

import { reasoning } from "./reasoning";
import { critical } from "./critical";
import WorkStyle from "./WorkStyle";
export default function Papers({ buySide }: { buySide: Paper["items"] }) {
  const diligence: Paper = {
    title: "Buy-side · What changed?",
    summary:
      "Test a seller’s explanation against the figures. Work out which gains a buyer can count on." +
      (buySide.length === 4
        ? " Try four cases here. Premium includes all 16."
        : ""),
    minutes: buySide.length * 1.5,
    items: buySide,
  };
  const papers = [accounts, markets, reasoning, critical, diligence];
  const [timed, time] = useState(true);
  const [workplace, setWorkplace] = useState(false);
  const [paper, choose] = useState<Paper | null>(null);
  const [attempt, report] = useState<Attempt | null>(null);
  function open(target: Paper | null) {
    report(null);
    choose(target);
    window.scrollTo(0, 0);
  }
  function finish(result: Attempt) {
    report(result);
    window.scrollTo(0, 0);
  }
  if (workplace)
    return (
      <main className={s.shell}>
        <WorkStyle
          exit={() => {
            setWorkplace(false);
            window.scrollTo(0, 0);
          }}
        />
      </main>
    );
  if (paper) {
    const missed = paper.items.filter(
      (q, i) => attempt && q.answer !== attempt.answers[i],
    );
    return (
      <main className={s.shell}>
        {attempt ? (
          <section className={s.exam}>
            <button className={s.action} onClick={() => open(null)}>
              <ArrowLeft size={16} /> All finance papers
            </button>
            <div className={s.card}>
              <span className={s.kicker}>{paper.title}</span>
              <h1>
                {attempt.score}
                <span> / 100</span>
              </h1>
              <div className={s.buttons}>
                {missed.length > 0 && missed.length < paper.items.length && (
                  <button
                    className={s.primary}
                    onClick={() =>
                      open({
                        ...paper,
                        items: missed,
                        minutes: Math.ceil(
                          (paper.minutes * missed.length) / paper.items.length,
                        ),
                      })
                    }
                  >
                    Retry missed ({missed.length})
                  </button>
                )}
                <button className={s.secondary} onClick={() => open(paper)}>
                  Try again
                </button>
              </div>
              <AnswerReview questions={paper.items} attempt={attempt} />
            </div>
          </section>
        ) : (
          <Assessment
            title={paper.title}
            items={paper.items}
            minutes={paper.minutes}
            timed={timed}
            onExit={() => open(null)}
            onFinish={finish}
          />
        )}
      </main>
    );
  }
  return (
    <main className={s.shell}>
      <div className={s.exam}>
        <Link href="/mocks">
          <ArrowLeft size={16} /> Mock library
        </Link>
        <div>
          <h1>Finance assessments</h1>
          <p>
            Choose a paper and flag any questions you want to revisit. Submit to
            see the calculations and retry your mistakes.
          </p>
        </div>
        <div className={f.menu}>
          <div className={s.spread}>
            <h2>Practice papers</h2>
            <div className={s.segment}>
              <button aria-pressed={timed} onClick={() => time(true)}>
                Timed
              </button>
              <button aria-pressed={!timed} onClick={() => time(false)}>
                Untimed
              </button>
            </div>
          </div>
          {papers.map((p, i) => (
            <button
              id={p === diligence ? "buy-side" : undefined}
              className={f.paper}
              key={p.title}
              onClick={() => open(p)}
            >
              <span className={f.number}>{String(i + 1).padStart(2, "0")}</span>
              <span>
                <b>{p.title}</b>
                <span>{p.summary}</span>
                <small>
                  {p.items.length} questions ·{" "}
                  {timed ? p.minutes + " minutes" : "Untimed"}
                </small>
              </span>
              <ArrowRight size={20} />
            </button>
          ))}
        </div>
        <div className={f.menu}>
          <button
            className={f.extra}
            onClick={() => {
              setWorkplace(true);
              window.scrollTo(0, 0);
            }}
          >
            <span>
              <b>Workplace judgement</b>
              <small>
                Rank responses to two scenarios and explore six work
                preferences. Untimed and unscored.
              </small>
            </span>
            <ArrowRight size={20} />
          </button>
        </div>
        <div className={s.spread}>
          <Link href="/coding/python/desk-ledger">
            Code a trading ledger <ArrowRight size={16} />
          </Link>
          <Link href="/games/banking/exhibits">
            Data tables &amp; logic <ArrowRight size={16} />
          </Link>
          <Link href="/mocks?role=banking&mode=video">
            Banking interviews <ArrowRight size={16} />
          </Link>
        </div>
        <small>
          Original Internity practice based on common assessment formats. All
          companies and figures in the exercises are fictional. Scores stay on
          this page.
        </small>
      </div>
    </main>
  );
}
