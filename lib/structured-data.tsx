import { getTranslations } from "next-intl/server";
import { localeTags, type Locale } from "@/i18n/routing";
import { site } from "@/lib/site";

/** Stable IDs so product pages can point at the same business ("brand") Google already knows. */
export const businessId = `${site.url}/#business`;
const websiteId = `${site.url}/#website`;

/**
 * Business details for Google (schema.org JSON-LD), rendered on the homepage in each language.
 * Helps searches for "SARAYA" show the right name, logo, Instagram and contact number.
 * Only facts the owner has given: no street address, opening hours or ratings — don't add any
 * until the owner supplies them.
 */
export async function businessJsonLd(locale: Locale) {
  const [meta, s] = await Promise.all([
    getTranslations({ locale, namespace: "meta" }),
    getTranslations({ locale, namespace: "site" }),
  ]);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: `${site.url}/${locale}`,
        name: "SARAYA",
        alternateName: ["سارایا", "Saraya Jewelry"],
        inLanguage: localeTags[locale].html,
        publisher: { "@id": businessId },
      },
      {
        "@type": "JewelryStore",
        "@id": businessId,
        name: "SARAYA",
        alternateName: "سارایا",
        url: `${site.url}/${locale}`,
        logo: `${site.url}/images/logo-square.png`,
        image: `${site.url}/opengraph-image.jpg`,
        description: meta("description"),
        telephone: site.whatsapp.display.replace(/\s/g, ""),
        address: { "@type": "PostalAddress", addressLocality: locale === "fa" ? "کابل" : "Kabul", addressCountry: "AF" },
        currenciesAccepted: site.currency,
        paymentAccepted: s("payment"),
        sameAs: [site.instagram.url],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: site.whatsapp.display.replace(/\s/g, ""),
          url: `https://wa.me/${site.whatsapp.number}`,
          availableLanguage: ["en", "fa"],
        },
      },
    ],
  };
}

/** A JSON-LD <script>; "<" is escaped so catalogue text can't close the tag. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\u003c") }} />
  );
}
