"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { sessionEndpoint, type AccessReport } from "@/lib/sessionPolicy";
import s from "./devices.module.css";

const dates = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  timeZone: "Europe/London",
});
async function load(remove?: string): Promise<AccessReport> {
  try {
    const r = await fetch(sessionEndpoint, {
      cache: "no-store",
      ...(remove
        ? {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ action: "remove", id: remove }),
          }
        : {}),
    });
    return await r.json();
  } catch {
    return { state: "unavailable" };
  }
}

export default function Devices() {
  const [data, show] = useState<AccessReport | null>(null);
  const [pending, confirm] = useState("");
  const [busy, wait] = useState(false);
  useEffect(() => {
    let active = true;
    void load().then((report) => {
      if (active) show(report);
    });
    return () => {
      active = false;
    };
  }, []);
  async function remove(id: string) {
    wait(true);
    show(await load(id));
    confirm("");
    wait(false);
  }
  if (!data) return <p role="status">Checking your devices…</p>;
  const logout = (
    <form action="/auth/signout" method="post">
      <button className="btn alt">Log out here</button>
    </form>
  );
  if (!("slots" in data) || !data.devices)
    return (
      <section className="panel stack">
        {data.state === "unavailable" ? (
          <>
            <p role="alert">
              We couldn’t check your devices. Please try again in a moment.
            </p>
            <button
              type="button"
              className="btn"
              onClick={() => window.location.reload()}
            >
              Try again
            </button>
          </>
        ) : (
          <>
            <p role="status">
              {data.state === "removed"
                ? "This browser was removed from your account."
                : "This sign-in has expired."}{" "}
              Log in again to practise.
            </p>
            <Link className="link" href="/login">
              Log in
            </Link>
          </>
        )}
        {logout}
      </section>
    );
  const minutes =
    data.remaining === null
      ? null
      : Math.ceil((data.remaining + data.covered) / 60);
  return (
    <>
      <section className="panel stack">
        {data.state === "full" && (
          <p role="alert">
            Two browsers are already signed in. To continue here, remove one
            below or log out on the other device.
          </p>
        )}
        {minutes === null ? (
          <h2>Unlimited practice time</h2>
        ) : (
          <>
            <h2>
              {minutes ? minutes + " min left today" : "Daily limit reached"}
            </h2>
            <progress
              className={s.progress}
              aria-label="Minutes used today"
              max={120}
              value={120 - minutes}
            />
            <p>
              {120 - minutes} of 120 minutes used across your signed-in devices.
              Your allowance resets at midnight UK time.
            </p>
            <p>
              Time counts in short intervals while you practise. Hidden tabs
              don’t request more time. After 45 seconds without activity, this
              browser stops requesting time until you return.
            </p>
          </>
        )}
        <div className="row">
          {data.state === "ok" && (
            <a className="btn" href="/dashboard">
              Continue to dashboard
            </a>
          )}
          {data.state === "limited" && (
            <Link className="btn" href="/pricing">
              View plans
            </Link>
          )}
          {data.state !== "full" && (
            <Link className="link" href="/account">
              Account &amp; privacy
            </Link>
          )}
          {logout}
        </div>
      </section>
      <section className="panel stack">
        <h2>
          {data.devices.length} of {data.slots} devices
        </h2>
        <p>
          Each signed-in browser counts once, even with several tabs. A second
          browser or private window uses another slot. Times are shown in UK
          time.
        </p>
        <ul className={s.devices}>
          {data.devices.map((device) => (
            <li key={device.id}>
              <div>
                <strong>
                  {device.current
                    ? "This browser"
                    : "Browser added " + dates.format(new Date(device.added))}
                </strong>
                <p>Last active {dates.format(new Date(device.last))}</p>
              </div>
              {!device.current &&
                (pending === device.id ? (
                  <div className="stack">
                    <p>This browser will need to sign in again to practise.</p>
                    <div className="row">
                      <button
                        type="button"
                        className="btn alt"
                        disabled={busy}
                        onClick={() => confirm("")}
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        className="btn"
                        disabled={busy}
                        onClick={() => remove(device.id)}
                      >
                        Confirm removal
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="btn alt"
                    disabled={busy}
                    onClick={() => confirm(device.id)}
                  >
                    Remove
                  </button>
                ))}
            </li>
          ))}
        </ul>
        <p>
          Internity uses a sign-in identifier and activity times to manage your
          allowance. It does not fingerprint your device.
        </p>
      </section>
    </>
  );
}
