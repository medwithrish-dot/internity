import Link from "next/link";
export default function Missing() {
  return (
    <main className="page narrow stack">
      <h1>Page unavailable</h1>
      <p>
        For a private session, open the account or browser you used to start it.
      </p>
      <Link className="btn" href="/dashboard">
        Back to dashboard
      </Link>
    </main>
  );
}
