// Pure helpers that are safe to use in client components.
import type { Locale } from "@/i18n/routing";
import en from "@/messages/en.json";
import fa from "@/messages/fa.json";
import type { Product } from "./types";

const messages = { en, fa } as const;

/** Largest quantity a customer can order in one line. */
export const MAX_QUANTITY = 10;

/** True when the piece can be sent from stock right now. */
export const isInStock = (p: Pick<Product, "availability" | "stock">) =>
  p.availability === "in_stock" && (p.stock ?? 0) > 0;

export const availabilityLabel = (p: Pick<Product, "availability" | "stock">, locale: Locale = "en") =>
  isInStock(p) ? messages[locale].site.inStock : messages[locale].site.madeToOrder;

/** The label to show for a chosen option value (translated when the editor entered one). */
export const optionLabel = (variant: Product["variant"], value: string) => {
  const i = variant?.options.indexOf(value) ?? -1;
  return (i >= 0 && variant?.labels?.[i]) || value;
};

/** In-stock pieces are capped at the stock count; made-to-order pieces at MAX_QUANTITY. */
export const maxQuantity = (p: Pick<Product, "availability" | "stock">) =>
  isInStock(p) ? Math.min(p.stock ?? 0, MAX_QUANTITY) : MAX_QUANTITY;

/** Sort choices; `key` is the label's message key in the "shop" namespace. */
export const sortOptions = [
  { value: "featured", key: "sortFeatured" },
  { value: "price-asc", key: "sortPriceAsc" },
  { value: "price-desc", key: "sortPriceDesc" },
  { value: "name", key: "sortName" },
] as const;
export type SortValue = (typeof sortOptions)[number]["value"];

export function sortProducts(list: Product[], sort: SortValue, locale: Locale = "en"): Product[] {
  const byPrice = (dir: 1 | -1) => (a: Product, b: Product) => {
    // Unpriced pieces ("price on request") always sort last.
    if (a.price === null) return b.price === null ? 0 : 1;
    if (b.price === null) return -1;
    return (a.price - b.price) * dir;
  };
  switch (sort) {
    case "price-asc":
      return [...list].sort(byPrice(1));
    case "price-desc":
      return [...list].sort(byPrice(-1));
    case "name":
      return [...list].sort((a, b) => a.name.localeCompare(b.name, locale));
    default:
      return [...list].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  }
}
