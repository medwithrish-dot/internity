import { openPython, type Search } from "../redirect";
export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Search>;
}) {
  openPython(await searchParams, (await params).slug);
}
