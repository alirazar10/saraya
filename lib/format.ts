import { localeTags, type Locale } from "@/i18n/routing";
import en from "@/messages/en.json";
import fa from "@/messages/fa.json";
import { site } from "./site";

const messages = { en, fa } as const;
const formatters = new Map<string, Intl.NumberFormat>();

/** A price in the page's language, e.g. "AFN 1,250" or "؋ ۱٬۲۵۰". null = "Price on request". */
export function formatPrice(amount: number | null, locale: Locale = "en"): string {
  if (amount === null) return messages[locale].site.priceOnRequest;
  let f = formatters.get(locale);
  if (!f) {
    f = new Intl.NumberFormat(localeTags[locale].intl, {
      style: "currency",
      currency: site.currency,
      // English shows the code ("AFN 1,250"); Dari shows the afghani sign with Persian digits.
      currencyDisplay: locale === "fa" ? "symbol" : "code",
      maximumFractionDigits: 0,
    });
    formatters.set(locale, f);
  }
  return f.format(amount);
}

/** A plain number in the page's language (Persian digits in Dari). */
export const formatNumber = (n: number, locale: Locale = "en") => new Intl.NumberFormat(localeTags[locale].intl).format(n);
