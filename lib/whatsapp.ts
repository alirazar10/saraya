import type { Product } from "./catalog";
import { formatPrice } from "./format";
import { site } from "./site";

export const whatsappUrl = (text?: string) =>
  `https://wa.me/${site.whatsapp.number}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export type OrderLine = { product: Product; quantity: number; option?: string };
export type OrderContact = { name?: string; city?: string; note?: string };

/** The order message a customer sends from the bag page. Payment is site.payment (cash on delivery); SARAYA confirms by reply. */
export function orderMessage(lines: OrderLine[], contact: OrderContact, siteUrl: string): string {
  const items = lines.map((l, i) => {
    const option = l.option && l.product.variant ? ` (${l.product.variant.name}: ${l.option})` : "";
    const price = l.product.price === null ? "price on request" : formatPrice(l.product.price * l.quantity);
    return `${i + 1}. ${l.product.name}${option} × ${l.quantity} — ${price}\n   ${siteUrl}/products/${l.product.slug}`;
  });

  const priced = lines.every((l) => l.product.price !== null);
  const total = lines.reduce((sum, l) => sum + (l.product.price ?? 0) * l.quantity, 0);

  return [
    "Hello SARAYA, I would like to place an order:",
    "",
    ...items,
    "",
    priced ? `Total: ${formatPrice(total)}` : `Total for priced items: ${formatPrice(total)} (some prices to confirm)`,
    contact.name ? `Name: ${contact.name}` : "",
    contact.city ? `Delivery city: ${contact.city}` : "",
    contact.note ? `Note: ${contact.note}` : "",
    `Payment: ${site.payment}`,
    "",
    "Please let me know about availability and delivery. Thank you!",
  ]
    .filter((line, i, all) => line !== "" || all[i - 1] !== "")
    .join("\n");
}

export function productEnquiry(product: Product, siteUrl: string, option?: string): string {
  const opt = option && product.variant ? ` (${product.variant.name}: ${option})` : "";
  return `Hello SARAYA, I'd like to ask about the ${product.name}${opt}.\n${siteUrl}/products/${product.slug}`;
}
