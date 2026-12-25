import Link from "next/link";
import {
  ArrowUpRight,
  ChartNoAxesCombined,
  Shapes,
  Landmark,
  ChevronDown,
  Compass,
} from "lucide-react";
import { gameUrl } from "@/lib/games";
const labs = [
  { href: "/games/reasoning", label: "Reasoning lab", Icon: Shapes },
  {
    href: "/games/markets",
    label: "Trading & quant",
    Icon: ChartNoAxesCombined,
  },
  { href: "/games/banking", label: "IB interviews", Icon: Landmark },
];
const paths: Record<string, [string, string][]> = {
  "Arctic Shores": [
    ["Rule switching", gameUrl("Harbour Dispatcher")],
    ["Day or night", gameUrl("Daybreak")],
    ["Dial timing", gameUrl("Pin Point")],
    ["Balance", gameUrl("Cargo Equilibrium")],
  ],
  "Aon / cut-e": [
    ["Switch routes", gameUrl("Route Composer")],
    ["Grid memory", gameUrl("Bloom Map")],
    ["Digit recall", gameUrl("Code Echo")],
    ["Filtering", gameUrl("Dispatch Filter")],
  ],
  Cappfinity: [
    ["Numerical reasoning", "/games/reasoning?drill=numerical"],
    ["Critical reasoning", gameUrl("Priority Grid")],
    ["Verbal reasoning", "/games/reasoning?drill=verbal"],
    ["Situational judgement", "/games/banking?drill=judgement"],
  ],
  SHL: [
    ["Interactive numerical", "/games/reasoning?drill=numerical"],
    ["Abstract reasoning", "/games/reasoning?drill=abstract"],
    ["Deductive reasoning", gameUrl("Cargo Equilibrium")],
    ["Checking", gameUrl("Detail Scanner")],
  ],
  Pymetrics: [
    ["Balloon risk", gameUrl("Air Reserve")],
    ["Selective attention", gameUrl("Signal Dock")],
    ["Recall", gameUrl("Beacon Trail")],
    ["Inhibition", gameUrl("Dispatch Filter")],
  ],
  "Talent Q": [
    ["Numerical reasoning", "/games/reasoning?drill=numerical"],
    ["Verbal reasoning", "/games/reasoning?drill=verbal"],
    ["Logical patterns", "/games/reasoning?drill=abstract"],
    ["Attention to detail", gameUrl("Detail Scanner")],
  ],
  Optiver: [
    ["All trading & Zap-N drills", "/games/markets/trader"],
    ["Beat the Odds practice", "/games/markets/quant?drill=odds"],
    ["Likelihood ranking", "/games/markets/quant?drill=likelihood"],
    ["80 in 8", "/games/markets/quant?drill=arithmetic"],
    ["Number logic", "/games/markets/quant?drill=sequences"],
    ["Three-factor estimation", "/games/markets/trader?drill=estimate"],
    ["Poker odds", gameUrl("River Call")],
  ],
  "Investment banking": [
    ["Data tables & logic grid", "/games/banking/exhibits"],
    ["Deal maths", "/games/banking?drill=maths"],
    ["Technical interviews", "/games/banking"],
    ["Workplace judgement", "/games/banking?drill=judgement"],
    ["Mock interview", "/interviews"],
  ],
};
export default function PracticeRoutes() {
  return (
    <div className="route-hub">
      <div className="route-list">
        {labs.map(({ href, label, Icon }) => (
          <Link key={href} href={href}>
            <Icon size={18} />
            {label}
            <ArrowUpRight size={14} />
          </Link>
        ))}
      </div>
      <details>
        <summary>
          <Compass size={18} />
          Practice by provider <ChevronDown size={15} />
        </summary>
        <div className="route-more">
          <p>
            Independent practice by skill. These are original exercises,
            unaffiliated with the providers listed.
          </p>
          <div>
            {Object.entries(paths).map(([name, items]) => (
              <section key={name}>
                <h3>{name}</h3>
                {items.map(([text, link]) => (
                  <Link key={text} href={link}>
                    {text}
                    <ArrowUpRight size={13} />
                  </Link>
                ))}
              </section>
            ))}
          </div>
        </div>
      </details>
    </div>
  );
}
