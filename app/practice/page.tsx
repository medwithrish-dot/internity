import Setup from "@/components/Setup";
import { library } from "@/lib/content";
import { viewer, used, allowance, local } from "@/lib/store";
export default async function Practice({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string; role?: string; skill?: string }>;
}) {
  const v = await viewer(),
    p = await searchParams;
  return (
    <Setup
      catalogue={await library()}
      remaining={allowance(v) - (await used(v))}
      signedIn={!!v.user}
      local={local}
      exam={false}
      cat={Number(p.cat ?? -1)}
      role={Number(p.role ?? 0)}
      skill={p.skill ?? ""}
    />
  );
}
