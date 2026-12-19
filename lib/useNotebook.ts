"use client";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { Notebook, RecordTypes, Kind } from "./notebook";
import { post } from "./post";
export function useNotebook(initial: Notebook) {
  const [book, set] = useState(initial),
    [saving, busy] = useState(false),
    [error, err] = useState("");
  const lock = useRef(false),
    router = useRouter();
  async function save<K extends Kind>(
    kind: K,
    id: string,
    value: RecordTypes[K] | null,
  ) {
    if (lock.current) return false;
    lock.current = true;
    busy(true);
    err("");
    try {
      const next = await post(
        { rev: book.rev, kind, id, value },
        "/api/notebook",
      );
      set(next);
      router.refresh();
      return true;
    } catch (e) {
      err((e as Error).message);
      return false;
    } finally {
      lock.current = false;
      busy(false);
    }
  }
  return { book, save, saving, error };
}
