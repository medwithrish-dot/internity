import Auth from "@/components/Auth";
import { enabled } from "@/lib/store";
export default function Page() {
  return <Auth mode={1} enabled={enabled} />;
}
