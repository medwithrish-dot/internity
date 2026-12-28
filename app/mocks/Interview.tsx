"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Keyboard, LockKeyhole, Video, X } from "lucide-react";
import { interviewSet } from "../../lib/focusedSets";
import { interviewPoints } from "../../lib/mockInterviews";
import { fields, isField } from "./paths";
import VideoAnswer from "@/components/VideoAnswer";
import s from "./interview.module.css";

type Props = {
  role: string;
  focus?: string;
  set: number;
  company: string;
  onExit: () => void;
  onFinish: (score: number, checks: boolean[][]) => void;
};

function InterviewSession({
  role,
  focus,
  set,
  company,
  onExit,
  onFinish,
}: Props) {
  const list = useMemo(
    () => interviewSet(role, set, company, focus),
    [role, set, company, focus],
  );
  const [begun, begin] = useState(false);
  const [rows, save] = useState<boolean[][]>([]);
  const index = rows.length;
  function complete(row: boolean[]) {
    const next = [...rows, row];
    if (next.length === list.length) onFinish(interviewPoints(next), next);
    else save(next);
  }
  return (
    <section className={s.box} aria-label="Mock interview">
      <div className={s.top}>
        <div>
          <span>
            {company.trim() || "Interview practice"} · Set {set}
          </span>
          <h2>{isField(role) ? fields[role] : role}</h2>
        </div>
        <button type="button" onClick={onExit}>
          Exit <X aria-hidden size={17} />
        </button>
      </div>
      <div className={s.body}>
        {!begun ? (
          <>
            <h3>Five interview questions</h3>
            <p>
              Take 30 seconds to prepare and two minutes to answer each question
              and its follow-up. Mark your own response against four checkpoints
              worth five points each.
            </p>
            <ul className={s.features}>
              <li>
                <Keyboard aria-hidden /> Type your answers or practise aloud
                without a device.
              </li>
              <li>
                <Video aria-hidden /> Replay your video and retry the same
                question. A transcript score out of ten for each take is
                separate from your self-score.
              </li>
              <li>
                <LockKeyhole aria-hidden /> Review each answer before moving on.
                Clips and text clear as you progress. Optional live
                transcription can send speech to your browser’s provider.
              </li>
            </ul>
            <div className={s.action}>
              <small>
                Original practice scenarios. Your self-score is out of 100.
              </small>
              <button type="button" className="btn" onClick={() => begin(true)}>
                Start interview <ArrowRight size={17} aria-hidden />
              </button>
            </div>
          </>
        ) : (
          <VideoAnswer
            key={index}
            index={index}
            prompt={list[index]}
            complete={complete}
          />
        )}
      </div>
    </section>
  );
}

export default function Interview(props: Props) {
  return (
    <InterviewSession
      key={JSON.stringify([props.role, props.set, props.company, props.focus])}
      {...props}
    />
  );
}
