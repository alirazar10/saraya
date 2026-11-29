import { defineRouting } from "next-intl/routing";

/**
 * The site's languages. Every page lives under a language prefix: /en/shop, /fa/shop.
 * Visiting a path without one (old links like /shop) redirects to the visitor's language,
 * from their saved choice or browser settings, falling back to English.
 */
export const routing = defineRouting({
  locales: ["en", "fa"],
  defaultLocale: "en",
  localePrefix: "always",
});

export type Locale = (typeof routing.locales)[number];

/** Right-to-left languages. */
export const isRtl = (locale: string) => locale === "fa";

/** BCP 47 tags for <html lang>, Intl formatting and Open Graph. */
export const localeTags: Record<Locale, { html: string; intl: string; og: string; label: string }> = {
  en: { html: "en-GB", intl: "en-GB", og: "en_GB", label: "English" },
  fa: { html: "fa-AF", intl: "fa-AF", og: "fa_AF", label: "دری" },
};
