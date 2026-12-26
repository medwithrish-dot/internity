import InterviewOverview from "@/components/InterviewOverview";
import { viewer, notebook, Issue, storageReady } from "@/lib/store";
import type { Notebook } from "@/lib/notebook";
export default async function Page() {
  let book: Notebook = { items: [], rev: 0 };
  let available = storageReady;
  if (storageReady) {
    try {
      book = await notebook((await viewer()).owner);
    } catch (error) {
      if (!(error instanceof Issue && error.status === 503)) throw error;
      available = false;
    }
  }
  return <InterviewOverview book={book} available={available} />;
}
