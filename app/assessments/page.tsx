import "../practice/practice.css";
import { focusSkills } from "@/lib/assessment";
import { goalOf } from "@/lib/notebook";
import Setup from "@/components/Setup";
import { catalogueAvailable, library } from "@/lib/content";
import {
  viewer,
  history,
  used,
  allowance,
  local,
  notebook,
  Issue,
} from "@/lib/store";
import Link from "next/link";
function PracticeOptions() {
  return (
    <main className="page stack">
      <h1>Mock assessments</h1>
      <p>
        Custom tests are temporarily unavailable. These exercises work without a
        saved session.
      </p>
      <div className="grid2">
        <Link href="/games/banking/exhibits" className="panel tile">
          <h2>Banking data &amp; logic</h2>
          <p>Interpret 15 financial exhibits and solve a deduction grid.</p>
        </Link>
        <Link href="/games/markets/trader" className="panel tile">
          <h2>Trading &amp; probability</h2>
          <p>Practise mental maths, probability, memory and planning.</p>
        </Link>
        <Link href="/games/reasoning" className="panel tile">
          <h2>Reasoning lab</h2>
          <p>Try short numerical, abstract and verbal tests with feedback.</p>
        </Link>
      </div>
    </main>
  );
}
export const metadata = { title: "Mock online assessments | Internity" };
export default async function Page() {
  if (!(await catalogueAvailable())) return <PracticeOptions />;
  const v = await viewer();
  const setup = await Promise.all([
    library(),
    used(v),
    notebook(v.owner),
    v.premium || local ? history(v.owner).then(focusSkills) : undefined,
  ]).catch((error: unknown) => {
    if (error instanceof Issue && error.status === 503) return null;
    throw error;
  });
  if (!setup) return <PracticeOptions />;
  const [catalogue, units, book, weak] = setup;
  return (
    <Setup
      catalogue={catalogue}
      weak={weak}
      remaining={allowance(v) - units}
      signedIn={!!v.user}
      local={local}
      exam
      cat={-1}
      role={goalOf(book).role}
      skill=""
    />
  );
}
