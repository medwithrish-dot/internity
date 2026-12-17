import Setup from "@/components/Setup";
import { library } from "@/lib/content";
import { viewer, used, allowance, local } from "@/lib/store";
export default async function Page() {
  const v = await viewer();
  return (
    <Setup
      catalogue={await library()}
      remaining={allowance(v) - (await used(v))}
      signedIn={!!v.user}
      local={local}
      exam
      cat={-1}
      role={0}
      skill=""
    />
  );
}
