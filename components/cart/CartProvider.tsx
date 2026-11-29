"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProduct, type Product } from "@/lib/catalog";

/**
 * The shopping bag. It lives in the visitor's browser (localStorage) only — there is no
 * checkout backend. The bag page turns it into a WhatsApp order message.
 * Stored lines hold only slug/option/quantity; product data is always read fresh from the catalogue.
 */

type StoredLine = { slug: string; option?: string; quantity: number };
export type CartLine = StoredLine & { key: string; product: Product };

type CartContextValue = {
  lines: CartLine[];
  count: number;
  /** false until the saved bag has been read from the browser — render a loading state until then. */
  ready: boolean;
  add: (slug: string, quantity: number, option?: string) => void;
  setQuantity: (key: string, quantity: number) => void;
  remove: (key: string) => void;
  clear: () => void;
};

const STORAGE_KEY = "saraya-bag-v1";
export const MAX_QUANTITY = 10;

const lineKey = (slug: string, option?: string) => `${slug}::${option ?? ""}`;
const clampQty = (n: number) => Math.max(1, Math.min(MAX_QUANTITY, Math.round(n) || 1));

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [stored, setStored] = useState<StoredLine[]>([]);
  const [ready, setReady] = useState(false);

  // Read the saved bag once on mount.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed)) {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrating from browser storage after mount
        setStored(
          parsed.filter(
            (l): l is StoredLine => typeof l?.slug === "string" && typeof l?.quantity === "number",
          ),
        );
      }
    } catch {
      // Storage blocked or corrupt — start with an empty bag.
    }
    setReady(true);
  }, []);

  // Save on every change (after the initial read, so we never overwrite with []).
  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
    } catch {
      // Storage unavailable — the bag still works for this visit.
    }
  }, [stored, ready]);

  const add = useCallback((slug: string, quantity: number, option?: string) => {
    setStored((prev) => {
      const key = lineKey(slug, option);
      const existing = prev.find((l) => lineKey(l.slug, l.option) === key);
      if (existing)
        return prev.map((l) => (l === existing ? { ...l, quantity: clampQty(l.quantity + quantity) } : l));
      return [...prev, { slug, option, quantity: clampQty(quantity) }];
    });
  }, []);

  const setQuantity = useCallback((key: string, quantity: number) => {
    setStored((prev) => prev.map((l) => (lineKey(l.slug, l.option) === key ? { ...l, quantity: clampQty(quantity) } : l)));
  }, []);

  const remove = useCallback((key: string) => {
    setStored((prev) => prev.filter((l) => lineKey(l.slug, l.option) !== key));
  }, []);

  const clear = useCallback(() => setStored([]), []);

  const value = useMemo<CartContextValue>(() => {
    // Drop lines whose product no longer exists in the catalogue.
    const lines = stored.flatMap((l) => {
      const product = getProduct(l.slug);
      return product ? [{ ...l, key: lineKey(l.slug, l.option), product }] : [];
    });
    return {
      lines,
      count: lines.reduce((n, l) => n + l.quantity, 0),
      ready,
      add,
      setQuantity,
      remove,
      clear,
    };
  }, [stored, ready, add, setQuantity, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
