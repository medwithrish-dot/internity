"use client";
import Link from "next/link";
import {
  LockKeyhole,
  Menu,
  LayoutGrid,
  X,
  ArrowUpRight,
  ChevronDown,
  BookOpen,
  Timer,
  Gamepad2,
  Library,
  LayoutDashboard,
  CalendarDays,
  ClipboardList,
  Layers,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
const tools = [
  ["#career", "Career plan", "Choose a role and try the free starter", Layers],
  ["practice", "Practice home", "Pick a topic or start a mixed set", Library],
  ["practice/library", "Question bank", "Browse individual exercises", Layers],
  [
    "mocks",
    "Mock library",
    "Role-specific tests and interviews",
    ClipboardList,
  ],
  ["assessments", "Mock assessments", "Build a timed test", Timer],
  [
    "behavioural",
    "Behavioural assessments",
    "Work preferences on a seven-point scale",
    ClipboardList,
  ],
  ["learn", "Student guides", "From search to offer", BookOpen],
  [
    "applications",
    "Application tracker",
    "Manage roles and deadlines",
    CalendarDays,
  ],
] as const;
export default function Navbar({ signedIn }: { signedIn: boolean }) {
  const current = usePathname(),
    [mobile, menu] = useState(false),
    [expanded, expand] = useState(false);
  const root = useRef<HTMLElement>(null),
    trigger = useRef<HTMLButtonElement>(null),
    burger = useRef<HTMLButtonElement>(null);
  function close() {
    menu(false);
    expand(false);
  }
  useEffect(() => {
    function outside(e: Event) {
      if (!root.current?.contains(e.target as Node)) close();
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    window.addEventListener("popstate", close);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      window.removeEventListener("popstate", close);
    };
  }, []);
  const active = (path: string) =>
    path === "practice"
      ? current === "/practice"
      : current === "/" + path || current.startsWith("/" + path + "/");
  return (
    <header
      className="mast"
      ref={root}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          if (mobile) burger.current?.focus();
          else if (expanded) trigger.current?.focus();
          close();
        }
      }}
    >
      <nav
        className="wrap row"
        aria-label="Main"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) close();
        }}
      >
        <Link className="brand" href="/">
          Internity
        </Link>
        <div className={"mainMenu " + (mobile ? "shown" : "")} id="menu">
          <div
            className="prepMenu"
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) expand(false);
            }}
          >
            <button
              className="prepTrigger"
              ref={trigger}
              aria-expanded={expanded}
              aria-controls="prep"
              data-active={tools.some(([slug]) => active(slug))}
              onClick={() => expand(!expanded)}
            >
              <LayoutGrid size={15} /> Practice <ChevronDown size={15} />
            </button>
            <div id="prep" className={"toolLinks " + (expanded ? "shown" : "")}>
              {tools.map(([slug, name, desc, Icon]) => (
                <Link
                  key={slug}
                  onClick={close}
                  aria-current={active(slug) ? "page" : undefined}
                  href={"/" + slug}
                >
                  <Icon size={18} />
                  <span>
                    {name}
                    <small>{desc}</small>
                  </span>
                </Link>
              ))}
            </div>
          </div>
          <Link
            className="gamesLink"
            aria-current={active("games") ? "page" : undefined}
            href="/games"
          >
            <Gamepad2 size={18} />
            Games
          </Link>
          {[
            ["coding", "Coding"],
            ["interviews", "Interviews"],
            ["pricing", "Premium"],
          ].map(([slug, title]) => (
            <Link
              key={title}
              aria-current={active(slug) ? "page" : undefined}
              href={"/" + slug}
            >
              {slug === "coding" && (
                <LockKeyhole size={13} aria-label="Work in progress" />
              )}{" "}
              {title}
            </Link>
          ))}
          <Link
            href="/dashboard"
            aria-current={active("dashboard") ? "page" : undefined}
            className="dashLink"
          >
            <LayoutDashboard size={15} />
            Dashboard
          </Link>
          {!signedIn && (
            <Link className="mobileLogin" href="/login">
              Log in
            </Link>
          )}
        </div>
        <div className="row actions">
          <Link
            className="gamesLink compactGames"
            aria-current={active("games") ? "page" : undefined}
            href="/games"
          >
            <Gamepad2 size={17} />
            Games
          </Link>
          {signedIn ? (
            <Link className="btn" href="/account">
              My account
            </Link>
          ) : (
            <>
              <Link href="/login">Log in</Link>
              <Link className="btn" href="/signup">
                Get started <ArrowUpRight size={15} />
              </Link>
            </>
          )}
          <button
            ref={burger}
            aria-label="Menu"
            aria-expanded={mobile}
            aria-controls="menu"
            onClick={() => menu(!mobile)}
          >
            {mobile ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
    </header>
  );
}
