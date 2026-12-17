import Link from "next/link";
import UpgradeButton from "@/components/UpgradeButton";
import { viewer, local } from "@/lib/store";
export default async function Page() {
  const v = await viewer();
  return (
    <main className="page stack">
      <h1>Choose your plan</h1>
      <div className="cards">
        <section className="panel stack">
          <h2>Free</h2>
          <p>
            Practise five questions daily as a guest or seven with an account.
            Includes beginner guides, three games, mock interviews with
            self-review and private reports.
          </p>
          <Link className="btn alt" href="/practice">
            Practise free
          </Link>
        </section>
        <section className="panel stack">
          <h2>Premium</h2>
          <p>
            Unlimited practice questions, longer tests and the full game
            collection. Human CV reviews are unavailable.
          </p>
          {v.premium ? (
            <UpgradeButton portal />
          ) : local || process.env.INTERNITY_CHECKOUT !== "enabled" ? (
            <p>New subscriptions are currently closed.</p>
          ) : v.user ? (
            <UpgradeButton />
          ) : (
            <Link href="/login?next=/pricing" className="link">
              Log in to continue
            </Link>
          )}
        </section>
      </div>
    </main>
  );
}
