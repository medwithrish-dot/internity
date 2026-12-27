import "../practice/practice.css";
import { focusSkills } from "@/lib/assessment";
import { goalOf } from "@/lib/notebook";
import Setup from "@/components/Setup";
import { catalogueAvailable, library } from "@/lib/content";
import {
  viewer,
  history,
  used,
  allowance,
  local,
  notebook,
  Issue,
  storageReady,
} from "@/lib/store";
import FreeMockPreview, { PremiumMockLibrary } from "../mocks/FreeMockPreview";
export const metadata = { title: "Mock online assessments | Internity" };
export default async function Page() {
  if (!storageReady) return <FreeMockPreview fallback />;
  const v = await viewer().catch((error: unknown) => {
    if (error instanceof Issue && error.status === 503) return null;
    throw error;
  });
  if (!v) return <FreeMockPreview fallback />;
  const fallback = v.premium ? (
    <PremiumMockLibrary fallback />
  ) : (
    <FreeMockPreview fallback />
  );
  if (!(await catalogueAvailable())) return fallback;
  const setup = await Promise.all([
    library(),
    used(v),
    notebook(v.owner),
    v.premium || local ? history(v.owner).then(focusSkills) : undefined,
  ]).catch((error: unknown) => {
    if (error instanceof Issue && error.status === 503) return null;
    throw error;
  });
  if (!setup) return fallback;
  const [catalogue, units, book, weak] = setup;
  return (
    <Setup
      catalogue={catalogue}
      weak={weak}
      remaining={Math.max(0, allowance(v) - units)}
      signedIn={!!v.user}
      local={local}
      exam
      cat={-1}
      role={goalOf(book).role}
      skill=""
    />
  );
}
