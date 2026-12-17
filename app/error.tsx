"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="page narrow stack">
      <h1>We couldn’t load this page</h1>
      <p>
        Check your connection and retry. For local setup, check the storage
        settings in the README.
      </p>
      <button className="btn" onClick={reset}>
        Try again
      </button>
    </main>
  );
}
