"use client";
import Link from "next/link";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="page narrow stack">
      <h1>We couldn’t load this page</h1>
      <p>Try again or open a practice set that works without saved sessions.</p>
      <button className="btn" onClick={reset}>
        Try again
      </button>
      <div className="row">
        <Link className="link" href="/mocks">
          Mock library
        </Link>
        <Link className="link" href="/games">
          Practice games
        </Link>
      </div>
    </main>
  );
}
