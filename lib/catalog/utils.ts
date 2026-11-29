// Pure helpers that are safe to use in client components.
import type { Product } from "./types";

/** Largest quantity a customer can order in one line. */
export const MAX_QUANTITY = 10;

/** True when the piece can be sent from stock right now. */
export const isInStock = (p: Pick<Product, "availability" | "stock">) =>
  p.availability === "in_stock" && (p.stock ?? 0) > 0;

export const availabilityLabel = (p: Pick<Product, "availability" | "stock">) =>
  isInStock(p) ? "In stock" : "Made to order";

/** In-stock pieces are capped at the stock count; made-to-order pieces at MAX_QUANTITY. */
export const maxQuantity = (p: Pick<Product, "availability" | "stock">) =>
  isInStock(p) ? Math.min(p.stock ?? 0, MAX_QUANTITY) : MAX_QUANTITY;

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "name", label: "Name" },
] as const;
export type SortValue = (typeof sortOptions)[number]["value"];

export function sortProducts(list: Product[], sort: SortValue): Product[] {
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
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    default:
      return [...list].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  }
}
