import Applications from "@/components/Applications";
import { viewer, notebook } from "@/lib/store";
import { londonDate } from "@/lib/planner";
export const metadata = { title: "Application tracker | Internity" };
export default async function Page() {
  const v = await viewer();
  return (
    <Applications
      initial={await notebook(v.owner)}
      guest={!v.user}
      today={londonDate()}
    />
  );
}
