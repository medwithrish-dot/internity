"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  devicesPage,
  sessionEndpoint,
  sessionRoute,
  type AccessReport,
} from "@/lib/sessionPolicy";

export default function SessionMeter() {
  const path = usePathname();
  const [remaining, setRemaining] = useState<number | null>(null);
  useEffect(() => {
    if (sessionRoute(path) !== "metered") return;
    let stopped = false,
      busy = false,
      lastAction = Date.now(),
      lastPing = 0;
    let expiry: ReturnType<typeof setTimeout> | undefined;
    const controller = new AbortController();
    const blocked = () => {
      if (!stopped) window.location.replace(devicesPage);
    };
    async function ping() {
      if (
        stopped ||
        busy ||
        document.hidden ||
        Date.now() - lastAction >= 45000 ||
        Date.now() - lastPing < 9000
      )
        return;
      busy = true;
      lastPing = Date.now();
      try {
        const response = await fetch(sessionEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "use" }),
          signal: controller.signal,
          cache: "no-store",
        });
        if (stopped) return;
        if (!response.ok) return blocked();
        const data: AccessReport = await response.json();
        if (stopped) return;
        if (data.state !== "ok") return blocked();
        clearTimeout(expiry);
        const seconds =
          data.remaining === null ? null : data.remaining + data.covered;
        setRemaining(seconds);
        if (seconds !== null && seconds <= 15)
          expiry = setTimeout(blocked, seconds * 1000);
      } catch {
        if (!stopped && navigator.onLine) blocked();
      } finally {
        busy = false;
      }
    }
    // No event contents, page history, keystrokes or device details are sent.
    const active = () => {
      lastAction = Date.now();
      void ping();
    };
    const visible = () => {
      if (!document.hidden) {
        lastPing = 0;
        active();
      }
    };
    const events = ["pointerdown", "keydown", "scroll"];
    for (const name of events)
      window.addEventListener(name, active, { passive: true });
    window.addEventListener("pageshow", visible);
    window.addEventListener("online", visible);
    document.addEventListener("visibilitychange", visible);
    const pulse = setInterval(ping, 10000);
    void ping();
    return () => {
      stopped = true;
      controller.abort();
      clearTimeout(expiry);
      clearInterval(pulse);
      for (const name of events) window.removeEventListener(name, active);
      document.removeEventListener("visibilitychange", visible);
      window.removeEventListener("pageshow", visible);
      window.removeEventListener("online", visible);
    };
  }, [path]);
  return (
    <Link href={devicesPage} prefetch={false}>
      Devices &amp; time
      {sessionRoute(path) === "metered" && remaining !== null
        ? " · " + Math.ceil(remaining / 60) + " min left"
        : ""}
    </Link>
  );
}
