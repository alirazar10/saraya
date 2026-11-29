"use server";

// Server Actions called from the browser. Keep these thin: validation and data access
// live in lib/, so the rules are the same wherever they are used.
import { getProducts, type Product } from "@/lib/catalog";
import { placeOrder as place, type OrderRequest, type OrderResult } from "@/lib/orders/place";

/** Current catalogue data for the pieces in a visitor's bag (prices and stock may have changed). */
export async function getBagProducts(slugs: string[]): Promise<Product[]> {
  if (!Array.isArray(slugs) || slugs.length === 0) return [];
  const wanted = new Set(slugs.slice(0, 50).map(String));
  return (await getProducts()).filter((p) => wanted.has(p.slug));
}

export async function placeOrder(req: OrderRequest): Promise<OrderResult> {
  return place(req);
}
