import "server-only";
import { getTranslations } from "next-intl/server";
import { cache } from "react";
import { routing, type Locale } from "@/i18n/routing";
import { site } from "@/lib/site";
import { sampleCatalog } from "./sample";
import { fetchSanityCatalog, fetchSanitySiteContent, sanityConfigured } from "./sanity";
import type { Catalog, Collection, Product, SiteContent } from "./types";

export type { Availability, Catalog, Collection, Product, ProductImage, SiteContent } from "./types";

/**
 * The whole catalogue, fetched once per request (React cache) and cached between requests
 * by Next (tagged "sanity"; see lib/catalog/sanity.ts). The catalogue of a boutique is small,
 * so every lookup below works on the full list rather than issuing its own query.
 *
 * If Sanity is not configured the sample catalogue is used. If Sanity is configured but
 * unreachable, the error propagates so a broken connection is never silently masked by samples.
 */
export const getCatalog = cache(async (locale: Locale = routing.defaultLocale): Promise<Catalog> => {
  // The sample catalogue is English only.
  if (!sanityConfigured) return sampleCatalog;
  return fetchSanityCatalog(locale);
});

// Every getter takes the page's language; the text fields come back in that language
// (falling back to English where no Dari translation was entered).
export const getCollections = async (locale?: Locale) => (await getCatalog(locale)).collections;
export const getProducts = async (locale?: Locale) => (await getCatalog(locale)).products;

export const getCollection = async (slug: string, locale?: Locale) =>
  (await getCollections(locale)).find((c) => c.slug === slug);
export const getProduct = async (slug: string, locale?: Locale) =>
  (await getProducts(locale)).find((p) => p.slug === slug);
export const productsIn = async (collection: string, locale?: Locale) =>
  (await getProducts(locale)).filter((p) => p.collection === collection);
export const featuredProducts = async (locale?: Locale) => (await getProducts(locale)).filter((p) => p.featured);

/** Other pieces from the same collection first, then from the rest of the catalogue. */
export async function relatedProducts(product: Product, locale?: Locale, count = 4) {
  const all = await getProducts(locale);
  const same = all.filter((p) => p.collection === product.collection && p.slug !== product.slug);
  const others = all.filter((p) => p.collection !== product.collection);
  return [...same, ...others].slice(0, count);
}

/** The image that represents a collection: its own, or the first photographed product in it. */
export async function collectionImage(c: Collection, locale?: Locale) {
  if (c.image) return c.image;
  return (await productsIn(c.slug, locale)).find((p) => p.images[0])?.images[0];
}

/** Homepage content: Sanity "Site settings" where set, defaults from lib/site.ts otherwise. */
export const getSiteContent = cache(async (locale: Locale = routing.defaultLocale): Promise<SiteContent> => {
  const t = await getTranslations({ locale, namespace: "site" });
  const defaults: SiteContent = {
    announcement: t("announcement"),
    heroImage: site.heroImage,
    instagramImages: [...site.instagramImages],
  };
  if (!sanityConfigured) return defaults;
  try {
    return { ...defaults, ...(await fetchSanitySiteContent(locale)) };
  } catch (err) {
    // Homepage decoration only — fall back rather than fail the page.
    console.error("Could not load site settings from Sanity", err);
    return defaults;
  }
});
