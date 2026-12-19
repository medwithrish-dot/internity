import { redirect } from "next/navigation";
import Auth from "@/components/Auth";
import { enabled, viewer } from "@/lib/store";
export default async function Page() {
  if (enabled && !(await viewer()).user) redirect("/forgot-password?expired=1");
  return <Auth mode={3} enabled={enabled} />;
}
