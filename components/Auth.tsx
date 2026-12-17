"use client";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";
import { useState } from "react";
export default function Auth({
  mode,
  enabled,
}: {
  mode: number;
  enabled: boolean;
}) {
  const [notice, set] = useState(""),
    [busy, wait] = useState(false);
  const label = [
    "Create account",
    "Log in",
    "Send recovery email",
    "Update password",
  ][mode];
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget),
      email = String(form.get("email")).trim(),
      password = String(form.get("password"));
    if ((mode === 0 || mode === 3) && password !== form.get("confirm"))
      return set("Passwords do not match.");
    wait(true);
    set("");
    try {
      const auth = createClient().auth,
        callback = location.origin + "/auth/callback";
      if (mode === 0) {
        const r = await auth.signUp({
          email,
          password,
          options: { emailRedirectTo: callback },
        });
        if (r.error) throw r.error;
        if (!r.data.session)
          return set("Check your email to confirm your account.");
      } else if (mode === 2) {
        const r = await auth.resetPasswordForEmail(email, {
          redirectTo: callback + "?recovery=1",
        });
        if (r.error) throw r.error;
        return set(
          "If your email is registered, check your inbox for the recovery link.",
        );
      } else {
        const r =
          mode === 3
            ? await auth.updateUser({ password })
            : await auth.signInWithPassword({ email, password });
        if (r.error) throw r.error;
      }
      const next = new URL(location.href).searchParams.get("next");
      location.assign(
        next &&
          /^\/(practice|dashboard|interviews|games|assessments|account|pricing)(\/[-a-z]+)*$/.test(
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
    <main className="page compact stack">
      <h1>{label}</h1>
      <form onSubmit={submit} className="panel stack">
        {mode !== 3 && (
          <label>
            University or personal email
            <input type="email" name="email" required autoComplete="email" />
          </label>
        )}
        {mode !== 2 && (
          <label>
            Password
            <input
              type="password"
              name="password"
              required
              minLength={mode === 1 ? 1 : 8}
              autoComplete={mode === 1 ? "current-password" : "new-password"}
            />
          </label>
        )}
        {(mode === 0 || mode === 3) && (
          <label>
            Confirm password
            <input
              type="password"
              name="confirm"
              required
              autoComplete="new-password"
            />
          </label>
        )}
        {mode === 0 && (
          <label>
            <input type="checkbox" required />I am 18 or over and have read the{" "}
            <Link className="link" href="/account">
              privacy notice
            </Link>
            .
          </label>
        )}
        <button className="btn" disabled={busy || !enabled}>
          {busy ? "Please wait…" : label}
        </button>
        {!enabled && (
          <p>
            Accounts are disabled in this preview.{" "}
            <Link className="link" href="/practice">
              Try guest practice
            </Link>
          </p>
        )}
        {notice && <p role="status">{notice}</p>}
        <Link href={mode === 1 ? "/signup" : "/login"} className="link">
          {mode === 1 ? "Create an account" : "Back to log in"}
        </Link>
        {mode === 1 && (
          <Link href="/forgot-password" className="link">
            Forgot your password?
          </Link>
        )}
      </form>
    </main>
  );
}
