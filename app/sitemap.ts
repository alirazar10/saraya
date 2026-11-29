import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getCatalog } from "@/lib/catalog";
import { site } from "@/lib/site";

/** Every page in every language, each listing its other-language versions so search engines pair them. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { collections, products } = await getCatalog();
  const paths = [
    "",
    "/shop",
    "/collections",
    "/about",
    "/contact",
    ...collections.map((c) => `/collections/${c.slug}`),
    // Sample listings are placeholders and are kept out of search results.
    ...products.filter((p) => !p.sample).map((p) => `/products/${p.slug}`),
  ];
  const url = (locale: string, path: string) => new URL(`/${locale}${path}`, site.url).toString();
  return paths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: url(locale, path),
      alternates: { languages: Object.fromEntries(routing.locales.map((l) => [l, url(l, path)])) },
    })),
  );
}
