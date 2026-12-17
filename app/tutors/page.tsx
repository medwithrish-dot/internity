import Link from "next/link";
export default function Tutors() {
  return (
    <main className="page narrow stack">
      <h1>Individual support</h1>
      <p>
        Mentor bookings and human CV reviews are currently unavailable. Your
        university careers service may offer one-to-one appointments.
      </p>
      <Link href="/guides/cv-ats" className="btn">
        Open the free CV guide
      </Link>
    </main>
  );
}
