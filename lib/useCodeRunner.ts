"use client";
import { useCallback, useRef, useEffect, useState } from "react";
import type { Case } from "./challenges";
import type { TestOutput } from "./runCode";

export function useCodeRunner(isPython = false) {
  const active = useRef<Worker | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [running, wait] = useState(false);
  const cancel = useCallback(() => {
    active.current?.terminate();
    active.current = null;
    clearTimeout(timer.current);
    wait(false);
  }, []);
  useEffect(() => cancel, [cancel]);
  function runCode(
    source: string,
    cases: Case[],
    onSuccess: (results: TestOutput[]) => void,
    onError: (error: string) => void,
  ) {
    cancel();
    wait(true);
    function fail() {
      cancel();
      onError(
        "The runner stopped. Check for an infinite loop or refresh to reload the editor.",
      );
    }
    try {
      const worker = isPython
        ? new Worker(new URL("./python.worker.ts", import.meta.url), {
            type: "module",
          })
        : new Worker(new URL("./code.worker.ts", import.meta.url), {
            type: "module",
          });
      active.current = worker;
      timer.current = setTimeout(fail, 8000);
      worker.onerror = fail;
      worker.onmessage = ({ data }) => {
        if (active.current !== worker) return;
        cancel();
        if (data.error) onError(data.error);
        else onSuccess(data.results);
      };
      worker.postMessage({ source, cases });
    } catch {
      fail();
    }
  }
  return { runCode, cancel, running };
}
