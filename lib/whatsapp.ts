import type { Product } from "./catalog/types";
import { formatPrice } from "./format";
import { site } from "./site";

export const whatsappUrl = (text?: string) =>
  `https://wa.me/${site.whatsapp.number}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export type OrderLine = {
  name: string;
  slug: string;
  quantity: number;
  /** Price per piece; null = price on request. */
  unitPrice: number | null;
  option?: { name: string; value: string };
  madeToOrder: boolean;
};
export type OrderContact = { name?: string; address?: string; note?: string };

/** The message a customer sends from the bag. Payment is cash on delivery; SARAYA confirms by reply. */
export function orderMessage(lines: OrderLine[], contact: OrderContact, siteUrl: string, reference?: string | null) {
  const items = lines.map((l, i) => {
    const option = l.option ? ` (${l.option.name}: ${l.option.value})` : "";
    const price = l.unitPrice === null ? "price on request" : formatPrice(l.unitPrice * l.quantity);
    const made = l.madeToOrder ? " · made to order" : "";
    return `${i + 1}. ${l.name}${option} × ${l.quantity} — ${price}${made}\n   ${siteUrl}/products/${l.slug}`;
  });

  const priced = lines.every((l) => l.unitPrice !== null);
  const total = lines.reduce((sum, l) => sum + (l.unitPrice ?? 0) * l.quantity, 0);

  return [
    reference ? `Hello SARAYA, I would like to place order ${reference}:` : "Hello SARAYA, I would like to place an order:",
    "",
    ...items,
    "",
    priced ? `Total: ${formatPrice(total)}` : `Total for priced items: ${formatPrice(total)} (some prices to confirm)`,
    contact.name ? `Name: ${contact.name}` : "",
    contact.address ? `Delivery address: ${contact.address}` : "",
    contact.note ? `Note: ${contact.note}` : "",
    `Payment: ${site.payment}`,
    "",
    "Please let me know about availability and delivery. Thank you!",
  ]
    .filter((line, i, all) => line !== "" || all[i - 1] !== "")
    .join("\n");
}

export function productEnquiry(product: Pick<Product, "name" | "slug" | "variant">, siteUrl: string, option?: string) {
  const opt = option && product.variant ? ` (${product.variant.name}: ${option})` : "";
  return `Hello SARAYA, I'd like to ask about the ${product.name}${opt}.\n${siteUrl}/products/${product.slug}`;
}
