import Link from "next/link";
import {
  ArrowRight,
  Check,
  GraduationCap,
  Layers3,
  Sparkles,
  Plus,
  Timer,
  Gamepad2,
  MessagesSquare,
} from "lucide-react";
import { sessionLimitsEnabled } from "@/lib/sessionPolicy";
import { viewer, local, storageReady } from "@/lib/store";
import { games, freeGames } from "@/lib/games";
import { monthlyPrice } from "@/lib/plans";
import { availableCount as practiceCount } from "@/lib/drillCount";
import { bank } from "@/lib/bank";
import UpgradeButton from "@/components/UpgradeButton";
import RedeemPremium from "@/components/RedeemPremium";
import "./pricing.css";
export const metadata = { title: "Free and Premium plans | Internity" };
function List({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>
          <Check size={16} />
          {item}
        </li>
      ))}
    </ul>
  );
}
export default async function Page() {
  const v = await viewer(),
    limit = Number(process.env.INTERNITY_AI_MONTHLY_LIMIT);
  const ai =
    !local &&
    process.env.OPENAI_API_KEY &&
    process.env.INTERNITY_AI_MODEL &&
    Number.isSafeInteger(limit) &&
    limit > 0;
  const open =
    !local &&
    storageReady &&
    process.env.INTERNITY_CHECKOUT === "enabled" &&
    process.env.STRIPE_PRICE_ID &&
    process.env.STRIPE_SECRET_KEY &&
    process.env.STRIPE_WEBHOOK_SECRET &&
    process.env.NEXT_PUBLIC_SITE_URL;
  return (
    <main className="pricePage">
      <section className="priceIntro">
        <span className="flag">
          <GraduationCap size={17} />
          Student plans
        </span>
        <h1>
          How soon is your <em>next test?</em>
        </h1>
        <p>
          Start with a free assessment and two video questions. Premium adds a
          five-step plan for your chosen career.
        </p>
        <a className="mobileOffer link" href="#premium">
          See Premium · {monthlyPrice}/month <ArrowRight size={14} />
        </a>
      </section>
      <div className="cards offers">
        <article className="panel offer">
          <div className="row spread">
            <h2>
              <Layers3 />
              Free
            </h2>
            {v.user && !v.premium && (
              <span className="planTag">Current plan</span>
            )}
          </div>
          <p>For a quick session between lectures.</p>
          <div className="amount">
            <strong>£0</strong> / month
          </div>
          <Link className="btn alt" href="/#career">
            Start practising <ArrowRight size={16} />
          </Link>
          <small>No card needed</small>
          <List
            items={[
              "20 starter questions, plus one free interview pair every 24 hours",
              "Question bank allowance of 7 a day with an account, 5 as a guest",
              "Daily picks from " +
                bank.length +
                " exercises with worked solutions",
              "Practice in all " +
                games.length +
                " games and scores in " +
                freeGames,
              "Video mock interviews with self-review",
              "All crash courses and the CV workshop for every career",
              "All 8 Python lessons and 10 walkthroughs",
              "8 Python challenges, a practice task and a mock test",
              "Study planner and application tracker",
              ...(sessionLimitsEnabled()
                ? ["2 hours of practice per day with a Free account"]
                : []),
            ]}
          />
        </article>
        <article id="premium" className="panel offer premiumOffer">
          <div className="row spread">
            <h2>
              <Sparkles />
              Premium
            </h2>
            <span className="planTag">
              {v.premium ? "Current plan" : "For assessment week"}
            </span>
          </div>
          <p>
            For timed mocks and back-to-back practice.{" "}
            <Link className="link" href="/practice/drills">
              Explore technical sets →
            </Link>
          </p>
          <div className="amount">
            <strong>{monthlyPrice}</strong> / month
          </div>
          {v.complimentary ? (
            <Link className="btn" href="/assessments">
              Start a mock
            </Link>
          ) : v.premium ? (
            <UpgradeButton portal />
          ) : !open ? (
            <Link className="btn" href="/assessments">
              Try a free mini mock <ArrowRight size={16} />
            </Link>
          ) : v.user ? (
            <UpgradeButton label="Get Premium" />
          ) : (
            <Link className="btn" href="/login?next=/pricing">
              Log in to upgrade <ArrowRight size={16} />
            </Link>
          )}
          <small>
            {v.complimentary
              ? "Complimentary access · No renewal"
              : !open && !v.premium
                ? "Preview price · Paid signups are closed"
                : "Monthly subscription · Renews until cancelled"}
          </small>
          <List
            items={[
              "Everything in Free, plus",
              practiceCount.toLocaleString("en-GB") +
                " technical and logic questions, including number variations",
              "Guided applications and 100 mock sets per career track",
              "Interview coaching and a worked assessment centre case",
              "All 45 Python challenges and 8 practice tasks with mock tests",
              "Unlimited practice time and daily questions",
              "Up to 40 questions per mock",
              "Focus mocks tailored to past mistakes",
              "Unlimited test and game starts",
              "Five weeks of practice with 10 papers and 5 interview sets",
              "Compare employers by your priorities and print a shortlist",
              "Scores and round reports in all " + games.length + " games",
              ...(ai ? [limit + " opt-in AI answer reviews per month"] : []),
            ]}
          />
        </article>
      </div>
      <section
        id="redeem"
        className="panel stack"
        style={{ marginTop: 24, scrollMarginTop: 100 }}
      >
        <h2>
          {v.complimentary ? "Complimentary Premium is active" : "Premium code"}
        </h2>
        {v.complimentary ? (
          <p>No expiry date or recurring charge.</p>
        ) : v.premium ? (
          <p>You already have Premium.</p>
        ) : v.user ? (
          <RedeemPremium />
        ) : (
          <Link className="link" href="/login?next=/pricing%23redeem">
            Sign in to redeem a code
          </Link>
        )}
      </section>
      <section className="priceGuide">
        <p style={{ textAlign: "center", marginBottom: 24 }}>
          <Link href="/shortlist" className="link">
            See how the Premium shortlist works <ArrowRight size={15} />
          </Link>
        </p>
        <h2>Make the most of one month</h2>
        <div className="studySteps">
          {(
            [
              [
                Timer,
                "Run a timed mock",
                "Choose your target role. Review the questions you missed and check the working.",
                "/assessments",
                "Set up a mock",
              ],
              [
                Gamepad2,
                "Drill one skill",
                "Replay a memory or reasoning game and compare your results on the same device.",
                "/games",
                "Explore games",
              ],
              [
                MessagesSquare,
                "Practise out loud",
                "Record a short introduction and listen for one thing to improve on your next take.",
                "/interviews",
                "Try an interview",
              ],
            ] as const
          ).map(([Icon, title, description, url, label]) => (
            <article className="panel" key={url}>
              <Icon size={21} />
              <h3>{title}</h3>
              <p>{description}</p>
              <Link className="link" href={url}>
                {label}
                <ArrowRight size={14} />
              </Link>
            </article>
          ))}
        </div>
      </section>
      <section className="priceQuestions">
        <h2>Before you choose</h2>
        {[
          [
            "Can I try Internity without paying?",
            "Yes. Open Practice as a guest for five assessment questions each day. A free account gives you seven. Guest progress stays separate from account history.",
          ],
          [
            "How does a focus mock work?",
            "After you submit an assessment, Internity checks your recent mistakes. It can reserve places in your next mock for up to three weaker skills that match your chosen subjects and difficulty.",
          ],
          [
            "How many mocks can I take?",
            "Premium has no daily time or mock limit. Each test can include up to 40 different questions depending on your filters. Free and guest plans reserve your question allowance when you start. Resume unfinished sessions from your dashboard.",
          ],
          [
            "What happens after a month?",
            "A paid subscription renews monthly at " +
              monthlyPrice +
              " until cancelled. Use Manage subscription in your account to open the billing portal. Check your renewal date and cancellation details there.",
          ],
          [
            "Does interview practice cost extra?",
            ai
              ? "Both plans include self-review. Premium includes " +
                limit +
                " optional AI reviews per month. Each request uses one credit, including unsuccessful requests."
              : "Recording, playback and self-review are free. AI feedback is currently unavailable.",
          ],
        ].map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <Plus size={17} />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
    </main>
  );
}
