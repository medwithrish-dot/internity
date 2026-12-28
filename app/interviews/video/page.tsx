import { viewer } from "@/lib/store";
import FreeMockPreview from "@/app/mocks/FreeMockPreview";
import VideoPractice from "./VideoPractice";
export default async function Page() {
  return (await viewer()).premium ? (
    <VideoPractice />
  ) : (
    <FreeMockPreview video />
  );
}
