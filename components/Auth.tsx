"use client";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Check,
  CircleCheckBig,
  Eye,
  EyeOff,
  MailCheck,
} from "lucide-react";
export default function Auth({
  mode,
  enabled,
  expired = false,
}: {
  mode: number;
  enabled: boolean;
  expired?: boolean;
}) {
  const [notice, set] = useState(""),
    [busy, wait] = useState(false),
    [show, toggle] = useState(false),
    [sent, destination] = useState(""),
    [password, write] = useState(""),
    [confirm, repeat] = useState("");
  const label = [
    "Create account",
    "Log in",
    "Send recovery email",
    "Update password",
  ][mode];
  const newPassword = mode === 0 || mode === 3;
  const callback = () => location.origin + "/auth/callback";
  async function resend() {
    wait(true);
    set("");
    try {
      const { error } = await createClient().auth.resend({
        type: "signup",
        email: sent,
        options: { emailRedirectTo: callback() },
      });
      if (error) throw error;
      set("Check your inbox for a new link.");
    } catch (e) {
      set((e as Error).message);
    } finally {
      wait(false);
    }
  }
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy || !enabled) return;
    const email = String(new FormData(e.currentTarget).get("email")).trim();
    if (newPassword && password !== confirm)
      return set("Passwords do not match.");
    wait(true);
    set("");
    try {
      const auth = createClient().auth;
      if (mode === 0) {
        const { data, error } = await auth.signUp({
          email,
          password,
          options: { emailRedirectTo: callback() },
        });
        if (error) throw error;
        if (!data.session) {
          destination(email);
          write("");
          repeat("");
          return;
        }
      } else if (mode === 2) {
        const { error } = await auth.resetPasswordForEmail(email, {
          redirectTo: callback() + "?recovery=1",
        });
        if (error) throw error;
        destination(email);
        return;
      } else {
        const { error } =
          mode === 3
            ? await auth.updateUser({ password })
            : await auth.signInWithPassword({ email, password });
        if (error) throw error;
      }
      const next = new URL(location.href).searchParams.get("next");
      location.assign(
        mode === 0
          ? "/onboarding"
          : next === "/pricing?billing=year#premium" ||
              next === "/pricing?billing=month#premium"
            ? next
            : next &&
                /^\/(practice|dashboard|interviews|games|assessments|account|pricing|coding|onboarding|applications)(\/[-a-z0-9]+)*$/.test(
                  next,
                )
              ? next
              : "/dashboard",
      );
    } catch (e) {
      set((e as Error).message);
    } finally {
      wait(false);
    }
  }
  return (
    <main className="page access">
      <section className="accessArt stack">
        <span className="eyebrow">Internity · UK early careers</span>
        <h2>
          {mode === 1
            ? "Pick up where you left off."
            : "One place for your internship prep."}
        </h2>
        <div className="stack">
          {[
            "Track applications and deadlines",
            "Practise tests and coding challenges",
            "Rehearse interviews for your sector",
          ].map((t) => (
            <b className="row" key={t}>
              <CircleCheckBig size={20} />
              {t}
            </b>
          ))}
        </div>
        <div className="samplePlan">
          <span>Example practice plan</span>
          <div className="row spread">
            <b>Talk through a project</b>
            <span>5 min</span>
          </div>
          <div className="progress">
            <div style={{ width: "33%" }} />
          </div>
          <div className="row spread">
            <b>Test your reasoning</b>
            <span>10 min</span>
          </div>
          <div className="progress">
            <div style={{ width: "67%" }} />
          </div>
        </div>
      </section>
      <section className="accessForm stack">
        <h1>
          {sent
            ? "Check your inbox"
            : [
                "Create your free account",
                "Welcome back",
                "Forgot your password?",
                "Choose a new password",
              ][mode]}
        </h1>
        {expired && (
          <p role="alert" className="notice">
            {mode === 2
              ? "This recovery link is invalid or expired. Request a new one below."
              : "This link is invalid or expired. Open your latest confirmation email in the same browser you used to sign up."}
          </p>
        )}
        {!enabled ? (
          <>
            <p>
              Account emails are off in this preview. You can set up a guest
              plan now and keep progress in this browser for 30 days.
            </p>
            <Link className="btn" href="/onboarding">
              Set up guest practice <ArrowRight size={17} />
            </Link>
            <Link className="link" href="/dashboard">
              Open guest dashboard
            </Link>
          </>
        ) : sent ? (
          <div className="stack">
            <MailCheck size={34} color="var(--blue)" />
            <p>
              {mode === 2
                ? "If the address is registered, a password reset link will arrive at "
                : "Look for a confirmation link at "}
              <b>{sent}</b>. Use this browser to open the link.
            </p>
            {mode === 0 && (
              <button
                type="button"
                className="btn"
                disabled={busy}
                onClick={resend}
              >
                Resend confirmation
              </button>
            )}
            <button
              type="button"
              className="link"
              disabled={busy}
              onClick={() => {
                destination("");
                set("");
              }}
            >
              Use a different email
            </button>
          </div>
        ) : (
          <form method="post" className="stack" onSubmit={submit}>
            {mode !== 3 && (
              <label>
                University or personal email
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                />
              </label>
            )}
            {mode !== 2 && (
              <div>
                <div className="row spread">
                  <label htmlFor="password">Password</label>
                  <button
                    className="link"
                    type="button"
                    onClick={() => toggle(!show)}
                    aria-pressed={show}
                  >
                    {show ? <EyeOff size={16} /> : <Eye size={16} />}
                    {show ? "Hide" : "Show"}
                  </button>
                </div>
                <input
                  id="password"
                  type={show ? "text" : "password"}
                  autoComplete={
                    newPassword ? "new-password" : "current-password"
                  }
                  minLength={newPassword ? 8 : 1}
                  required
                  value={password}
                  onChange={(e) => write(e.target.value)}
                />
              </div>
            )}
            {newPassword && (
              <>
                <label>
                  Confirm password
                  <input
                    type={show ? "text" : "password"}
                    required
                    autoComplete="new-password"
                    value={confirm}
                    onChange={(e) => repeat(e.target.value)}
                  />
                </label>
                <div className="row">
                  <small className={password.length >= 8 ? "good" : ""}>
                    {password.length >= 8 && <Check size={15} />}8+ characters
                  </small>
                  <small
                    className={
                      confirm ? (confirm === password ? "good" : "bad") : ""
                    }
                  >
                    {confirm && confirm === password
                      ? "Passwords match"
                      : confirm
                        ? "Passwords differ"
                        : "Repeat your password"}
                  </small>
                </div>
              </>
            )}
            {mode === 0 && (
              <label>
                <input type="checkbox" required />I am 18 or over and have read
                the{" "}
                <Link className="link" href="/account">
                  privacy notice
                </Link>
                .
              </label>
            )}
            {mode === 1 && (
              <Link href="/forgot-password" className="link">
                Forgot your password?
              </Link>
            )}
            <button className="btn" disabled={busy}>
              {busy ? "Please wait…" : label} <ArrowRight size={17} />
            </button>
            {mode === 0 && (
              <small>
                No card required. Guest progress stays in its separate browser
                history.
              </small>
            )}
          </form>
        )}
        {notice && (
          <p role="status" className="notice">
            {notice}
          </p>
        )}
        {enabled && (
          <Link className="link" href={mode === 1 ? "/signup" : "/login"}>
            {mode === 1
              ? "Create an account"
              : mode === 0
                ? "Already a member? Log in"
                : "Back to log in"}
          </Link>
        )}
      </section>
    </main>
  );
}
