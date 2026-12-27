import Link from "next/link";
import { viewer } from "@/lib/store";
import { findCareer, cleanCompany } from "@/lib/careerPaths";
import { recommendedSets } from "@/lib/planProgram";
import Desk from "./Desk";
export const metadata = {
  title: "Premium workspace | Internity",
  robots: { index: false },
};
export default async function Premium({
  searchParams,
}: {
  searchParams: Promise<{ career?: string; company?: string }>;
}) {
  const v = await viewer();
  if (!v.premium || !v.user)
    return (
      <main className="page stack">
        <span className="eyebrow">Internity Premium</span>
        <h1>Compare offers and plan five weeks of practice.</h1>
        <p>
          Weigh up to five employers against the work, training and day-to-day
          experience you want. See which factors change your ranking and take a
          printable shortlist into your next careers meeting.
        </p>
        <div className="panel stack">
          <h2>What goes into the comparison?</h2>
          <p>
            Give training a weight of 3 and location a weight of 1. If a firm
            scores 5 for training and 2 for location, its weighted score is (5 ×
            3 + 2 × 1) ÷ 20 = 85%. Add evidence from the vacancy and
            conversations with the team.
          </p>
          <p>
            Premium also schedules ten role-specific papers and five interview
            rehearsals. Record your marks and see what to work on next.
          </p>
          <div className="row">
            <Link href="/pricing#premium" className="btn">
              See plans
            </Link>
            <Link href="/#career" className="link">
              Start a free plan
            </Link>
          </div>
        </div>
      </main>
    );
  const params = await searchParams;
  const career = findCareer(params.career),
    company = cleanCompany(params.company);
  return (
    <Desk
      key={career.id + ":" + company}
      career={career}
      company={company}
      account={v.user.id}
      sets={recommendedSets(career, company, 10)}
    />
  );
}
