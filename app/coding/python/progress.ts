import "server-only";
import { notebook, storageReady, viewer } from "@/lib/store";
import { rows, type Notebook } from "@/lib/notebook";

export async function codingProgress() {
  const visitor = await viewer().catch(() => null);
  const premium = visitor?.premium === true;
  const book =
    visitor && storageReady
      ? await notebook(visitor.owner).catch(() => null)
      : null;
  const initial: Notebook = book
    ? { rev: book.rev, items: rows(book, "code") }
    : { rev: 0, items: [] };
  return {
    premium,
    initial,
    canSync: !!book,
    verified: !!visitor,
    signedIn: !!visitor?.user,
  };
}
