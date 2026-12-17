import { billing } from "@/lib/billing";
export function POST(req: Request) {
  return billing(req, false);
}
