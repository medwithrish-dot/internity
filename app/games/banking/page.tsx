import Link from "next/link";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Calculator,
  ListChecks,
} from "lucide-react";
import Practice from "./Practice";
import s from "./banking.module.css";

export const metadata = {
  title: "Investment banking interview practice | Internity",
};
const tracks = [
  { id: "interview", label: "IB interviews", icon: BriefcaseBusiness },
  { id: "maths", label: "Deal maths", icon: Calculator },
  { id: "judgement", label: "Workplace judgement", icon: ListChecks },
] as const;

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ drill?: string }>;
}) {
  const { drill } = await searchParams;
  const track = tracks.find((x) => x.id === drill) ?? tracks[0];
  return (
    <main className={s.shell}>
      <div className={s.top}>
        <span>Interview practice</span>
        <Link href="/games">
          <ArrowLeft size={16} /> All games
        </Link>
      </div>
      <h1>
        {track.id === "judgement"
          ? "Workplace judgement"
          : "Investment banking"}
      </h1>
      <nav className={s.tracks} aria-label="Practice sets">
        {tracks.map(({ label, id, icon: Icon }) => (
          <Link
            key={id}
            href={"/games/banking?drill=" + id}
            aria-current={id === track.id ? "page" : undefined}
          >
            <Icon size={19} aria-hidden />
            {label}
          </Link>
        ))}
      </nav>
      <Practice key={track.id} track={track.id} />
    </main>
  );
}
