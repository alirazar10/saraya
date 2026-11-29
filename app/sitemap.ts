import type { MetadataRoute } from "next";
import { getCatalog } from "@/lib/catalog";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { collections, products } = await getCatalog();
  const url = (path: string) => new URL(path, site.url).toString();
  return [
    ...["/", "/shop", "/collections", "/about", "/contact"].map((p) => ({ url: url(p) })),
    ...collections.map((c) => ({ url: url(`/collections/${c.slug}`) })),
    // Sample listings are placeholders and are kept out of search results.
    ...products.filter((p) => !p.sample).map((p) => ({ url: url(`/products/${p.slug}`) })),
  ];
}
