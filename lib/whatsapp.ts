import { createTranslator } from "next-intl";
import type { Locale } from "@/i18n/routing";
import en from "@/messages/en.json";
import fa from "@/messages/fa.json";
import type { Product } from "./catalog/types";
import { optionLabel } from "./catalog/utils";
import { formatPrice } from "./format";
import { site } from "./site";

const messages = { en, fa } as const;
const translator = (locale: Locale) => createTranslator({ locale, messages: messages[locale] });

export const whatsappUrl = (text?: string) =>
  `https://wa.me/${site.whatsapp.number}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export type OrderLine = {
  name: string;
  slug: string;
  quantity: number;
  /** Price per piece; null = price on request. */
  unitPrice: number | null;
  /** Option name and the label to show, in the customer's language. */
  option?: { name: string; value: string };
  madeToOrder: boolean;
};
export type OrderContact = { name?: string; address?: string; note?: string };

/**
 * The message a customer sends from the bag, written in the language they were browsing in.
 * Payment is cash on delivery; SARAYA confirms by reply.
 */
export function orderMessage(
  lines: OrderLine[],
  contact: OrderContact,
  siteUrl: string,
  reference: string | null | undefined,
  locale: Locale = "en",
) {
  const t = translator(locale);
  const items = lines.map((l, i) => {
    const option = l.option ? ` (${l.option.name}: ${l.option.value})` : "";
    const price = l.unitPrice === null ? t("order.priceOnRequest") : formatPrice(l.unitPrice * l.quantity, locale);
    const made = l.madeToOrder ? ` · ${t("order.madeToOrder")}` : "";
    return `${i + 1}. ${l.name}${option} × ${l.quantity} — ${price}${made}\n   ${siteUrl}/${locale}/products/${l.slug}`;
  });

  const priced = lines.every((l) => l.unitPrice !== null);
  const total = formatPrice(
    lines.reduce((sum, l) => sum + (l.unitPrice ?? 0) * l.quantity, 0),
    locale,
  );

  return [
    reference ? t("order.greetingWithRef", { reference }) : t("order.greeting"),
    "",
    ...items,
    "",
    priced ? t("order.total", { total }) : t("order.totalPriced", { total }),
    contact.name ? t("order.name", { name: contact.name }) : "",
    contact.address ? t("order.address", { address: contact.address }) : "",
    contact.note ? t("order.note", { note: contact.note }) : "",
    t("order.payment", { payment: t("site.payment") }),
    "",
    t("order.closing"),
  ]
    .filter((line, i, all) => line !== "" || all[i - 1] !== "")
    .join("\n");
}

/** "Ask about this piece" message, in the page's language. */
export function productEnquiry(
  product: Pick<Product, "name" | "slug" | "variant">,
  siteUrl: string,
  option: string | undefined,
  locale: Locale = "en",
) {
  const opt = option && product.variant ? ` (${product.variant.name}: ${optionLabel(product.variant, option)})` : "";
  const text = translator(locale)("order.enquiry", { name: product.name, option: opt });
  return `${text}\n${siteUrl}/${locale}/products/${product.slug}`;
}

/** Contact-form message, in the page's language. */
export function contactMessage(name: string, message: string, locale: Locale = "en") {
  const t = translator(locale);
  return `${t("order.contactGreeting")}${name ? ` ${t("order.contactName", { name })}` : ""}\n\n${message}`;
}
