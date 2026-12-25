import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Practice from "./Practice";
import s from "./exhibits.module.css";

export const metadata = { title: "Banking exhibits and logic | Internity" };
export default function Page() {
  return (
    <main className={s.shell}>
      <Link href="/games/banking">
        <ArrowLeft size={17} /> Investment banking
      </Link>
      <h1>Data interpretation &amp; logic</h1>
      <Practice />
    </main>
  );
}
