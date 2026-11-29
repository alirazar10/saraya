import styles from "./Pendant.module.css";

/**
 * The brand's signature: the necklace swash and marquise drop from the SARAYA logo.
 * Use it sparingly — the hero divider, section openers, and the active shop filter.
 *
 * - "swash": the full curve with the drop (dividers). `draw` animates the line on load.
 * - "drop": just the small drop on a short chain (markers).
 */
export default function Pendant({
  variant = "swash",
  draw = false,
  className = "",
}: {
  variant?: "swash" | "drop";
  draw?: boolean;
  className?: string;
}) {
  if (variant === "drop") {
    return (
      <svg className={`${styles.drop} ${className}`} viewBox="0 0 12 22" aria-hidden="true">
        <line x1="6" y1="0" x2="6" y2="7" />
        <path d="M6 7 L11 14 L6 21 L1 14 Z" />
        <path className={styles.facet} d="M1 14 H11 M6 7 L4 14 L6 21 L8 14 Z" />
      </svg>
    );
  }
  return (
    <svg
      className={`${styles.swash} ${draw ? styles.draw : ""} ${className}`}
      viewBox="0 0 240 44"
      aria-hidden="true"
    >
      <path className={styles.line} d="M2 6 C 60 6, 96 28, 150 27 S 214 14, 238 2" pathLength={1} />
      <g className={styles.hang}>
        <line x1="150" y1="27" x2="150" y2="31" />
        <path d="M150 31 L155 37.5 L150 44 L145 37.5 Z" />
      </g>
    </svg>
  );
}
