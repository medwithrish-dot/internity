"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import Link from "next/link";
import {
  BookOpen,
  Code2,
  GraduationCap,
  FolderKanban,
  History,
  PenLine,
  LayoutGrid,
  Library,
  Mic2,
  SquareTerminal,
  AudioLines,
  Users,
} from "lucide-react";
const code = [
  ["", "Overview", LayoutGrid],
  ["/course", "JavaScript", GraduationCap],
  ["/python", "Python", Code2],
  ["/lessons", "Handbook", BookOpen],
  ["/challenges", "Challenges", SquareTerminal],
  ["/hackathons", "Hackathons", FolderKanban],
] as const;
const interview = [
  ["", "Overview", LayoutGrid],
  ["/studio", "Mock interview", Mic2],
  ["/questions", "Question bank", Library],
  ["/paths", "Career packs", Users],
  ["/stories", "STAR workshop", PenLine],
  ["/reports", "Reports", History],
] as const;
export default function HubNav({ coding = false }: { coding?: boolean }) {
  const root = coding ? "/coding" : "/interviews",
    path = usePathname();
  const nav = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const item = nav.current?.querySelector<HTMLElement>("[aria-current]");
    if (item && nav.current)
      nav.current.scrollLeft = item.offsetLeft - nav.current.offsetLeft - 14;
  }, [path]);
  return (
    <div className={coding ? "hubBar" : "interviewRail"}>
      <div className={coding ? "wrap hubInner" : "railInner"}>
        <Link className="hubBrand" href={root}>
          {coding ? <Code2 /> : <AudioLines size={19} />}
          {coding ? "Code lab" : "Interview prep"}
        </Link>
        <div
          ref={nav}
          role="navigation"
          aria-label={coding ? "Code lab" : "Interview prep"}
        >
          {(coding ? code : interview).map(([p, title, Icon]) => {
            const href = root + String(p);
            return (
              <Link
                key={href}
                href={href}
                aria-current={
                  (p ? path.startsWith(href) : path === href)
                    ? "page"
                    : undefined
                }
              >
                <Icon size={17} />
                {coding ? (
                  String(title)
                ) : (
                  <>
                    <span>{title}</span>
                    <span className="shortTitle">
                      {(
                        {
                          "Mock interview": "Mock",
                          "Question bank": "Questions",
                          "Career packs": "Careers",
                          "STAR workshop": "STAR",
                        } as Record<string, string>
                      )[title] ?? title}
                    </span>
                  </>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
