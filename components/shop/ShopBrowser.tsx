"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import ProductGrid from "@/components/product/ProductGrid";
import Pendant from "@/components/ui/Pendant";
import type { Collection, Product } from "@/lib/catalog/types";
import { sortOptions, sortProducts, type SortValue } from "@/lib/catalog/utils";
import { site } from "@/lib/site";

const isSort = (v: string | null): v is SortValue => sortOptions.some((o) => o.value === v);

/** Catalogue with collection filters and sorting. State lives in the URL (?collection=…&sort=…) so views can be shared. */
export default function ShopBrowser({ products, collections }: { products: Product[]; collections: Collection[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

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

  const visible = sortProducts(active ? products.filter((p) => p.collection === active) : products, sort);
  const filters = [{ slug: null, name: "All" }, ...collections];

  return (
    <div className="wrap">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5 border-b border-line pb-[18px]">
        {/* Extra bottom padding leaves room for the hanging pendant marker */}
        <div
          className="-mx-(--gutter) -mb-3.5 flex gap-x-[26px] gap-y-1 overflow-x-auto px-(--gutter) pb-3.5 [scrollbar-width:none]"
          role="group"
          aria-label="Filter by collection"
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
        <div className="flex items-center gap-3">
          <label htmlFor="sort" className="eyebrow">
            Sort
          </label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => update("sort", e.target.value === "featured" ? null : e.target.value)}
            className="select-chevron min-h-11 cursor-pointer appearance-none border-0 pr-[30px] text-[0.9rem]"
          >
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="mt-5 mb-8 text-[0.8rem] tracking-[0.06em] text-espresso-soft" aria-live="polite">
        {visible.length} {visible.length === 1 ? "piece" : "pieces"}
      </p>

      {visible.length > 0 ? (
        <ProductGrid products={visible} showCollection={!active} />
      ) : (
        <div className="grid justify-items-center gap-3.5 pt-[72px] pb-6 text-center">
          <p className="font-display text-[2rem] leading-tight">
            {active ? "No pieces in this collection yet." : "New pieces are on their way."}
          </p>
          <p className="mb-2.5 max-w-[44ch] text-espresso-soft">
            {active
              ? "Browse everything else, or message us about a piece made to order."
              : "In the meantime, see our work on Instagram or message us about a piece made to order."}
          </p>
          {active ? (
            <button type="button" className="btn btn-outline" onClick={() => update("collection", null)}>
              Show all pieces
            </button>
          ) : (
            <a className="btn btn-outline" href={site.instagram.url} target="_blank" rel="noopener">
              Visit Instagram
            </a>
          )}
        </div>
      )}
    </div>
  );
}
