"use client";
import { post } from "@/lib/post";
import { useState } from "react";
export default function UpgradeButton({
  portal = false,
  tier = "premium",
  label = "Continue to Stripe",
}: {
  portal?: boolean;
  tier?: "premium" | "max";
  label?: string;
}) {
  const [error, err] = useState(""),
    [busy, wait] = useState(false);
  return (
    <>
      <button
        disabled={busy}
        className="btn"
        onClick={async () => {
          wait(true);
          try {
            const s = await post(
              {},
              "/api/stripe/" +
                (portal
                  ? "portal"
                  : tier === "max"
                    ? "checkout?tier=max"
                    : "checkout"),
            );
            location.assign(s.url);
          } catch (e) {
            err((e as Error).message);
            wait(false);
          }
        }}
      >
        {busy ? "Connecting…" : portal ? "Manage subscription" : label}
      </button>
      {error && <p role="alert">{error}</p>}
    </>
  );
}
