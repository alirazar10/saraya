"use server";

// Server Actions called from the browser. Keep these thin: validation and data access
// live in lib/, so the rules are the same wherever they are used.
import { routing, type Locale } from "@/i18n/routing";
import { getProducts, type Product } from "@/lib/catalog";
import { placeOrder as place, type OrderRequest, type OrderResult } from "@/lib/orders/place";

/** Current catalogue data for the pieces in a visitor's bag (prices and stock may have changed). */
export async function getBagProducts(slugs: string[], locale: Locale): Promise<Product[]> {
  if (!Array.isArray(slugs) || slugs.length === 0) return [];
  const wanted = new Set(slugs.slice(0, 50).map(String));
  const lang = routing.locales.includes(locale) ? locale : routing.defaultLocale;
  return (await getProducts(lang)).filter((p) => wanted.has(p.slug));
}

export async function placeOrder(req: OrderRequest): Promise<OrderResult> {
  return place(req);
}
