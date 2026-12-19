import GoalForm from "@/components/GoalForm";
import { viewer, notebook } from "@/lib/store";
export const metadata = { title: "Personalise your practice | Internity" };
export default async function Page() {
  const v = await viewer();
  return <GoalForm initial={await notebook(v.owner)} guest={!v.user} />;
}
