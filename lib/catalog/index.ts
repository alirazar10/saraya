import "server-only";
import { cache } from "react";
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
export const getCatalog = cache(async (): Promise<Catalog> => {
  if (!sanityConfigured) return sampleCatalog;
  return fetchSanityCatalog();
});

export const getCollections = async () => (await getCatalog()).collections;
export const getProducts = async () => (await getCatalog()).products;

export const getCollection = async (slug: string) => (await getCollections()).find((c) => c.slug === slug);
export const getProduct = async (slug: string) => (await getProducts()).find((p) => p.slug === slug);
export const productsIn = async (collection: string) =>
  (await getProducts()).filter((p) => p.collection === collection);
export const featuredProducts = async () => (await getProducts()).filter((p) => p.featured);

/** Other pieces from the same collection first, then from the rest of the catalogue. */
export async function relatedProducts(product: Product, count = 4) {
  const all = await getProducts();
  const same = all.filter((p) => p.collection === product.collection && p.slug !== product.slug);
  const others = all.filter((p) => p.collection !== product.collection);
  return [...same, ...others].slice(0, count);
}

/** The image that represents a collection: its own, or the first photographed product in it. */
export async function collectionImage(c: Collection) {
  if (c.image) return c.image;
  return (await productsIn(c.slug)).find((p) => p.images[0])?.images[0];
}

/** Homepage content: Sanity "Site settings" where set, defaults from lib/site.ts otherwise. */
export const getSiteContent = cache(async (): Promise<SiteContent> => {
  const defaults: SiteContent = {
    announcement: site.announcement,
    heroImage: site.heroImage,
    instagramImages: [...site.instagramImages],
  };
  if (!sanityConfigured) return defaults;
  try {
    return { ...defaults, ...(await fetchSanitySiteContent()) };
  } catch (err) {
    // Homepage decoration only — fall back rather than fail the page.
    console.error("Could not load site settings from Sanity", err);
    return defaults;
  }
});
