import Link from "next/link";
import { viewer, local } from "@/lib/store";
import UpgradeButton from "@/components/UpgradeButton";
import { devicesPage, sessionLimitsEnabled } from "@/lib/sessionPolicy";
export default async function Page() {
  const v = await viewer();
  return (
    <main className="page narrow stack">
      <h1>Account & privacy</h1>
      <section className="panel stack">
        <h3>{v.user?.email || "Guest practice"}</h3>
        <p>
          {v.premium
            ? "Premium"
            : v.user
              ? "Free plan"
              : "Your reports and workspace use a browser cookie that lasts 30 days. Anyone with access to this browser may see them."}{" "}
          {local ? "Local preview stores sessions on this computer." : ""}
        </p>
        <div className="row">
          {v.user && sessionLimitsEnabled() && (
            <Link href={devicesPage} prefetch={false} className="link">
              Manage devices &amp; daily time
            </Link>
          )}
          {v.user ? (
            <form method="post" action="/auth/signout">
              <button className="btn alt">Log out</button>
            </form>
          ) : (
            <Link href="/login" className="btn">
              Log in
            </Link>
          )}
          {v.complimentary ? (
            <span>Complimentary access · No renewal</span>
          ) : v.premium ? (
            <UpgradeButton portal />
          ) : (
            <Link href="/pricing" className="link">
              View plans
            </Link>
          )}
        </div>
      </section>
      <section className="panel stack">
        <h3>Your practice data</h3>
        <p>
          Internity saves questions, responses, timestamps and game inputs to
          show your progress. Practice is for personal learning. No employer
          access or hiring decisions. You can delete sessions in your dashboard.
          Usage totals are retained separately for limits. Delete guest sessions
          before clearing cookies. Cookie expiry alone does not erase guest data
          on the server.
        </p>
        <p>
          Joining the{" "}
          <Link className="link" href="/games/leaderboard">
            leaderboard
          </Link>{" "}
          shares practice averages, best scores and your chart under a random
          player name. Leave there to delete your ranking and the stored
          results. Local practice stays in your browser.
        </p>
        <p>
          Your workspace saves your preferences, application details, bookmarks,
          coding progress, project pitches and any interview summaries you
          choose to keep. Your account and guest history are separate. You can
          remove entries on the relevant pages.
        </p>
        <p>
          Law workshop and vacation scheme answers autosave in this browser.
          Clear each exercise on shared devices. Interview recordings and
          interview drafts stay in your tab. If you switch on live
          transcription, your browser may send speech to its recognition
          provider. You can leave it off and type instead. Only an explicit
          coaching request sends your answer text, including any transcripts,
          questions, role and optional job context to OpenAI. Session reviews
          include all eligible written answers. Optional video movement checks
          run on your device. Avoid personal or confidential details. AI
          feedback can be wrong. The app retains request counts and token usage.
          Provider retention policies may apply.
        </p>
        <div className="row">
          <Link className="link" href="/onboarding">
            Preferences
          </Link>
          <Link className="link" href="/applications">
            Applications
          </Link>
          <Link className="link" href="/dashboard">
            Manage sessions
          </Link>
          <a href="/api/export" className="btn alt" download>
            Download my data
          </a>
        </div>
      </section>
    </main>
  );
}
