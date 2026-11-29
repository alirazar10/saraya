/**
 * The brand's signature: the necklace swash and marquise drop from the SARAYA logo.
 * Use it sparingly — the hero divider, page titles, and the active shop filter.
 *
 * - "swash": the full curve with the drop (dividers). `draw` animates the line on load.
 * - "drop": just the small drop on a short chain (markers).
 * Size it with a width utility in `className` (defaults: swash 180px, drop 9px).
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
      <svg
        className={`h-auto w-[9px] overflow-visible fill-none stroke-gold ${className}`}
        viewBox="0 0 12 22"
        aria-hidden="true"
      >
        <line x1="6" y1="0" x2="6" y2="7" strokeWidth="1" />
        <path d="M6 7 L11 14 L6 21 L1 14 Z" strokeWidth="1" />
        <path d="M1 14 H11 M6 7 L4 14 L6 21 L8 14 Z" strokeWidth="0.6" opacity="0.7" />
      </svg>
    );
  }
  return (
    <svg
      className={`h-auto w-[180px] overflow-visible ${draw ? "pendant-draw" : ""} ${className}`}
      viewBox="0 0 240 44"
      aria-hidden="true"
    >
      <path
        className="pendant-line fill-none stroke-gold"
        strokeWidth="1"
        strokeLinecap="round"
        d="M2 6 C 60 6, 96 28, 150 27 S 214 14, 238 2"
        pathLength={1}
      />
      <g className="pendant-hang stroke-gold" strokeWidth="0.9">
        <line x1="150" y1="27" x2="150" y2="31" />
        <path className="fill-ivory" d="M150 31 L155 37.5 L150 44 L145 37.5 Z" />
      </g>
    </svg>
  );
}
