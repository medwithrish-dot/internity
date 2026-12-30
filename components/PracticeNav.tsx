import Link from "next/link";
import {
  LayoutGrid,
  SlidersHorizontal,
  Library,
  Timer,
  Layers,
} from "lucide-react";
const tabs = [
  ["Topics", "/practice", LayoutGrid],
  ["Custom set", "/practice?custom=1", SlidersHorizontal],
  ["Question bank", "/practice/library", Library],
  ["Mock tests", "/assessments", Timer],
  ["Technical sets", "/practice/drills", Layers],
  ["Behavioural", "/behavioural", SlidersHorizontal],
] as const;
export default function PracticeNav({ active }: { active: number }) {
  return (
    <nav className="wrap prepNav" aria-label="Practice sections">
      {tabs.map(([title, url, Icon], i) => (
        <Link
          key={title}
          href={url}
          aria-current={i === active ? "page" : undefined}
        >
          <Icon size={16} />
          {title}
        </Link>
      ))}
    </nav>
  );
}
