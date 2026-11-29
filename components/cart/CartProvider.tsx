"use client";

import { useLocale } from "next-intl";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getBagProducts } from "@/app/actions";
import type { Locale } from "@/i18n/routing";
import type { Product } from "@/lib/catalog/types";
import { maxQuantity } from "@/lib/catalog/utils";

/**
 * The shopping bag, saved in the visitor's browser (localStorage). Only slug/option/quantity are
 * stored; product data (price, stock, photos) is fetched from the server when the bag loads, so
 * it always reflects the current catalogue. Lines whose product no longer exists are dropped.
 */

type StoredLine = { slug: string; option?: string; quantity: number };
export type CartLine = StoredLine & { key: string; product: Product };

type CartContextValue = {
  lines: CartLine[];
  /** Total number of pieces — available as soon as storage is read (before products load). */
  count: number;
  /** false until the saved bag and its products have loaded — show a loading state until then. */
  ready: boolean;
  add: (product: Product, quantity: number, option?: string) => void;
  setQuantity: (key: string, quantity: number) => void;
  remove: (key: string) => void;
  clear: () => void;
};

const STORAGE_KEY = "saraya-bag-v1";

const lineKey = (slug: string, option?: string) => `${slug}::${option ?? ""}`;
const clampQty = (n: number, max: number) => Math.max(1, Math.min(max, Math.round(n) || 1));

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const locale = useLocale() as Locale;
  const [stored, setStored] = useState<StoredLine[]>([]);
  const [products, setProducts] = useState<Record<string, Product>>({});
  const [loaded, setLoaded] = useState(false);
  const [ready, setReady] = useState(false);

  // 1. Read the saved bag, 2. fetch current data for its products.
  useEffect(() => {
    let saved: StoredLine[] = [];
    try {
      const parsed: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]");
      if (Array.isArray(parsed)) {
        saved = parsed.filter(
          (l): l is StoredLine => typeof l?.slug === "string" && typeof l?.quantity === "number",
        );
      }
    } catch {
      // Storage blocked or corrupt — start with an empty bag.
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrating from browser storage after mount
    setStored(saved);
    setLoaded(true);

    if (saved.length === 0) {
      setReady(true);
      return;
    }
    getBagProducts([...new Set(saved.map((l) => l.slug))], locale)
      .then((list) => {
        setProducts(Object.fromEntries(list.map((p) => [p.slug, p])));
        // Drop pieces that were removed from the catalogue.
        setStored((prev) => prev.filter((l) => list.some((p) => p.slug === l.slug)));
      })
      .catch((err) => console.error("Could not load bag products", err))
      .finally(() => setReady(true));
    // Runs once per mount; SiteChrome remounts the provider when the language changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Save on every change (only after the initial read, so we never overwrite with []).
  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
    } catch {
      // Storage unavailable — the bag still works for this visit.
    }
  }, [stored, loaded]);

  const add = useCallback((product: Product, quantity: number, option?: string) => {
    setProducts((prev) => ({ ...prev, [product.slug]: product }));
    setStored((prev) => {
      const key = lineKey(product.slug, option);
      const max = maxQuantity(product);
      const existing = prev.find((l) => lineKey(l.slug, l.option) === key);
      if (existing) {
        return prev.map((l) => (l === existing ? { ...l, quantity: clampQty(l.quantity + quantity, max) } : l));
      }
      return [...prev, { slug: product.slug, option, quantity: clampQty(quantity, max) }];
    });
  }, []);

  const setQuantity = useCallback(
    (key: string, quantity: number) => {
      setStored((prev) =>
        prev.map((l) => {
          if (lineKey(l.slug, l.option) !== key) return l;
          const product = products[l.slug];
          return { ...l, quantity: clampQty(quantity, product ? maxQuantity(product) : 1) };
        }),
      );
    },
    [products],
  );

  const remove = useCallback((key: string) => {
    setStored((prev) => prev.filter((l) => lineKey(l.slug, l.option) !== key));
  }, []);

  const clear = useCallback(() => setStored([]), []);

  const value = useMemo<CartContextValue>(() => {
    const lines = stored.flatMap((l) => {
      const product = products[l.slug];
      return product ? [{ ...l, key: lineKey(l.slug, l.option), product }] : [];
    });
    return {
      lines,
      count: stored.reduce((n, l) => n + l.quantity, 0),
      ready,
      add,
      setQuantity,
      remove,
      clear,
    };
  }, [stored, products, ready, add, setQuantity, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
