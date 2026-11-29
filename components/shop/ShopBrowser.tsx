"use client";

import { useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import PagedProductGrid from "@/components/product/PagedProductGrid";
import Pendant from "@/components/ui/Pendant";
import Select from "@/components/ui/Select";
import { usePathname, useRouter } from "@/i18n/navigation";
import { isRtl, type Locale } from "@/i18n/routing";
import type { Collection, Product } from "@/lib/catalog/types";
import { sortOptions, sortProducts, type SortValue } from "@/lib/catalog/utils";
import { site } from "@/lib/site";

const isSort = (v: string | null): v is SortValue => sortOptions.some((o) => o.value === v);

const FADE = 40; // px

/**
 * Fades whichever edge of a sideways-scrolling row has more content beyond it, so it's clear on phones
 * that the row scrolls. Works in both directions (scrollLeft is negative in right-to-left layouts).
 */
function useScrollFade(rtl: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: false, end: false });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const scrolled = Math.abs(el.scrollLeft);
      const room = el.scrollWidth - el.clientWidth;
      setEdges({ start: scrolled > 2, end: room - scrolled > 2 });
    };
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      el.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);
  const toward = rtl ? "left" : "right";
  const maskImage =
    edges.start || edges.end
      ? `linear-gradient(to ${toward}, transparent 0, #000 ${edges.start ? FADE : 0}px, #000 calc(100% - ${edges.end ? FADE : 0}px), transparent 100%)`
      : undefined;
  return { ref, style: maskImage ? { maskImage, WebkitMaskImage: maskImage } : undefined };
}

/** Catalogue with collection filters and sorting. State lives in the URL (?collection=…&sort=…) so views can be shared. */
export default function ShopBrowser({ products, collections }: { products: Product[]; collections: Collection[] }) {
  const t = useTranslations("shop");
  const locale = useLocale() as Locale;
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const { ref: filterRow, style: filterFade } = useScrollFade(isRtl(locale));

  const collectionParam = params.get("collection");
  const active = collections.some((c) => c.slug === collectionParam) ? collectionParam : null;
  const sortParam = params.get("sort");
  const sort: SortValue = isSort(sortParam) ? sortParam : "featured";

  const update = (key: string, value: string | null) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const visible = sortProducts(active ? products.filter((p) => p.collection === active) : products, sort, locale);
  const filters = [{ slug: null, name: t("all") }, ...collections];

  return (
    <div className="wrap">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5 border-b border-line pb-[18px]">
        {/* Extra bottom padding leaves room for the hanging pendant marker */}
        <div
          ref={filterRow}
          style={filterFade}
          className="-mx-(--gutter) -mb-3.5 flex gap-x-[26px] gap-y-1 overflow-x-auto px-(--gutter) pb-3.5 [scrollbar-width:none]"
          role="group"
          aria-label={t("filterLabel")}
        >
          {filters.map((f) => {
            const on = f.slug === active;
            return (
              <button
                key={f.slug ?? "all"}
                type="button"
                aria-pressed={on}
                className="relative min-h-11 font-display text-[1.3rem] whitespace-nowrap text-espresso-soft transition-colors hover:text-espresso aria-pressed:text-espresso aria-pressed:italic"
                onClick={() => update("collection", f.slug)}
              >
                {f.name}
                {on && (
                  <Pendant
                    variant="drop"
                    className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 animate-[marker-drop_0.5s_var(--ease-soft)]"
                  />
                )}
              </button>
            );
          })}
        </div>
        <Select
          label={t("sort")}
          value={sort}
          options={sortOptions.map((o) => ({ value: o.value, label: t(o.key) }))}
          onChange={(v) => update("sort", v === "featured" ? null : v)}
        />
      </div>

      <p className="mt-5 mb-8 text-[0.8rem] tracking-[0.06em] text-espresso-soft" aria-live="polite">
        {t("count", { count: visible.length })}
      </p>

      {visible.length > 0 ? (
        // Keyed by filter and sort, so changing either starts again from the first page.
        <PagedProductGrid key={`${active ?? "all"}-${sort}`} products={visible} showCollection={!active} />
      ) : (
        <div className="grid justify-items-center gap-3.5 pt-[72px] pb-6 text-center">
          <p className="font-display text-[2rem] leading-tight">
            {active ? t("emptyCollection") : t("emptyAll")}
          </p>
          <p className="mb-2.5 max-w-[44ch] text-espresso-soft">
            {active ? t("emptyCollectionBody") : t("emptyAllBody")}
          </p>
          {active ? (
            <button type="button" className="btn btn-outline" onClick={() => update("collection", null)}>
              {t("showAll")}
            </button>
          ) : (
            <a className="btn btn-outline" href={site.instagram.url} target="_blank" rel="noopener">
              {t("visitInstagram")}
            </a>
          )}
        </div>
      )}
    </div>
  );
}
