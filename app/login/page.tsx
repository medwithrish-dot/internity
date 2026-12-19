import Auth from "@/components/Auth";
import { enabled } from "@/lib/store";
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ expired?: string }>;
}) {
  return (
    <Auth
      mode={1}
      expired={(await searchParams).expired === "1"}
      enabled={enabled}
    />
  );
}
