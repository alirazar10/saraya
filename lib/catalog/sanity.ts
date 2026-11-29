import "server-only";
import { createClient } from "@sanity/client";
import { defineQuery } from "groq";
import type { Locale } from "@/i18n/routing";
import type { Catalog, ProductImage, SiteContent } from "./types";

// Products, collections and homepage content come from Sanity when these are set.
// Without them the site uses the sample catalogue (see lib/catalog/index.ts).
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export const sanityConfigured = Boolean(projectId);

/** Every Sanity fetch is tagged with this; the /api/revalidate webhook expires it on publish. */
export const SANITY_TAG = "sanity";
/** Fallback refresh if the webhook is not set up: changes appear within this many seconds. */
const REVALIDATE_SECONDS = 300;

const client = sanityConfigured
  ? createClient({ projectId, dataset, apiVersion: "2025-02-19", useCdn: true, perspective: "published" })
  : null;

const fetchOptions = { next: { revalidate: REVALIDATE_SECONDS, tags: [SANITY_TAG] } };

// Queries are static strings wrapped in defineQuery so Sanity TypeGen can type their results
// (`cd studio && npm run typegen` writes lib/catalog/sanity.types.ts). Keep them free of
// string interpolation, or TypeGen can't read them.
// Images: the projection returns the file URL plus the editor's crop and hotspot; toImage turns them into
// a CDN URL (crop applied, capped at 2400px so large phone photos stay cheap) and a CSS object-position.

export const CATALOG_QUERY = defineQuery(`{
  "collections": *[_type == "collection" && defined(slug.current)] | order(coalesce(order, 999) asc, name asc) {
    "slug": slug.current,
    name,
    summary,
    description,
    nameFa,
    summaryFa,
    descriptionFa,
    "image": image{ "url": asset->url, "dims": asset->metadata.dimensions{ width, height }, crop, hotspot, alt, altFa }
  },
  "products": *[_type == "product" && defined(slug.current) && defined(collection->slug.current)] | order(_createdAt desc) {
    "slug": slug.current,
    name,
    "collection": collection->slug.current,
    "collectionName": collection->name,
    "collectionNameFa": collection->nameFa,
    price,
    description,
    "images": images[defined(asset)]{ "url": asset->url, "dims": asset->metadata.dimensions{ width, height }, crop, hotspot, alt, altFa },
    availability,
    stock,
    leadTime,
    variant,
    materials,
    details,
    featured,
    nameFa,
    descriptionFa,
    leadTimeFa,
    variantFa,
    materialsFa,
    detailsFa
  }
}`);

export const SITE_SETTINGS_QUERY = defineQuery(`*[_type == "siteSettings"][0]{
  announcement,
  announcementFa,
  "heroImage": heroImage{ "url": asset->url, "dims": asset->metadata.dimensions{ width, height }, crop, hotspot, alt, altFa },
  "instagramImages": instagramImages[defined(asset)]{ "url": asset->url, "dims": asset->metadata.dimensions{ width, height }, crop, hotspot, alt, altFa }
}`);

type SanityImage = {
  url: string | null;
  dims: { width: number | null; height: number | null } | null;
  crop: { top?: number; bottom?: number; left?: number; right?: number } | null;
  hotspot: { x?: number; y?: number } | null;
  alt: string | null;
  altFa?: string | null;
} | null;

const pct = (n: number) => `${Math.round(Math.min(Math.max(n, 0), 1) * 1000) / 10}%`;

/**
 * Turns a projected Sanity image into the site's image shape, or undefined if it has no file.
 * Applies the editor's crop (as a `rect`) and turns the hotspot into an object-position, so
 * cropped frames on the site keep the part of the photo the editor marked.
 */
function toImage(img: SanityImage | undefined, locale: Locale = "en"): ProductImage | undefined {
  if (!img?.url) return undefined;
  const params = new URLSearchParams({ w: "2400", fit: "max", q: "85" });
  const { width: W, height: H } = img.dims ?? {};
  const { top = 0, bottom = 0, left = 0, right = 0 } = img.crop ?? {};
  const cropped = W && H && (top || bottom || left || right);
  if (cropped) {
    const rect = [left * W, top * H, (1 - left - right) * W, (1 - top - bottom) * H].map(Math.round);
    params.set("rect", rect.join(","));
  }
  let position: string | undefined;
  if (img.hotspot?.x != null && img.hotspot?.y != null) {
    // The hotspot is relative to the whole photo; re-base it onto the cropped area.
    const x = (img.hotspot.x - left) / (1 - left - right || 1);
    const y = (img.hotspot.y - top) / (1 - top - bottom || 1);
    position = `${pct(x)} ${pct(y)}`;
  }
  const size =
    W && H ? { width: Math.round(W * (1 - left - right)), height: Math.round(H * (1 - top - bottom)) } : {};
  const alt = (locale === "fa" && img.altFa) || img.alt || "";
  return { src: `${img.url}?${params}`, alt, ...(position && { position }), ...size };
}
const toImages = (list: SanityImage[] | null | undefined, locale: Locale = "en") =>
  (list ?? []).flatMap((i) => {
    const img = toImage(i, locale);
    return img ? [img] : [];
  });

/** The Dari text when the editor filled it in, otherwise the English. */
const pick = <T,>(locale: Locale, en: T, fa: T | null | undefined): T =>
  locale === "fa" && fa != null && (typeof fa !== "string" || fa.trim() !== "") && !(Array.isArray(fa) && fa.length === 0)
    ? fa
    : en;

/**
 * The catalogue in one language. Both languages come from the same cached query; Dari falls back to
 * English field by field. Slugs, prices, stock and photos are shared, and option *values* stay English
 * (they identify the choice in orders); only their labels are translated.
 */
export async function fetchSanityCatalog(locale: Locale = "en"): Promise<Catalog> {
  if (!client) throw new Error("Sanity is not configured");
  const raw = await client.fetch(CATALOG_QUERY, {}, fetchOptions);

  // Normalise Sanity's nulls into the same shapes as the sample catalogue.
  return {
    collections: raw.collections.flatMap((c) =>
      c.slug && c.name
        ? [
            {
              slug: c.slug,
              name: pick(locale, c.name, c.nameFa),
              summary: pick(locale, c.summary ?? "", c.summaryFa),
              description: pick(locale, c.description ?? "", c.descriptionFa),
              image: toImage(c.image, locale),
            },
          ]
        : [],
    ),
    products: raw.products.flatMap((p) => {
      if (!p.slug || !p.name || !p.collection) return [];
      const options = p.variant?.options?.filter(Boolean) ?? [];
      const faOptions = p.variantFa?.options ?? [];
      const variant =
        p.variant?.name && options.length
          ? {
              name: pick(locale, p.variant.name, p.variantFa?.name),
              options,
              labels: options.map((o, i) => pick(locale, o, faOptions[i])),
            }
          : undefined;
      const details = pick(locale, p.details ?? [], p.detailsFa?.filter(Boolean));
      return [
        {
          slug: p.slug,
          name: pick(locale, p.name, p.nameFa),
          collection: p.collection,
          collectionName: pick(locale, p.collectionName ?? "", p.collectionNameFa),
          price: p.price ?? null,
          description: pick(locale, p.description ?? "", p.descriptionFa),
          images: toImages(p.images, locale),
          availability: p.availability === "in_stock" ? "in_stock" : "made_to_order",
          stock: p.stock ?? undefined,
          leadTime: pick(locale, p.leadTime ?? "", p.leadTimeFa) || undefined,
          variant,
          materials: pick(locale, p.materials ?? "", p.materialsFa) || undefined,
          details: details.length ? details : undefined,
          featured: p.featured ?? false,
        },
      ];
    }),
  };
}

export async function fetchSanitySiteContent(locale: Locale = "en"): Promise<Partial<SiteContent>> {
  if (!client) throw new Error("Sanity is not configured");
  const s = await client.fetch(SITE_SETTINGS_QUERY, {}, fetchOptions);
  if (!s) return {};
  const heroImage = toImage(s.heroImage, locale);
  const instagramImages = toImages(s.instagramImages, locale);
  // An empty announcement in Sanity hides the bar on purpose, so only `null` (never set) falls back.
  // On the Dari site, the Dari line is used when set; otherwise an English-only bar is hidden only if
  // English is hidden too, and the built-in Dari default is used.
  const announcement =
    s.announcement === "" ? "" : locale === "fa" ? s.announcementFa || null : (s.announcement ?? null);
  return {
    ...(announcement !== null && { announcement }),
    ...(heroImage && { heroImage }),
    ...(instagramImages.length > 0 && { instagramImages }),
  };
}
