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
import MockLibrary from "../mocks/MockLibrary";
export const metadata = { title: "Mock online assessments | Internity" };
export default async function Page() {
  if (!(await catalogueAvailable())) return <MockLibrary fallback />;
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
  if (!setup) return <MockLibrary fallback />;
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
