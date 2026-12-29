import Link from "next/link";
import { Timer, ArrowRight } from "lucide-react";
import s from "./daily.module.css";
export default function DailyBanner() {
  return (
    <Link href="/games/daily" className={s.banner}>
      <span className={s.badge}>
        <Timer size={30} />
      </span>
      <div>
        <strong>Daily Challenge</strong>
        <p>One attempt · Two minutes · Unlimited lives</p>
      </div>
      <span className={s.open}>
        See today’s game <ArrowRight size={19} />
      </span>
    </Link>
  );
}
