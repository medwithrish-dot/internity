"use client";
import { useId, useMemo, useState } from "react";
import type { Field } from "@/app/mocks/paths";
import { employerOptions, searchEmployers } from "@/lib/employerSearch";
import { groupName } from "@/app/learn/sectors/directory";
import s from "./employerInput.module.css";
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
    [active, set] = useState(-1);
  const options = useMemo(
    () => employerOptions(role, preferred, region),
    [role, preferred, region],
  );
  const results = open ? searchEmployers(options, value, role === "law") : [];
  const choose = (name: string) => {
    change(name);
    show(false);
    set(-1);
  };
  return (
    <div className={s.box}>
      <label htmlFor={id}>
        {label}
        {optional && <span> (optional)</span>}
      </label>
      <input
        id={id}
        type="text"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={open}
        aria-controls={list}
        aria-activedescendant={
          open && results[active] ? list + active : undefined
        }
        name="company"
        autoComplete="off"
        maxLength={64}
        value={value}
        placeholder={"Search " + options.length + " employers"}
        onFocus={() => show(true)}
        onClick={() => show(true)}
        onBlur={() => {
          show(false);
          set(-1);
        }}
        onChange={(e) => {
          change(e.target.value);
          show(true);
          set(-1);
        }}
        onKeyDown={(e) => {
          if (e.nativeEvent.isComposing) return;
          if (e.key === "Escape") {
            show(false);
            set(-1);
          } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            show(true);
            const n =
              e.key === "ArrowDown"
                ? Math.min(active + 1, Math.max(0, results.length - 1))
                : Math.max(active - 1, 0);
            set(n);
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
        <div className={s.menu}>
          <ul
            id={list}
            role="listbox"
            aria-label="Company suggestions"
            key={value}
          >
            {results.map((name, i) => (
              <li
                key={name}
                role="option"
                aria-label={name}
                id={list + i}
                aria-selected={active === i}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => choose(name)}
              >
                {name}
                {role === "law" && groupName(name) && (
                  <small>{groupName(name)}</small>
                )}
              </li>
            ))}
          </ul>
          {!results.length && <div>Use your own company name</div>}
        </div>
      )}
    </div>
  );
}
