import "../practice/practice.css";
import { focusSkills } from "@/lib/assessment";
import { goalOf } from "@/lib/notebook";
import Setup from "@/components/Setup";
import { library } from "@/lib/content";
import { viewer, history, used, allowance, local, notebook } from "@/lib/store";
export const metadata = { title: "Mock online assessments | Internity" };
export default async function Page() {
  const v = await viewer();
  const [catalogue, units, book, weak] = await Promise.all([
    library(),
    used(v),
    notebook(v.owner),
    v.premium || local ? history(v.owner).then(focusSkills) : undefined,
  ]);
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
