import { buySideCases } from "@/lib/buySide";
import { Issue, storageReady, viewer } from "@/lib/store";
import Papers from "./Papers";
export const metadata = {
  title: "Finance assessment practice | Internity",
  description:
    "Practise valuation, accounting and markets with timed papers and worked solutions.",
};
export default async function Page() {
  const account = storageReady
    ? await viewer().catch((err: unknown) => {
        if (err instanceof Issue && err.status === 503) return null;
        throw err;
      })
    : null;
  return (
    <Papers
      buySide={account?.premium ? buySideCases : buySideCases.slice(0, 4)}
    />
  );
}
