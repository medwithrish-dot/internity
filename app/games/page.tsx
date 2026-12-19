import Arcade from "@/components/Arcade";
import { viewer, local } from "@/lib/store";
import { answer } from "@/lib/gameEngine";
import { games } from "@/lib/games";
export const metadata = {
  title: "Cognitive games for internship assessments | Internity",
};
export default async function Page() {
  const v = await viewer();
  return (
    <Arcade
      premium={v.premium || local}
      local={local}
      examples={games.map((g) => [0, 1, 2].map((i) => answer(g[0], 733, i)))}
    />
  );
}
