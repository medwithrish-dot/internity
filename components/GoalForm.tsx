"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CalendarCheck,
  Check,
  Compass,
  Target,
} from "lucide-react";
import { stages, goalOf, rows, type Notebook } from "@/lib/notebook";
import { categories, roles, focus } from "@/lib/types";
import { useNotebook } from "@/lib/useNotebook";
export default function GoalForm({
  initial,
  guest,
}: {
  initial: Notebook;
  guest: boolean;
}) {
  const [g, set] = useState(goalOf(initial));
  const { save, saving, error } = useNotebook(initial);
  const router = useRouter();
  const exists = rows(initial, "goal").length > 0;
  return (
    <main className="page workspace stack">
      <div className="row spread">
        <span className="eyebrow">Personalise your practice</span>
        <Link href="/dashboard" className="link">
          {exists ? "Back to dashboard" : "Skip for now"}
        </Link>
      </div>
      <h1>What are you aiming for?</h1>
      <div className="studioGrid">
        <form
          className="panel stack"
          onSubmit={async (e) => {
            e.preventDefault();
            if (await save("goal", "me", { ...g, name: g.name.trim() }))
              router.push("/dashboard");
          }}
        >
          <label>
            First name or nickname (optional)
            <input
              maxLength={40}
              autoComplete="given-name"
              placeholder="What should we call you?"
              value={g.name}
              onChange={(e) => set({ ...g, name: e.target.value })}
            />
          </label>
          <fieldset className="stack">
            <legend>Opportunity</legend>
            <div className="typeGrid">
              {stages.map((stage) => (
                <button
                  key={stage}
                  type="button"
                  aria-pressed={stage === g.stage}
                  className={stage === g.stage ? "selected" : ""}
                  onClick={() => set({ ...g, stage })}
                >
                  <b>
                    {stage}
                    {g.stage === stage && <Check size={16} />}
                  </b>
                </button>
              ))}
            </div>
          </fieldset>
          <label>
            Target sector
            <select
              value={g.role}
              onChange={(e) => set({ ...g, role: +e.target.value })}
            >
              {roles.map((r, i) => (
                <option key={r} value={i}>
                  {r}
                </option>
              ))}
            </select>
          </label>
          <fieldset>
            <legend>Time for each session</legend>
            <div className="miniTabs">
              {[10, 15, 30, 45].map((minutes) => (
                <button
                  key={minutes}
                  type="button"
                  aria-pressed={g.minutes === minutes}
                  onClick={() => set({ ...g, minutes })}
                >
                  {minutes} min
                </button>
              ))}
            </div>
          </fieldset>
          {error && <p role="alert">{error}</p>}
          <button className="btn" disabled={saving}>
            {saving ? "Saving…" : exists ? "Update my plan" : "Build my plan"}
            <ArrowRight size={17} />
          </button>
          {exists && (
            <button
              type="button"
              className="link error"
              disabled={saving}
              onClick={async () => {
                if (
                  confirm(
                    "Remove these preferences? Practice history will stay.",
                  ) &&
                  (await save("goal", "me", null))
                )
                  router.push("/dashboard");
              }}
            >
              Remove preferences
            </button>
          )}
        </form>
        <div className="stack">
          <aside className="panel stack">
            <span className="row eyebrow">
              <Compass size={18} />
              Your focus
            </span>
            <h2>{roles[g.role]}</h2>
            <p>
              Your practice and mock assessments will open with your sector
              selected. You can always change it.
            </p>
            {focus[g.role].map((i) => (
              <div className="row" key={i}>
                <Target size={17} color="var(--blue)" />
                {categories[i]}
              </div>
            ))}
            <div className="notice row">
              <CalendarCheck size={18} />
              {g.stage} · {g.minutes} min
            </div>
          </aside>
          {guest && (
            <small>
              Guest progress is tied to this browser for 30 days.{" "}
              <Link href="/signup" className="link">
                Create an account
              </Link>{" "}
              first to start a separate, synced history.
            </small>
          )}
        </div>
      </div>
    </main>
  );
}
