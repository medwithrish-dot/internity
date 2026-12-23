import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Lab from "./Lab";
import "./reasoning.css";

export const metadata = { title: "Reasoning lab | Internity" };

export default function Reasoning() {
  return (
    <main className="reason-lab">
      <div className="rs-heading">
        <h1>Reasoning lab</h1>
        <Link href="/games"><ArrowLeft size={16} aria-hidden /> All games</Link>
      </div>
      <p>Five questions per game. Work at your own pace and check each answer as you go.</p>
      <Lab />
      <p className="rs-small">Independent practice. Each game scores up to 100 points. Your progress lasts until you leave this page.</p>
    </main>
  );
}
