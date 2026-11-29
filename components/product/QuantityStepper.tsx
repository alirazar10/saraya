"use client";

import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { formatNumber } from "@/lib/format";

export default function QuantityStepper({
  value,
  onChange,
  max,
  label,
  size = "large",
}: {
  value: number;
  onChange: (n: number) => void;
  max: number;
  /** Accessible name, e.g. "Quantity" or "Quantity of Signet Ring". */
  label: string;
  size?: "large" | "small";
}) {
  const t = useTranslations("product");
  const locale = useLocale() as Locale;
  const button =
    "h-full text-[1.1rem] transition-colors enabled:hover:bg-sand disabled:cursor-default disabled:opacity-30";
  return (
    <div
      role="group"
      aria-label={label}
      className={`inline-grid items-center border border-line-strong ${
        size === "small" ? "h-11 grid-cols-[40px_30px_40px]" : "h-[52px] grid-cols-[44px_36px_44px]"
      }`}
    >
      <button type="button" className={button} aria-label={t("decrease")} disabled={value <= 1} onClick={() => onChange(value - 1)}>
        −
      </button>
      <output aria-live="polite" className="text-center text-[0.95rem] tabular-nums">
        {formatNumber(value, locale)}
      </output>
      <button type="button" className={button} aria-label={t("increase")} disabled={value >= max} onClick={() => onChange(value + 1)}>
        +
      </button>
    </div>
  );
}
