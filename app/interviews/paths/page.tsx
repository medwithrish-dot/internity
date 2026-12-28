import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Landmark,
  ChartCandlestick,
  ShieldCheck,
  Presentation,
  Scale,
  Code2,
  Calculator,
  Cog,
  ChevronDown,
} from "lucide-react";
import { roles } from "@/lib/types";
import { packs, rolePool } from "@/lib/studio";
const icons = [
  Compass,
  Landmark,
  ChartCandlestick,
  ShieldCheck,
  Presentation,
  Scale,
  Code2,
  Calculator,
  Cog,
];
export const metadata = { title: "Sector interview packs | Internity" };
export default function Page() {
  return (
    <main className="wrap workspace stack">
      <div className="interviewIntro">
        <h1>Career packs</h1>
        <p>Pick a sector to build a mock, or try one of its questions first.</p>
      </div>
      <div className="cards careerPacks">
        {packs.map(([slug, desc], i) => {
          const Icon = icons[i],
            pool = rolePool(i);
          return (
            <article className="panel stack" key={slug}>
              <div className="row">
                <span className={"icon c" + (i % 4)}>
                  <Icon size={20} />
                </span>
                <div>
                  <h3>{roles[i]}</h3>
                  <small>{pool.length} questions</small>
                </div>
              </div>
              <p>{desc}</p>
              <details>
                <summary>
                  Preview questions <ChevronDown size={14} />
                </summary>
                {pool.map((q) => (
                  <Link
                    className="hubRow"
                    href={"/interviews/studio?q=" + q.id}
                    key={q.id}
                  >
                    <span>{q.prompt}</span>
                    <ArrowRight size={15} />
                  </Link>
                ))}
              </details>
              <Link className="link" href={"/interviews/studio?pack=" + slug}>
                Build mock <ArrowRight size={16} />
              </Link>
            </article>
          );
        })}
      </div>
    </main>
  );
}
