import Image from "next/image";
import type { ProductImage } from "@/lib/catalog";
import Pendant from "./Pendant";
import styles from "./Photo.module.css";

/**
 * A fixed-ratio photo frame. With an image it renders an optimised next/image;
 * without one it shows a clearly-marked placeholder (never an invented product picture).
 */
export default function Photo({
  image,
  hoverImage,
  ratio,
  sizes,
  priority = false,
  label = "Photograph to come",
  note,
  className = "",
}: {
  image?: ProductImage;
  /** Optional second photo that fades in on hover (product cards). */
  hoverImage?: ProductImage;
  /** CSS aspect-ratio, e.g. "1 / 1". Defaults to 4 / 5; omit and set aspect-ratio via className for responsive ratios. */
  ratio?: string;
  sizes: string;
  priority?: boolean;
  label?: string;
  /** Small secondary line inside the placeholder, e.g. "Sample listing". */
  note?: string;
  className?: string;
}) {
  return (
    <div className={`${styles.frame} ${className}`} style={ratio ? { aspectRatio: ratio } : undefined}>
      {image ? (
        <>
          <Image className={styles.img} src={image.src} alt={image.alt} fill sizes={sizes} priority={priority} />
          {hoverImage && (
            <Image className={`${styles.img} ${styles.hover}`} src={hoverImage.src} alt="" fill sizes={sizes} />
          )}
        </>
      ) : (
        <div className={styles.placeholder}>
          <Pendant variant="drop" className={styles.mark} />
          <span className={styles.label}>{label}</span>
          {note && <span className={styles.note}>{note}</span>}
        </div>
      )}
    </div>
  );
}
