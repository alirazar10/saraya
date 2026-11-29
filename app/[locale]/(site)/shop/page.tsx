import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Suspense } from "react";
import ProductGrid from "@/components/product/ProductGrid";
import ShopBrowser from "@/components/shop/ShopBrowser";
import PageHeader from "@/components/ui/PageHeader";
import type { Locale } from "@/i18n/routing";
import { getCatalog } from "@/lib/catalog";
import { localeAlternates } from "@/lib/i18n-meta";

export async function generateMetadata({ params }: PageProps<"/[locale]/shop">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "shop" });
  return { title: t("metaTitle"), description: t("metaDescription"), alternates: localeAlternates("/shop", locale) };
}

export default async function ShopPage({ params }: PageProps<"/[locale]/shop">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const [{ collections, products }, t] = await Promise.all([getCatalog(locale), getTranslations("shop")]);
  return (
    <div className="section pt-0">
      <PageHeader eyebrow={t("eyebrow")} title={t.rich("title", { em: (c) => <em>{c}</em> })} intro={t("intro")} />
      {/* ShopBrowser reads the URL's search params, so it renders on the client; the fallback is the full catalogue. */}
      <Suspense
        fallback={
          <div className="wrap">
            <ProductGrid products={products} />
          </div>
        }
      >
        <ShopBrowser products={products} collections={collections} />
      </Suspense>
    </div>
  );
}
