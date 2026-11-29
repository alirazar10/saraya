"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import ProductGrid from "@/components/product/ProductGrid";
import Pendant from "@/components/ui/Pendant";
import { collections, products, sortOptions, sortProducts, type SortValue } from "@/lib/catalog";
import styles from "./ShopBrowser.module.css";

const isSort = (v: string | null): v is SortValue => sortOptions.some((o) => o.value === v);

/** Catalogue with collection filters and sorting. State lives in the URL (?collection=…&sort=…) so views can be shared. */
export default function ShopBrowser() {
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
      <div className={styles.toolbar}>
        <div className={styles.filters} role="group" aria-label="Filter by collection">
          {filters.map((f) => {
            const on = f.slug === active;
            return (
              <button
                key={f.slug ?? "all"}
                type="button"
                aria-pressed={on}
                className={styles.filter}
                onClick={() => update("collection", f.slug)}
              >
                {f.name}
                {on && <Pendant variant="drop" className={styles.marker} />}
              </button>
            );
          })}
        </div>
        <div className={styles.sort}>
          <label htmlFor="sort" className="eyebrow">
            Sort
          </label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => update("sort", e.target.value === "featured" ? null : e.target.value)}
          >
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className={styles.count} aria-live="polite">
        {visible.length} {visible.length === 1 ? "piece" : "pieces"}
      </p>

      {visible.length > 0 ? (
        <ProductGrid products={visible} showCollection={!active} />
      ) : (
        <div className={styles.empty}>
          <p className="display">No pieces in this collection yet.</p>
          <p>Browse everything else, or message us about a piece made to order.</p>
          <button type="button" className="btn btn-outline" onClick={() => update("collection", null)}>
            Show all pieces
          </button>
        </div>
      )}
    </div>
  );
}
