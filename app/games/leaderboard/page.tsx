import Board from "./Board";
import { catalog, timedIds } from "@/components/arcade/catalog";
export const metadata = {
  title: "Cognitive games leaderboard | Internity",
  robots: { index: false },
};
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ game?: string; sort?: string }>;
}) {
  const p = await searchParams;
  const game = catalog.find((g) => g.id === p.game)?.id || "overall";
  const sort =
    [
      "score",
      "accuracy",
      "best",
      ...(game === "overall" || timedIds.includes(game) ? ["ms"] : []),
    ].find((s) => s === p.sort) || "score";
  return <Board key={game + "-" + sort} game={game} sort={sort} />;
}
