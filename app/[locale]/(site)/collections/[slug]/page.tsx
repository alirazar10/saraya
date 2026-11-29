import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import PagedProductGrid from "@/components/product/PagedProductGrid";
import PageHeader from "@/components/ui/PageHeader";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { getCollection, getCollections, productsIn } from "@/lib/catalog";
import { localeAlternates } from "@/lib/i18n-meta";

// Known collections are built ahead of time (for each language); ones added in Sanity later render on first visit.
export const generateStaticParams = async () => (await getCollections()).map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: PageProps<"/[locale]/collections/[slug]">): Promise<Metadata> {
  const { slug, locale } = (await params) as { slug: string; locale: Locale };
  const c = await getCollection(slug, locale);
  if (!c) return {};
  return { title: c.name, description: c.description, alternates: localeAlternates(`/collections/${c.slug}`, locale) };
}

export default async function CollectionPage({ params }: PageProps<"/[locale]/collections/[slug]">) {
  const { slug, locale } = (await params) as { slug: string; locale: Locale };
  setRequestLocale(locale);
  const collection = await getCollection(slug, locale);
  if (!collection) notFound();
  const [items, t] = await Promise.all([productsIn(collection.slug, locale), getTranslations("collections")]);

  return (
    <div className="section pt-0">
      <PageHeader eyebrow={t("collectionEyebrow")} title={collection.name} intro={collection.description} />
      <div className="wrap">
        {items.length > 0 ? (
          <PagedProductGrid products={items} showCollection={false} />
        ) : (
          <div className="grid justify-items-center gap-5 py-10 text-center">
            <p className="lede">{t("emptyCollection")}</p>
            <Link href="/shop" className="btn btn-outline">
              {t("browseShop")}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
