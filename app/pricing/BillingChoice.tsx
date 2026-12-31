"use client";
import Link from "next/link";
import { useState } from "react";
import UpgradeButton from "@/components/UpgradeButton";
import {
  monthlyPrice,
  annualPrice,
  annualSaving,
  type BillingPeriod,
} from "@/lib/plans";

export default function BillingChoice({
  initial,
  monthly,
  annual,
  signedIn,
}: {
  initial: BillingPeriod;
  monthly: boolean;
  annual: boolean;
  signedIn: boolean;
}) {
  const [period, select] = useState(initial);
  const yearly = period === "year";
  const available = yearly ? annual : monthly;
  const login =
    "/login?next=" +
    encodeURIComponent("/pricing?billing=" + period + "#premium");
  return (
    <>
      <div
        className="billingChoices"
        role="group"
        aria-label="Choose how often to pay"
      >
        {(["month", "year"] as const).map((p) => (
          <button
            key={p}
            type="button"
            aria-pressed={period === p}
            onClick={() => select(p)}
          >
            {p === "year" ? "Yearly" : "Monthly"}
            <strong>{p === "year" ? annualPrice : monthlyPrice}</strong>
          </button>
        ))}
      </div>
      <p className="billingSaving">
        Save {annualSaving} a year compared with 12 monthly payments.
      </p>
      {available ? (
        signedIn ? (
          <UpgradeButton
            key={period}
            period={period}
            label={
              yearly
                ? "Choose yearly · " + annualPrice
                : "Choose monthly · " + monthlyPrice
            }
          />
        ) : (
          <Link href={login} className="btn">
            Log in to upgrade
          </Link>
        )
      ) : (
        <Link className="btn" href="/assessments">
          Try a free mini mock →
        </Link>
      )}
      <small aria-live="polite">
        {available
          ? (yearly
              ? annualPrice + " billed annually"
              : monthlyPrice + " billed monthly") + " · Renews until cancelled"
          : monthly || annual
            ? (yearly ? "Yearly" : "Monthly") + " signups are currently closed."
            : "Preview prices · Paid signups are closed"}
      </small>
    </>
  );
}
