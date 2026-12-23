import TradingPractice from "./TradingPractice";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Trading & quant practice | Internity",
  description:
    "Timed mental maths, number sequences and market judgement drills with worked answers.",
};

export default function Page() {
  return <TradingPractice />;
}
