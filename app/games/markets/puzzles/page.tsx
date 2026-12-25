import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { drills } from "./logic";
import Puzzle from "./Puzzle";
import s from "./puzzles.module.css";

export const metadata = { title: "Logic challenges | Internity" };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ drill?: string }>;
}) {
  const { drill } = await searchParams;
  const mode = drill === "deduction" || drill === "target" ? drill : "stacks";
  return (
    <main className={s.page}>
      <Link className={s.back} href="/games/markets/trader">
        <ArrowLeft size={17} aria-hidden /> Trading &amp; quant practice
      </Link>
      <h1>{drills[mode].name}</h1>
      <Puzzle mode={mode} key={mode} />
    </main>
  );
}
