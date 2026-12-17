"use client";
import { post } from "@/lib/post";
import { useState } from "react";
export default function UpgradeButton({
  portal = false,
}: {
  portal?: boolean;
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
              "/api/stripe/" + (portal ? "portal" : "checkout"),
            );
            location.assign(s.url);
          } catch (e) {
            err((e as Error).message);
            wait(false);
          }
        }}
      >
        {portal ? "Manage subscription" : "Continue to Stripe"}
      </button>
      {error && <p role="alert">{error}</p>}
    </>
  );
}
