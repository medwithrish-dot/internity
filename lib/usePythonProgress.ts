"use client";
import { useSyncExternalStore } from "react";
const key = "internity.python.solved.v1";
const changed = "internity-python-progress";
const initial = () => "";
function read() {
  try {
    return localStorage.getItem(key) ?? "";
  } catch {
    return "";
  }
}
function subscribe(update: () => void) {
  window.addEventListener(changed, update);
  window.addEventListener("storage", update);
  return () => {
    window.removeEventListener(changed, update);
    window.removeEventListener("storage", update);
  };
}
export function usePythonProgress(enabled = true) {
  const ids = useSyncExternalStore(
    subscribe,
    enabled ? read : initial,
    initial,
  );
  return new Set(ids.split(",").filter(Boolean));
}
export function setPythonProgress(id: string, done: boolean) {
  const solved = new Set(read().split(",").filter(Boolean));
  if (done) solved.add(id);
  else solved.delete(id);
  try {
    localStorage.setItem(key, [...solved].join(","));
    window.dispatchEvent(new Event(changed));
    return true;
  } catch {
    return false;
  }
}
