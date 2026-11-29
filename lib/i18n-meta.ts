import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";

/**
 * Canonical URL and language alternates for a page, e.g. path "/shop" in Dari:
 * canonical /fa/shop, alternates en → /en/shop, fa → /fa/shop, x-default → /en/shop.
 * Search engines use these to show each visitor the right language.
 */
export function localeAlternates(path: string, locale: Locale): Metadata["alternates"] {
  const suffix = path === "/" ? "" : path;
  const languages: Record<string, string> = Object.fromEntries(routing.locales.map((l) => [l, `/${l}${suffix}`]));
  languages["x-default"] = `/${routing.defaultLocale}${suffix}`;
  return { canonical: `/${locale}${suffix}`, languages };
}
