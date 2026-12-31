import Link from "next/link";
import { findCareer, cleanCompany, planQuery } from "@/lib/careerPaths";
import { viewer } from "@/lib/store";
import Scheme from "./Scheme";
import s from "../stages.module.css";
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ career?: string; company?: string }>;
}) {
  const p = await searchParams,
    chosen = findCareer(p.career),
    career = chosen.role === "law" ? chosen : findCareer("law"),
    company = cleanCompany(p.company),
    query = planQuery(career.id, company);
  const { user } = await viewer();
  return (
    <main className={s.wrap}>
      <Link href={"/plan" + query} className="link">
        ← Your law plan
      </Link>
      <h1>On the vacation scheme</h1>
      <p>
        {company || career.name} · Practise a week on a fictional client matter,
        from your first instructions to the training contract interview.
      </p>
      <section className={s.path}>
        <details>
          <summary>Before day one</summary>
          <p>
            Check the timetable, dress guidance, travel and any access needs.
            Read a public matter from your seat and prepare one question about
            the client’s decision. Ask how work is allocated and how the firm
            assesses you for a training contract.
          </p>
          <p>
            Use the firm’s systems for live work. Keep client names, documents
            and private feedback out of personal notes and practice tools.
          </p>
        </details>
      </section>
      <Scheme
        key={query}
        storageKey={"internity.placement.v1." + (user?.id ?? "guest") + query}
      />
      <div className={s.links}>
        <Link href={"/plan/law" + query + "&task=seat-file"}>
          Try a {career.name.toLowerCase()} assignment
        </Link>
        <Link href={"/plan/interview" + query}>Rehearse on camera</Link>
      </div>
    </main>
  );
}
