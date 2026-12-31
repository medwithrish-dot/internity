import Link from "next/link";
import { cleanCompany, findCareer, planQuery } from "@/lib/careerPaths";
import Practice from "./Practice";
import s from "../stages.module.css";
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ career?: string; company?: string; set?: string }>;
}) {
  const p = await searchParams,
    c = findCareer(p.career),
    query = planQuery(c.role === "law" ? c.id : "law", cleanCompany(p.company)),
    id = p.set === "1" ? 1 : p.set === "2" ? 2 : 0;
  return (
    <main className={s.wrap}>
      <Link className="link" href={"/plan" + query}>
        ← Law plan
      </Link>
      <h1>Online tests</h1>
      <p>
        Original drills for common assessment skills. Your provider’s format and
        scoring may differ.
      </p>
      <div className={s.links}>
        {["Watson Glaser", "Cappfinity", "Amberjack"].map((name, i) =>
          i === id ? (
            <strong key={name}>{name}</strong>
          ) : (
            <Link key={name} href={"/plan/law/tests" + query + "&set=" + i}>
              {name}
            </Link>
          ),
        )}
      </div>
      <Link className="link" href="/practice/drills?role=law&set=51">
        Premium · 1,000 client file exercises →
      </Link>
      <Link
        href={
          "/mocks" +
          query +
          "&role=law&set=101&fromPlan=" +
          (c.role === "law" ? c.id : "law")
        }
        className="link"
      >
        Premium · 20 client file mocks and interviews →
      </Link>
      <Practice key={id} id={id} />
      <Link className="link" href={"/plan/assessment" + query}>
        Try a full mock →
      </Link>
    </main>
  );
}
