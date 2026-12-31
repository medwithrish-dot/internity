import Link from "next/link";
import { fields, isField, paths } from "../../mocks/paths";
import { logicSheet, logicSets, logicName } from "@/lib/logicBank";
import { drillSheet } from "@/lib/drills";
import { availableTechnical as drillCount, sheetCount } from "@/lib/drillCount";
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
  const role = isField(id) && !Object.hasOwn(paths.Tech, id) ? id : "banking",
    num = Number(set);
  const logic = id === "logic";
  const count = logic ? logicSets : sheetCount(role),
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
            {(drillCount + logicSets * 10).toLocaleString("en-GB")} practice
            questions. {drillCount.toLocaleString("en-GB")} technical exercises
            across {Object.keys(fields).length - Object.keys(paths.Tech).length}{" "}
            tracks, including number variations. The other{" "}
            {(logicSets * 10).toLocaleString("en-GB")} are logic puzzles. Each
            set covers ten different skills. Review every answer and retry the
            ones you missed.
          </p>
        </div>
        <Link className="link" href="/practice/drills?role=logic">
          Mathematical logic · {logicSets} puzzle sets including routes,
          probability and business cases →
        </Link>
        <Link className="link" href="/practice/drills?role=logic&set=527">
          Decision problems · Sets 527–651 · Scheduling, voting, routes and
          resource allocation →
        </Link>
        <Link className="link" href="/practice/drills?role=logic&set=652">
          Reasoning under constraints · Sets 652–663 · Counting, conditional
          probability and production decisions →
        </Link>
        <Link className="link" href="/practice/drills?role=law&set=51">
          Law · Sets 51–150 · Evidence, drafting, deadlines and commercial
          decisions →
        </Link>
        {role === "law" && sheet > 50 && (
          <p>
            These are fictional client files. Each question stands alone. Use
            only its instructions and exhibits. No outside legal knowledge is
            needed.
          </p>
        )}
        <form className={s.selectors} action="/practice/drills">
          <label>
            Practice track
            <select key={id} name="role" defaultValue={logic ? "logic" : role}>
              <option value="logic">{logicName}</option>
              {Object.entries(fields)
                .filter(([key]) => !Object.hasOwn(paths.Tech, key))
                .map(([id, label]) => (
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
            key={(logic ? "logic" : role) + sheet}
            owner={v.owner}
            role={logic ? "logic" : role}
            sheet={sheet}
            count={count}
            questions={logic ? logicSheet(sheet) : drillSheet(role, sheet)}
          />
        ) : (
          <section className="panel stack">
            <span className="eyebrow">
              {logic ? logicName : fields[role]} · {count} sets
            </span>
            <h2>Start with the free assessment</h2>
            <p>
              Try 20 questions and two video prompts in your field. The extra
              sets here are for Premium members.
            </p>
            <div className="row">
              <Link
                className="btn"
                href={"/mocks?role=" + (logic ? "quant" : role)}
              >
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
