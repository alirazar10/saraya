"use client";

import styles from "./QuantityStepper.module.css";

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
  return (
    <div className={`${styles.stepper} ${size === "small" ? styles.small : ""}`} role="group" aria-label={label}>
      <button type="button" aria-label="Decrease quantity" disabled={value <= 1} onClick={() => onChange(value - 1)}>
        −
      </button>
      <output aria-live="polite">{value}</output>
      <button type="button" aria-label="Increase quantity" disabled={value >= max} onClick={() => onChange(value + 1)}>
        +
      </button>
    </div>
  );
}
