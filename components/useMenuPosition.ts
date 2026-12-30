import { useEffect, useRef } from "react";
export function useMenuPosition(open: boolean) {
  const input = useRef<HTMLInputElement>(null),
    menu = useRef<HTMLDivElement>(null);
  // Use the space left by the on-screen keyboard, including when it pans the page.
  useEffect(() => {
    if (!open) return;
    const viewport = window.visualViewport;
    function place() {
      const field = input.current?.getBoundingClientRect(),
        box = menu.current;
      if (!field || !box) return;
      const top = viewport?.offsetTop ?? 0;
      const below =
        top + (viewport?.height ?? window.innerHeight) - field.bottom;
      const above =
        (box.parentElement?.getBoundingClientRect().top ?? field.top) - top;
      const flip = below < 200 && above > below;
      box.dataset.above = String(flip);
      box.style.setProperty(
        "--room",
        Math.max(80, (flip ? above : below) - 16) + "px",
      );
    }
    place();
    viewport?.addEventListener("resize", place);
    viewport?.addEventListener("scroll", place);
    window.addEventListener("scroll", place, { passive: true });
    return () => {
      viewport?.removeEventListener("resize", place);
      viewport?.removeEventListener("scroll", place);
      window.removeEventListener("scroll", place);
    };
  }, [open]);
  return { input, menu };
}
