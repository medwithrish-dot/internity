import { redirect } from "next/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const cat = [
    "numerical-reasoning",
    "",
    "verbal-reasoning",
    "",
    "logical-abstract-reasoning",
    "",
    "situational-judgement",
    "financial-commercial-knowledge",
  ].indexOf(section);
  redirect("/practice?cat=" + cat);
}
