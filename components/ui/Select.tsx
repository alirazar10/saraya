"use client";

import { useEffect, useId, useRef, useState } from "react";
import Pendant from "./Pendant";

type Option<T extends string> = { value: T; label: string };

const MENU_WIDTH = 220;

/**
 * A styled single-choice dropdown (the shop's sort control), following the ARIA listbox pattern:
 * - Trigger: Enter / Space / ↓ / ↑ opens it.
 * - Open: ↑ ↓ Home End move, a letter jumps to an option, Enter / Space choose, Esc / Tab close.
 * - Clicking outside closes it.
 */
export default function Select<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: readonly Option<T>[];
  onChange: (value: T) => void;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  // Which edge the menu lines up with: the right edge normally, the left when that would run off-screen
  // (on phones the control wraps to the left of the filter bar).
  const [alignLeft, setAlignLeft] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);

  const selectedIndex = Math.max(
    0,
    options.findIndex((o) => o.value === value),
  );

  const show = (index = selectedIndex) => {
    setActive(index);
    const rect = root.current?.getBoundingClientRect();
    setAlignLeft(rect ? rect.right - MENU_WIDTH < 8 : false);
    setOpen(true);
  };
  const close = (refocus = true) => {
    setOpen(false);
    if (refocus) button.current?.focus();
  };
  const choose = (index: number) => {
    onChange(options[index].value);
    close();
  };

  // Move focus into the list when it opens, so arrow keys work straight away.
  useEffect(() => {
    if (open) list.current?.focus();
  }, [open]);

  // Close on a click or tap outside.
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [open]);

  const onButtonKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      show();
    }
  };

  const onListKey = (e: React.KeyboardEvent) => {
    const last = options.length - 1;
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActive((i) => Math.min(i + 1, last));
        break;
      case "ArrowUp":
        e.preventDefault();
        setActive((i) => Math.max(i - 1, 0));
        break;
      case "Home":
        e.preventDefault();
        setActive(0);
        break;
      case "End":
        e.preventDefault();
        setActive(last);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        choose(active);
        break;
      case "Escape":
        e.preventDefault();
        close();
        break;
      case "Tab":
        close(false);
        break;
      default:
        if (e.key.length === 1) {
          const k = e.key.toLowerCase();
          const next = options.findIndex((o, i) => i > active && o.label.toLowerCase().startsWith(k));
          const wrap = options.findIndex((o) => o.label.toLowerCase().startsWith(k));
          if (next !== -1 || wrap !== -1) setActive(next !== -1 ? next : wrap);
        }
    }
  };

  return (
    <div ref={root} className="relative flex items-center gap-3">
      <span id={`${id}-label`} className="eyebrow">
        {label}
      </span>
      <button
        ref={button}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={`${id}-label ${id}-value`}
        onClick={() => (open ? close() : show())}
        onKeyDown={onButtonKey}
        className="group inline-flex min-h-11 items-center gap-2.5 text-[0.9rem]"
      >
        <span id={`${id}-value`} className="bg-[linear-gradient(var(--color-gold),var(--color-gold))] bg-[length:0_1px] bg-[position:0_100%] bg-no-repeat pb-0.5 transition-[background-size] duration-300 group-hover:bg-[length:100%_1px]">
          {options[selectedIndex].label}
        </span>
        <svg
          viewBox="0 0 12 8"
          aria-hidden="true"
          className={`w-[11px] transition-transform duration-300 ease-soft ${open ? "rotate-180" : ""}`}
        >
          <path d="m1 1.5 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </button>

      {open && (
        <ul
          ref={list}
          role="listbox"
          tabIndex={-1}
          aria-labelledby={`${id}-label`}
          aria-activedescendant={`${id}-opt-${active}`}
          onKeyDown={onListKey}
          style={{ minWidth: MENU_WIDTH }}
          className={`absolute top-full z-30 mt-1 ${alignLeft ? "left-0" : "right-0"} animate-[select-in_0.25s_var(--ease-soft)] border border-line bg-ivory py-2 shadow-[0_12px_32px_-16px_rgb(73_48_33/0.35)] outline-none`}
        >
          {options.map((o, i) => {
            const selected = i === selectedIndex;
            return (
              <li
                key={o.value}
                id={`${id}-opt-${i}`}
                role="option"
                aria-selected={selected}
                onPointerMove={() => setActive(i)}
                onClick={() => choose(i)}
                className={`flex cursor-pointer items-center justify-between gap-6 px-5 py-2.5 text-[0.9rem] transition-colors ${
                  i === active ? "bg-sand text-espresso" : "text-espresso-soft"
                } ${selected ? "text-espresso" : ""}`}
              >
                <span className={selected ? "font-display text-[1.1rem] leading-none italic" : ""}>{o.label}</span>
                {selected && (
                  // The pendant drop from the logo marks the current choice.
                  <Pendant variant="drop" className="w-2.5 shrink-0" />
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
