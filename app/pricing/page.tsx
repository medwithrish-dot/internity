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
import BillingChoice from "./BillingChoice";
import { monthlyPrice, annualPrice } from "@/lib/plans";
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
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ billing?: string }>;
}) {
  const selected = (await searchParams).billing;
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
    process.env.STRIPE_SECRET_KEY &&
    process.env.STRIPE_WEBHOOK_SECRET &&
    process.env.NEXT_PUBLIC_SITE_URL;
  const monthly = Boolean(open && process.env.STRIPE_PRICE_ID),
    annual = Boolean(open && process.env.STRIPE_ANNUAL_PRICE_ID);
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
          See Premium plans <ArrowRight size={14} />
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
              "Crash courses and CV guidance for available careers",
              "Law applications with word and character counters",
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
              {v.premium ? "Current plan" : "Monthly or yearly"}
            </span>
          </div>
          <p>
            For timed mocks and back-to-back practice.{" "}
            <Link className="link" href="/practice/drills">
              Explore technical sets →
            </Link>
          </p>
          {v.complimentary ? (
            <>
              <Link className="btn" href="/assessments">
                Start a mock
              </Link>
              <small>Complimentary access · No renewal</small>
            </>
          ) : v.premium ? (
            <>
              <UpgradeButton portal />
              <small>
                Check your billing period and next payment in your account.
              </small>
            </>
          ) : (
            <BillingChoice
              initial={
                selected === "year" || (!selected && annual && !monthly)
                  ? "year"
                  : "month"
              }
              monthly={monthly}
              annual={annual}
              signedIn={Boolean(v.user)}
            />
          )}
          <List
            items={[
              "Everything in Free, plus",
              practiceCount.toLocaleString("en-GB") +
                " technical and logic questions, including number variations",
              "Guided applications and 100 mock sets per career track",
              "Interview coaching and a worked assessment centre case",
              "Timed law cases and client handovers",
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
        <h2>Make the most of Premium</h2>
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
            "How does Premium renew?",
            "Both options include the same features. Monthly renews at " +
              monthlyPrice +
              " every month. Yearly renews at " +
              annualPrice +
              " every year, paid in full. Both renew automatically until cancelled. Use Manage subscription in your account to check your renewal date or cancel.",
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
