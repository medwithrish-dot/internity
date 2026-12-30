import Arcade from "@/components/Arcade";
import { viewer, local, read, storageReady } from "@/lib/store";
import { gameMistakes } from "@/lib/gameEngine";
import "./games.css";
import "./circuit.css";
import "./memory.css";
import "./learning.css";
import "./decisions.css";
export const metadata = {
  title: "Cognitive games for internship assessments | Internity",
};
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ retry?: string; game?: string }>;
}) {
  const v = await viewer();
  const { retry, game } = await searchParams;
  const s = typeof retry === "string" ? await read(v.owner, retry) : null;
  const rounds =
    s?.game === game && s?.version && s.version >= 2
      ? gameMistakes(s).map((r) => r.index)
      : [];
  return (
    <Arcade
      canRank={!!v.user && storageReady && !local}
      premium={v.premium || local}
      local={local}
      retry={
        s?.game && rounds.length
          ? {
              game: s.game,
              seed: s.seed,
              rounds,
              version: s.version,
              levels: gameMistakes(s).map((r) => r.wins),
            }
          : undefined
      }
    />
  );
}
