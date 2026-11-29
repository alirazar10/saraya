import Image from "next/image";
import { useTranslations } from "next-intl";
import type { ProductImage } from "@/lib/catalog/types";
import Pendant from "./Pendant";

/**
 * A fixed-ratio photo frame. With an image it renders an optimised next/image;
 * without one it shows a clearly-marked placeholder (never an invented product picture).
 *
 * - Aspect ratio defaults to 4:5. Use `ratio` for a fixed override, or responsive `md:aspect-*`
 *   utilities in `className` (a breakpoint variant always wins over the default).
 * - Hover zoom and the second-photo fade respond to a parent with the `group` class (a card link).
 */
export default function Photo({
  image,
  hoverImage,
  ratio,
  sizes,
  priority = false,
  label,
  note,
  className = "",
}: {
  image?: ProductImage;
  /** Optional second photo that fades in on hover (product cards). */
  hoverImage?: ProductImage;
  /** CSS aspect-ratio, e.g. "1 / 1". */
  ratio?: string;
  sizes: string;
  priority?: boolean;
  label?: string;
  /** Small secondary line inside the placeholder, e.g. "Sample listing". */
  note?: string;
  className?: string;
}) {
  const t = useTranslations("site");
  const placeholder = label ?? t("photoToCome");
  const img = "object-cover transition-[transform,opacity] duration-[1200ms] ease-soft group-hover:scale-[1.025]";
  return (
    <div
      className={`relative aspect-[4/5] w-full overflow-hidden bg-sand ${className}`}
      style={ratio ? { aspectRatio: ratio } : undefined}
    >
      {image ? (
        <>
          <Image
            className={img}
            src={image.src}
            alt={image.alt}
            fill
            sizes={sizes}
            priority={priority}
            style={image.position ? { objectPosition: image.position } : undefined}
          />
          {hoverImage && (
            <Image
              className={`${img} opacity-0 group-hover:opacity-100`}
              src={hoverImage.src}
              alt=""
              fill
              sizes={sizes}
              style={hoverImage.position ? { objectPosition: hoverImage.position } : undefined}
            />
          )}
        </>
      ) : (
        // A single inset hairline, like a mount board waiting for its print.
        <div className="absolute inset-0 grid place-content-center justify-items-center gap-3.5 p-4 text-center shadow-[inset_0_0_0_10px_var(--color-sand),inset_0_0_0_11px_var(--color-line)]">
          <Pendant variant="drop" className="w-3.5" />
          <span className="font-display text-[1.05rem] text-espresso-soft italic">{placeholder}</span>
          {note && (
            <span className="text-[0.625rem] font-bold tracking-[0.22em] text-espresso-soft uppercase">{note}</span>
          )}
        </div>
      )}
    </div>
  );
}
