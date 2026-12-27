import { openPython, type Search } from "./redirect";
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Search>;
}) {
  openPython(await searchParams);
}
