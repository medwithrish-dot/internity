"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { Timer, ArrowRight } from "lucide-react";
import { londonDay, modeFor } from "@/lib/dailySchedule";
import s from "./daily.module.css";
import b from "./banner.module.css";

function subscribeToDay(check: () => void) {
  // UK midnight falls on a UTC hour boundary in both GMT and BST.
  let timer: number;
  function schedule() {
    timer = window.setTimeout(
      () => {
        check();
        schedule();
      },
      3600000 - (Date.now() % 3600000),
    );
  }
  schedule();
  document.addEventListener("visibilitychange", check);
  return () => {
    window.clearTimeout(timer);
    document.removeEventListener("visibilitychange", check);
  };
}

export default function DailyBanner() {
  const day = useSyncExternalStore(subscribeToDay, londonDay, () => "");
  const mode = day ? modeFor(day) : null;
  const goal =
    mode?.id === "safe"
      ? "Highest level"
      : mode?.id === "balloon"
        ? "Points banked"
        : "Speed & accuracy";

  return (
    <Link
      href="/games/daily"
      prefetch={false}
      className={`${s.banner} ${b.daily}`}
    >
      <span className={s.badge} aria-hidden>
        <Timer size={30} />
      </span>
      <div>
        <span className={b.label}>Daily Challenge</span>
        <div className={b.title}>
          <strong>{mode?.title ?? "Today’s game"}</strong>
          {mode && <span>{goal}</span>}
        </div>
        <p>One attempt · 2 minutes · Unlimited lives</p>
      </div>
      <div className={b.action}>
        <span className={s.open}>
          View challenge <ArrowRight size={18} aria-hidden />
        </span>
        <span className={b.reset}>Resets at midnight UK time</span>
      </div>
    </Link>
  );
}
