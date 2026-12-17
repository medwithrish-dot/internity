"use client";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
export default function Navbar({ signedIn }: { signedIn: boolean }) {
  const current = usePathname(),
    [open, toggle] = useState(false);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") toggle(false);
      }}
    >
      <nav
        className="wrap row"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) toggle(false);
        }}
      >
        <Link className="brand" href="/">
          Internity
        </Link>
        <div className={"navlinks " + (open ? "open" : "")} id="menu">
          {[
            "Learn",
            "Practice",
            "Assessments",
            "Games",
            "Interviews",
            "Dashboard",
          ].map((label) => (
            <Link
              key={label}
              aria-current={
                current.startsWith("/" + label.toLowerCase())
                  ? "page"
                  : undefined
              }
              href={"/" + label.toLowerCase()}
            >
              {label}
            </Link>
          ))}
        </div>
        <div className="row actions">
          {signedIn ? (
            <Link href="/account" className="btn">
              My account
            </Link>
          ) : (
            <>
              <Link href="/login">Log in</Link>
              <Link className="btn" href="/signup">
                Get started <ArrowUpRight size={17} />
              </Link>
            </>
          )}
          <button
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => toggle(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
    </header>
  );
}
