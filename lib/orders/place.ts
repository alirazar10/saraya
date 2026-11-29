import "server-only";
import { getProducts } from "@/lib/catalog";
import { isInStock, maxQuantity } from "@/lib/catalog/utils";
import { site } from "@/lib/site";
import { ordersConfigured, serviceClient } from "@/lib/supabase/admin";
import { orderMessage, whatsappUrl, type OrderContact, type OrderLine } from "@/lib/whatsapp";
import { orderReference } from "./status";

export type OrderRequest = {
  lines: { slug: string; option?: string; quantity: number }[];
  contact: OrderContact;
};

export type OrderResult =
  | { ok: true; reference: string | null; message: string; whatsappUrl: string }
  | { ok: false; error: string };

const MAX_LINES = 30;
const clip = (s: unknown, max: number) => (typeof s === "string" ? s.trim().slice(0, max) : "");

/**
 * Validates the bag against the live catalogue (prices, options and stock come from the server,
 * never from the browser), records the order in Supabase when configured, and returns the
 * WhatsApp message to send. Recording is best-effort: if the database is unavailable the
 * customer can still send their order, just without an order number.
 */
export async function placeOrder(req: OrderRequest): Promise<OrderResult> {
  if (!Array.isArray(req?.lines) || req.lines.length === 0) return { ok: false, error: "Your bag is empty." };
  if (req.lines.length > MAX_LINES) return { ok: false, error: "That's a lot of pieces — please message us directly." };

  const catalogue = new Map((await getProducts()).map((p) => [p.slug, p]));
  const lines: OrderLine[] = [];

  for (const l of req.lines) {
    const product = catalogue.get(String(l?.slug));
    if (!product) return { ok: false, error: "A piece in your bag is no longer available. Please remove it and try again." };

    const quantity = Math.floor(Number(l.quantity));
    if (!(quantity >= 1 && quantity <= maxQuantity(product))) {
      return { ok: false, error: `Please check the quantity for ${product.name}.` };
    }

    let option: OrderLine["option"];
    if (product.variant) {
      if (!l.option || !product.variant.options.includes(l.option)) {
        return { ok: false, error: `Please choose a ${product.variant.name.toLowerCase()} for ${product.name}.` };
      }
      option = { name: product.variant.name, value: l.option };
    }

    lines.push({
      name: product.name,
      slug: product.slug,
      quantity,
      unitPrice: product.price,
      option,
      madeToOrder: !isInStock(product),
    });
  }

  const contact: OrderContact = {
    name: clip(req.contact?.name, 120),
    address: clip(req.contact?.address, 300),
    note: clip(req.contact?.note, 1000),
  };

  let reference: string | null = null;
  if (ordersConfigured) {
    try {
      const { data, error } = await serviceClient()
        .from("orders")
        .insert({
          customer_name: contact.name || null,
          address: contact.address || null,
          note: contact.note || null,
          items: lines.map((l) => ({
            slug: l.slug,
            name: l.name,
            option: l.option ? `${l.option.name}: ${l.option.value}` : null,
            quantity: l.quantity,
            unit_price: l.unitPrice,
            availability: l.madeToOrder ? "made_to_order" : "in_stock",
          })),
          total: lines.reduce((sum, l) => sum + (l.unitPrice ?? 0) * l.quantity, 0),
          has_unpriced_items: lines.some((l) => l.unitPrice === null),
          currency: site.currency,
          payment_method: "cash_on_delivery",
        })
        .select("number")
        .single();
      if (error) throw error;
      reference = orderReference(data.number);
    } catch (err) {
      console.error("Could not record order", err);
    }
  }

  const message = orderMessage(lines, contact, site.url, reference);
  return { ok: true, reference, message, whatsappUrl: whatsappUrl(message) };
}
