import { viewer, notebook } from "@/lib/store";
import Recaps from "@/components/Recaps";
export default async function Page() {
  return <Recaps initial={await notebook((await viewer()).owner)} />;
}
