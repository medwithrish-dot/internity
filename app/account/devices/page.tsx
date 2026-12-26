import { notFound } from "next/navigation";
import { sessionLimitsEnabled } from "@/lib/sessionPolicy";
import Devices from "./Devices";

export const metadata = {
  title: "Devices and practice time | Internity",
  robots: { index: false },
};
export default function Page() {
  if (!sessionLimitsEnabled()) notFound();
  return (
    <main className="page narrow stack">
      <h1>Devices and practice time</h1>
      <Devices />
    </main>
  );
}
