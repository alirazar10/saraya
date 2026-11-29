"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";
import Photo from "@/components/ui/Photo";
import type { Product } from "@/lib/catalog/types";

export default function ProductGallery({ product }: { product: Product }) {
  const t = useTranslations();
  const [index, setIndex] = useState(0);
  const images = product.images;
  const current = images[index];

  return (
    <div className="grid gap-3">
      {/* Full-bleed on phones, framed on larger screens */}
      <Photo
        image={current}
        sizes="(max-width: 900px) 100vw, 58vw"
        priority
        note={product.sample ? t("site.sampleListing") : undefined}
        className="-mx-(--gutter) w-auto! sm:mx-0 sm:w-full!"
      />
      {images.length > 1 && (
        <ul role="list" className="flex gap-2.5 overflow-x-auto p-1" aria-label={t("product.photos")}>
          {images.map((img, i) => (
            <li key={img.src}>
              <button
                type="button"
                className="relative block aspect-[4/5] w-[76px] overflow-hidden bg-sand opacity-60 transition-opacity hover:opacity-100 aria-[current=true]:opacity-100 aria-[current=true]:outline aria-[current=true]:outline-1 aria-[current=true]:outline-offset-2 aria-[current=true]:outline-espresso"
                aria-label={t("product.showPhoto", { index: i + 1, total: images.length })}
                aria-current={i === index}
                onClick={() => setIndex(i)}
              >
                <Image
                  src={img.src}
                  alt=""
                  fill
                  sizes="96px"
                  className="object-cover"
                  style={img.position ? { objectPosition: img.position } : undefined}
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
