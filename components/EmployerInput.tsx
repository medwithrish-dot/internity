"use client";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { Field } from "@/app/mocks/paths";
import { employerOptions, indexEmployers } from "@/lib/employerSearch";
import { groupName } from "@/app/learn/sectors/directory";
import s from "./employerInput.module.css";
const batch = 40;
export default function EmployerInput({
  role,
  preferred,
  region,
  value,
  change,
  label = "Company",
  optional = false,
}: {
  role: Field;
  preferred: string[];
  region?: string;
  value: string;
  change: (name: string) => void;
  label?: string;
  optional?: boolean;
}) {
  const id = useId(),
    list = id + "-list";

  const [open, show] = useState(false),
    [active, set] = useState(-1),
    [limit, setLimit] = useState(batch);
  const input = useRef<HTMLInputElement>(null),
    menu = useRef<HTMLDivElement>(null);
  // The mock form maps its recommended firms to a new array on each render.
  const preferredKey = JSON.stringify(preferred);
  const options = useMemo(
    () => employerOptions(role, JSON.parse(preferredKey), region),
    [role, preferredKey, region],
  );
  const search = useMemo(
    () => (open ? indexEmployers(options, role === "law") : null),
    [open, options, role],
  );
  const results = useMemo(() => search?.(value) ?? [], [search, value]);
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
  const close = () => {
    show(false);
    set(-1);
    setLimit(batch);
  };
  const choose = (name: string) => {
    change(name);
    close();
  };
  return (
    <div className={s.box}>
      <label htmlFor={id}>
        {label}
        {optional && <span> (optional)</span>}
      </label>
      <input
        ref={input}
        id={id}
        type="text"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={open}
        aria-controls={open ? list : undefined}
        aria-activedescendant={
          open && results[active] ? list + active : undefined
        }
        name="company"
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        maxLength={64}
        value={value}
        placeholder={"Search " + options.length + " employers"}
        onFocus={() => show(true)}
        onClick={() => show(true)}
        onBlur={close}
        onChange={(e) => {
          change(e.target.value);
          show(true);
          set(-1);
          setLimit(batch);
        }}
        onKeyDown={(e) => {
          if (e.nativeEvent.isComposing) return;
          if (e.key === "Escape" && open) {
            e.preventDefault();
            close();
          } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            show(true);
            const n =
              e.key === "ArrowDown"
                ? Math.min(active + 1, Math.max(0, results.length - 1))
                : Math.max(active - 1, 0);
            set(n);
            if (n >= limit) setLimit(limit + batch);
            requestAnimationFrame(() =>
              document
                .getElementById(list + n)
                ?.scrollIntoView({ block: "nearest" }),
            );
          } else if (e.key === "Enter" && open && results[active]) {
            e.preventDefault();
            choose(results[active]);
          }
        }}
      />
      {open && (
        <div
          className={s.menu}
          ref={menu}
          onMouseDown={(e) => e.preventDefault()}
        >
          <ul
            id={list}
            role="listbox"
            aria-label="Company suggestions"
            key={value}
            onScroll={({ currentTarget: el }) => {
              if (
                limit < results.length &&
                el.scrollHeight - el.scrollTop - el.clientHeight < 160
              )
                setLimit(limit + batch);
            }}
          >
            {results.slice(0, limit).map((name, i) => (
              <li
                key={name}
                role="option"
                aria-label={name}
                aria-posinset={i + 1}
                aria-setsize={results.length}
                id={list + i}
                aria-selected={active === i}
                onClick={() => choose(name)}
              >
                {name}
                {role === "law" && groupName(name) && (
                  <small>{groupName(name)}</small>
                )}
              </li>
            ))}
          </ul>
          <div role="status" className={results.length ? s.srOnly : undefined}>
            {results.length
              ? results.length +
                (results.length === 1 ? " suggestion" : " suggestions")
              : "Use your own company name"}
          </div>
        </div>
      )}
    </div>
  );
}
