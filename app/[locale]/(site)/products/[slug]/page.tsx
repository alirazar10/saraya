import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import ProductGallery from "@/components/product/ProductGallery";
import ProductGrid from "@/components/product/ProductGrid";
import PurchasePanel from "@/components/product/PurchasePanel";
import { Link } from "@/i18n/navigation";
import { localeTags, type Locale } from "@/i18n/routing";
import { getProduct, getProducts, relatedProducts } from "@/lib/catalog";
import { availabilityLabel, isInStock } from "@/lib/catalog/utils";
import { formatPrice } from "@/lib/format";
import { localeAlternates } from "@/lib/i18n-meta";
import { site } from "@/lib/site";
import { businessId, JsonLd } from "@/lib/structured-data";

// Known products are built ahead of time (for each language); ones added in Sanity later render on first visit.
export const generateStaticParams = async () => (await getProducts()).map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: PageProps<"/[locale]/products/[slug]">): Promise<Metadata> {
  const { slug, locale } = (await params) as { slug: string; locale: Locale };
  const p = await getProduct(slug, locale);
  if (!p) return {};
  const t = await getTranslations({ locale, namespace: "product" });
  return {
    title: p.name,
    description: t("metaDescription", { name: p.name, price: formatPrice(p.price, locale) }),
    alternates: localeAlternates(`/products/${p.slug}`, locale),
    // Replaces the layout's openGraph as a whole, so siteName and locale are repeated here.
    // The sharing picture itself comes from opengraph-image.tsx next to this page.
    openGraph: {
      type: "website",
      siteName: "SARAYA",
      locale: localeTags[locale].og,
      title: p.name,
      description: t("metaDescription", { name: p.name, price: formatPrice(p.price, locale) }),
      url: `/${locale}/products/${p.slug}`,
    },
    robots: p.sample ? { index: false } : undefined,
  };
}

const summary =
  "flex min-h-14 cursor-pointer items-center justify-between text-[0.6875rem] font-bold tracking-[0.22em] uppercase";
const panelText = "max-w-[56ch] pb-[22px] text-[0.95rem] text-espresso-soft";

export default async function ProductPage({ params }: PageProps<"/[locale]/products/[slug]">) {
  const { slug, locale } = (await params) as { slug: string; locale: Locale };
  setRequestLocale(locale);
  const product = await getProduct(slug, locale);
  if (!product) notFound();
  const [related, t] = await Promise.all([relatedProducts(product, locale), getTranslations("product")]);
  const inStock = isInStock(product);

  // Structured data for search engines. Prices are only included when set.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    brand: { "@type": "Brand", name: "SARAYA" },
    image: product.images.map((i) => new URL(i.src, site.url).toString()),
    ...(product.price !== null && {
      offers: {
        "@type": "Offer",
        // The business described on the homepage (lib/structured-data.tsx).
        seller: { "@id": businessId },
        price: product.price,
        priceCurrency: site.currency,
        availability: inStock ? "https://schema.org/InStock" : "https://schema.org/PreOrder",
        url: new URL(`/${locale}/products/${product.slug}`, site.url).toString(),
      },
    }),
  };

  return (
    <>
      <JsonLd data={jsonLd} />

      <div className="wrap grid gap-6 pt-5 min-[900px]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] min-[900px]:items-start min-[900px]:gap-x-[clamp(40px,6vw,96px)] min-[900px]:gap-y-4">
        <nav aria-label={t("breadcrumb")} className="min-[900px]:col-span-full">
          <ol
            role="list"
            className="flex flex-wrap gap-x-2.5 gap-y-1 text-xs tracking-[0.08em] text-espresso-soft [&_a]:inline-block [&_a]:py-2.5 [&_a:hover]:text-espresso [&_a:hover]:underline [&_a:hover]:underline-offset-4 [&>li+li]:before:me-2.5 [&>li+li]:before:opacity-50 [&>li+li]:before:content-['/']"
          >
            <li>
              <Link href="/shop">{t("shop")}</Link>
            </li>
            <li>
              <Link href={`/collections/${product.collection}`}>{product.collectionName}</Link>
            </li>
            <li aria-current="page" className="py-2.5">
              {product.name}
            </li>
          </ol>
        </nav>

        <ProductGallery product={product} />

        <div className="pb-6">
          <div className="min-[900px]:sticky min-[900px]:top-[calc(var(--header-h)+32px)]">
            <p className="eyebrow">{product.collectionName}</p>
            <h1 className="mt-3 text-[clamp(2.4rem,4.4vw,3.6rem)] font-light">{product.name}</h1>
            <p className="mt-3.5 text-[1.05rem] tracking-[0.04em]">{formatPrice(product.price, locale)}</p>
            <p className="mt-3.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.9rem]">
              <span className={`size-[7px] shrink-0 rounded-full ${inStock ? "bg-success" : "border border-gold"}`} aria-hidden="true" />
              <span>
                {availabilityLabel(product, locale)}
                {inStock && (product.stock ?? 0) <= 3 && ` ${t("onlyLeft", { count: product.stock ?? 0 })}`}
              </span>
              {!inStock && (
                <span dir="auto" className="basis-full text-[0.85rem] text-espresso-soft">
                  {product.leadTime ?? t("leadTimeDefault")}
                </span>
              )}
            </p>

            {product.sample && (
              <p className="mt-5 border-s-2 border-gold bg-sand px-3.5 py-3 text-[0.85rem] text-espresso-soft">{t("sampleNotice")}</p>
            )}

            {/* dir="auto": text from Sanity may fall back to English on the Dari site, and must keep its own direction. */}
            <div className="copy mt-6 mb-8 border-t border-line pt-6">
              <p dir="auto">{product.description}</p>
            </div>

            <PurchasePanel product={product} siteUrl={site.url} />

            <div className="accordion mt-9 border-t border-line [&_details]:border-b [&_details]:border-line">
              <details open>
                <summary className={summary}>{t("materials")}</summary>
                <p dir="auto" className={panelText}>
                  {product.materials ?? t("materialsAsk")}
                </p>
              </details>
              {product.details && product.details.length > 0 && (
                <details>
                  <summary className={summary}>{t("details")}</summary>
                  <ul className={`${panelText} list-disc ps-[1.1em]`}>
                    {product.details.map((d) => (
                      <li key={d} dir="auto">
                        {d}
                      </li>
                    ))}
                  </ul>
                </details>
              )}
              <details>
                <summary className={summary}>{t("delivery")}</summary>
                <p className={panelText}>{t("deliveryBody")}</p>
              </details>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section mt-(--section) border-t border-line" aria-labelledby="related-title">
          <div className="wrap">
            <h2 id="related-title" className="h2 mb-[clamp(32px,5vw,56px)]">
              {t.rich("related", { em: (c) => <em>{c}</em> })}
            </h2>
            <ProductGrid products={related} columns={4} />
          </div>
        </section>
      )}
    </>
  );
}
