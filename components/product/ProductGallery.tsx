"use client";

import Image from "next/image";
import { useState } from "react";
import Photo from "@/components/ui/Photo";
import type { Product } from "@/lib/catalog";
import styles from "./ProductGallery.module.css";

export default function ProductGallery({ product }: { product: Product }) {
  const [index, setIndex] = useState(0);
  const images = product.images;
  const current = images[index];

  return (
    <div className={styles.gallery}>
      <Photo
        image={current}
        sizes="(max-width: 900px) 100vw, 58vw"
        priority
        note={product.sample ? "Sample listing" : undefined}
        className={styles.main}
      />
      {images.length > 1 && (
        <ul role="list" className={styles.thumbs} aria-label="Product photographs">
          {images.map((img, i) => (
            <li key={img.src}>
              <button
                type="button"
                className={styles.thumb}
                aria-label={`Show photograph ${i + 1} of ${images.length}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
              >
                <Image src={img.src} alt="" fill sizes="96px" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
