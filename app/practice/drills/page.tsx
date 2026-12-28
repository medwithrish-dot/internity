import Link from "next/link";
import { fields, isField } from "../../mocks/paths";
import { drillSheet } from "@/lib/drills";
import { drillCount, sheetCount } from "@/lib/drillCount";
import { storageReady, viewer, Issue } from "@/lib/store";
import PracticeNav from "@/components/PracticeNav";
import Sheet from "./Sheet";
import s from "./drills.module.css";
export const metadata = { title: "Technical practice sets | Internity" };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ role?: string; set?: string }>;
}) {
  const { role: id, set } = await searchParams;
  const role = isField(id) ? id : "banking",
    num = Number(set);
  const count = sheetCount(role),
    sheet = Number.isInteger(num) && num > 0 && num <= count ? num : 1;
  const v = storageReady
    ? await viewer().catch((e: unknown) => {
        if (e instanceof Issue && e.status === 503) return null;
        throw e;
      })
    : null;
  const paid = !!v?.premium;
  return (
    <>
      <PracticeNav active={4} />
      <main className={"page stack " + s.root}>
        <div>
          <span className="eyebrow">Premium · Technical practice</span>
          <h1>Ten questions at a time</h1>
          <p>
            {drillCount.toLocaleString("en-GB")} exercises across{" "}
            {Object.keys(fields).length} tracks, including number variations.
            Each set covers ten different skills. Review every answer and retry
            the ones you missed.
          </p>
        </div>
        <form className={s.selectors} action="/practice/drills">
          <label>
            Practice track
            <select key={role} name="role" defaultValue={role}>
              {Object.entries(fields).map(([id, label]) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <button className="btn alt">Open track</button>
        </form>
        {paid ? (
          <Sheet
            key={role + sheet}
            owner={v.owner}
            role={role}
            sheet={sheet}
            count={count}
            questions={drillSheet(role, sheet)}
          />
        ) : (
          <section className="panel stack">
            <span className="eyebrow">
              {fields[role]} · {count} sets
            </span>
            <h2>Start with the free assessment</h2>
            <p>
              Try 20 questions and two video prompts in your field. The extra sets
              here are for Premium members.
            </p>
            <div className="row">
              <Link className="btn" href={"/mocks?role=" + role}>
                Choose your free assessment
              </Link>
              <Link className="link" href="/pricing#premium">
                See Premium
              </Link>
            </div>
          </section>
        )}
      </main>
    </>
  );
}
