import Daily from "./Daily";
import { dailyBoard } from "./actions";
export const metadata = { title: "Daily Challenge | Internity" };
export default async function Page() {
  const data = await dailyBoard();
  return <Daily key={data.day} initial={data} />;
}
