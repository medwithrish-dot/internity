import Quant from "./Quant";
import { isMode } from "./engine";
export const metadata = {
  title: "Quant practice | Internity",
  description:
    "Practise probability, ranking events, mental arithmetic and number sequences.",
};
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ drill?: string }>;
}) {
  const { drill } = await searchParams;
  const mode = isMode(drill) ? drill : "odds";
  return <Quant key={mode} mode={mode} />;
}
