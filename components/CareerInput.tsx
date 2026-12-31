"use client";
import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { careerMenu } from "@/lib/careerSearch";
import { useMenuPosition } from "./useMenuPosition";
import s from "./employerInput.module.css";

type Option = { id: string; name: string; group: string };
export default function CareerInput({
  options,
  value,
  change,
  label = "Career",
}: {
  options: readonly Option[];
  value: string;
  change: (id: string) => void;
  label?: string;
}) {
  const id = useId(),
    list = id + "-roles";

  const [open, show] = useState(false),
    [text, type] = useState<string | null>(null),
    [active, set] = useState(-1);
  const { matches, areas } = careerMenu(options, open ? (text ?? "") : "");
  const commercial =
    areas.length > 0 && (value === "law" || areas.some((c) => c.id === value));
  const selected = options.find((c) => c.id === (commercial ? "law" : value));
  const items = !open
    ? []
    : [...new Set(matches.map((c) => c.group))].flatMap((group) =>
        matches.filter((c) => c.group === group),
      );
  const { input, menu } = useMenuPosition(open);
  function close() {
    show(false);
    set(-1);
    type(null);
  }
  function choose(item: Option) {
    change(item.id);
    close();
  }
  function start() {
    show(true);
    if (text === null) input.current?.select();
  }
  return (
    <div className={s.field}>
      <div className={s.box}>
        <label htmlFor={id}>{label}</label>
        <input type="hidden" name="career" value={value} />
        <input
          type="text"
          ref={input}
          id={id}
          role="combobox"
          aria-autocomplete="list"
          autoComplete="off"
          spellCheck={false}
          aria-expanded={open}
          aria-controls={open ? list : undefined}
          aria-activedescendant={
            open && items[active] ? list + active : undefined
          }
          value={text ?? selected?.name ?? ""}
          placeholder="Search roles or fields"
          className={s.career}
          onFocus={start}
          onClick={start}
          onBlur={close}
          onChange={(e) => {
            type(e.target.value);
            show(true);
            set(-1);
          }}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing) return;
            if (e.key === "Escape" && open) {
              e.preventDefault();
              close();
            }
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              show(true);
              if (!items.length) return;
              const n =
                e.key === "ArrowDown"
                  ? Math.min(items.length - 1, active + 1)
                  : active < 0
                    ? items.length - 1
                    : Math.max(0, active - 1);
              set(n);
              requestAnimationFrame(() =>
                document
                  .getElementById(list + n)
                  ?.scrollIntoView({ block: "nearest" }),
              );
            }
            if (e.key === "Enter" && open) {
              e.preventDefault();
              const match =
                items[active] ??
                (items.length === 1
                  ? items[0]
                  : items.find(
                      (c) =>
                        c.name.toLowerCase() === text?.trim().toLowerCase(),
                    ));
              if (match) choose(match);
            }
          }}
        />
        <ChevronDown className={s.chevron} aria-hidden size={16} />
        {open && (
          <div
            className={s.menu}
            ref={menu}
            onMouseDown={(e) => e.preventDefault()}
          >
            <ul id={list} key={text} role="listbox" aria-label="Career paths">
              {items.map((c, i) => (
                <li
                  key={c.id}
                  id={list + i}
                  role="option"
                  aria-label={c.name}
                  aria-selected={active === i}
                  onClick={() => choose(c)}
                >
                  {items[i - 1]?.group !== c.group && (
                    <small className={s.branch}>{c.group}</small>
                  )}
                  {c.name}
                </li>
              ))}
            </ul>
            <div role="status" className={items.length ? s.srOnly : undefined}>
              {items.length
                ? items.length + " matching roles"
                : /^(tech|technology|software)$/i.test(text?.trim() ?? "")
                  ? "Technology is a work in progress."
                  : "No matching roles. Try law, finance or engineering."}
            </div>
          </div>
        )}
      </div>
      {commercial && (
        <label className={s.area}>
          Practice area <span>(optional)</span>
          <select value={value} onChange={(e) => change(e.target.value)}>
            <option value="law">General commercial law</option>
            {areas.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
      )}
    </div>
  );
}
