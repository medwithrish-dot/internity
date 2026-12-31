import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Percent,
  ListOrdered,
  Timer,
  Binary,
  Blocks,
  Dices,
  ScanEye,
  Puzzle,
  Shapes,
  Repeat2,
  Gauge,
  Wind,
  Clock4,
  BrainCircuit,
  Hash,
  Calculator,
} from "lucide-react";
import { drills, type Drill } from "./rounds";
import Session from "./Session";
import s from "./trader.module.css";

export const metadata = {
  title: "Quant trading assessment practice | Internity",
};
const base = "/games/markets/";
const fast = (mode: Drill) => base + "trader?drill=" + mode;
const groups = [
  {
    title: "Numbers and probability",
    items: [
      [
        Percent,
        "Probability desk",
        "Beat the Odds practice",
        "Conditional probability and expected value",
        base + "quant?drill=odds",
      ],
      [
        ListOrdered,
        "Rank the odds",
        "Likelihood List practice",
        "Rank events using sample data",
        base + "quant?drill=likelihood",
      ],
      [
        Timer,
        "Arithmetic sprint",
        "80 in 8 practice",
        "Multiple choice under one running clock",
        base + "quant?drill=arithmetic",
      ],
      [
        Binary,
        "Sequence finder",
        "NumberLogic practice",
        "Identify the rule and the next term",
        base + "quant?drill=sequences",
      ],
      [
        Dices,
        "River Call",
        "Poker decisions",
        "Use pot odds with one card to come",
        "/games?game=River%20Call",
      ],
      [
        Calculator,
        "Trading warm-ups",
        "Quick sets",
        "Mental maths, patterns and market quotes",
        "/games/markets",
      ],
    ],
  },
  {
    title: "Zap-N skill practice",
    items: [
      [
        Wind,
        "Air Reserve",
        "Risk taking",
        "Bank a balloon before it bursts",
        "/games?game=Air%20Reserve",
      ],
      [
        Blocks,
        "Cargo Shift",
        "Planning",
        "Rearrange stacks in the fewest moves",
        base + "puzzles?drill=stacks",
      ],
      [
        Shapes,
        "Side step",
        "Reaction",
        "Ignore position and identify the symbol",
        fast("shapes"),
      ],
      [
        ScanEye,
        "Exact match",
        "Code comparison",
        "Pick the identical code under time pressure",
        fast("codes"),
      ],
      [
        BrainCircuit,
        "Digit relay",
        "Working memory",
        "Repeat, reverse and sort number streams",
        fast("digits"),
      ],
      [
        Hash,
        "Number Forge",
        "Arithmetic puzzles",
        "Combine four tiles to reach the target",
        base + "puzzles?drill=target",
      ],
      [
        Puzzle,
        "Signal Code",
        "Deduction",
        "Infer a hidden combination from feedback",
        base + "puzzles?drill=deduction",
      ],
      [
        Repeat2,
        "Double check",
        "Task switching",
        "Follow the active rule and ignore the decoy",
        fast("switch"),
      ],
      [
        Gauge,
        "Signal windows",
        "Divided attention",
        "Stop moving markers in their target zones",
        fast("windows"),
      ],
      [
        Clock4,
        "Dispatch desk",
        "Time management",
        "Collect overlapping orders as they become ready",
        fast("batches"),
      ],
    ],
  },
] as const;

export default async function Trader({
  searchParams,
}: {
  searchParams: Promise<{ drill?: string }>;
}) {
  const { drill } = await searchParams;
  const game = drill && Object.hasOwn(drills, drill) ? (drill as Drill) : null;
  return (
    <main className={s.shell}>
      <div className={s.top}>
        <span>Trading &amp; quant</span>
        <Link href={game ? base + "trader" : "/games"}>
          <ArrowLeft size={16} /> {game ? "All trading drills" : "All games"}
        </Link>
      </div>
      {game ? (
        <Session key={game} mode={game} />
      ) : (
        <>
          <h1>Quant trading practice</h1>
          <Link className="link" href="/learn/quant">
            Daily quant interview practice →
          </Link>
          <p>
            Original practice for skills reported in Optiver assessments. The
            mix varies by role. Internity is independent of Optiver.
          </p>
          <Link href={fast("estimate")} className={s.feature}>
            <div>
              <small>Estimation · Multiple choice</small>
              <h2>Product hunt</h2>
              <p>
                Rule out three products using bounds, rounding and the last
                digit.
              </p>
              <b>
                Try the drill <ArrowUpRight size={18} />
              </b>
            </div>
            <div className={s.example}>
              <span>69 × 72 × 81</span>
              <span>
                Ends in <strong>8</strong>
              </span>
            </div>
          </Link>
          {groups.map((group) => (
            <section key={group.title} className={s.group}>
              <h2>{group.title}</h2>
              <div className={s.tiles}>
                {group.items.map(([Icon, title, label, description, url]) => (
                  <Link key={title} href={url} prefetch={false}>
                    <i>
                      <Icon size={21} />
                    </i>
                    <div>
                      <small>{label}</small>
                      <h3>{title}</h3>
                      <p>{description}</p>
                    </div>
                    <ArrowUpRight size={17} />
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </>
      )}
    </main>
  );
}
