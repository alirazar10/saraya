"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/routing";
import type { Product } from "@/lib/catalog/types";
import { formatNumber } from "@/lib/format";
import ProductGrid from "./ProductGrid";

/** How many products show at first, and how many each "load more" adds. */
export const PAGE_SIZE = 12;

/**
 * A product grid that shows PAGE_SIZE pieces at first and loads more as the visitor scrolls near
 * the end (infinite scroll), with a "Show more" button as the keyboard/screen-reader route.
 * The whole list is already on the page, so loading more is instant. To start again from the top
 * when filters change, give it a `key` that changes with them.
 */
export default function PagedProductGrid({
  products,
  showCollection = true,
  columns = 3,
}: {
  products: Product[];
  showCollection?: boolean;
  columns?: 3 | 4;
}) {
  const t = useTranslations("shop");
  const locale = useLocale() as Locale;
  const [shown, setShown] = useState(PAGE_SIZE);
  const sentinel = useRef<HTMLDivElement>(null);
  const hasMore = shown < products.length;

  // Load the next page when the end of the grid is within ~600px below the viewport, or already above it
  // (an IntersectionObserver misses jumps straight past it, e.g. the End key or a fast flick on a phone).
  useEffect(() => {
    if (!hasMore) return;
    let frame = 0;
    const check = () => {
      frame = 0;
      const el = sentinel.current;
      if (el && el.getBoundingClientRect().top < window.innerHeight + 600) setShown((n) => n + PAGE_SIZE);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [hasMore, shown]);

  const visible = Math.min(shown, products.length);

  return (
    <>
      <ProductGrid products={products.slice(0, visible)} showCollection={showCollection} columns={columns} />
      {products.length > PAGE_SIZE && (
        <div ref={sentinel} className="mt-14 grid justify-items-center gap-4 text-center">
          <p className="text-[0.8rem] tracking-[0.06em] text-espresso-soft" aria-live="polite">
            {t("showing", { shown: formatNumber(visible, locale), total: formatNumber(products.length, locale) })}
          </p>
          {hasMore && (
            <button type="button" className="btn btn-outline" onClick={() => setShown((n) => n + PAGE_SIZE)}>
              {t("showMore")}
            </button>
          )}
        </div>
      )}
    </>
  );
}
