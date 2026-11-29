import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductGallery from "@/components/product/ProductGallery";
import ProductGrid from "@/components/product/ProductGrid";
import PurchasePanel from "@/components/product/PurchasePanel";
import { getProduct, getProducts, relatedProducts } from "@/lib/catalog";
import { availabilityLabel, isInStock } from "@/lib/catalog/utils";
import { formatPrice } from "@/lib/format";
import { site } from "@/lib/site";

// Known products are built ahead of time; ones added in Sanity later render on first visit.
export const generateStaticParams = async () => (await getProducts()).map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) return {};
  return {
    title: p.name,
    description: `${p.name} — handmade by SARAYA. ${formatPrice(p.price)}.`,
    alternates: { canonical: `/products/${p.slug}` },
    // Products without photographs fall back to the site-wide sharing image.
    openGraph: p.images[0] ? { images: [{ url: p.images[0].src, alt: p.images[0].alt }] } : undefined,
    robots: p.sample ? { index: false } : undefined,
  };
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();
  const related = await relatedProducts(product);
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
        price: product.price,
        priceCurrency: site.currency,
        availability: inStock ? "https://schema.org/InStock" : "https://schema.org/PreOrder",
        url: new URL(`/products/${product.slug}`, site.url).toString(),
      },
    }),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <div className={"wrap grid gap-6 pt-5 min-[900px]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] min-[900px]:items-start min-[900px]:gap-x-[clamp(40px,6vw,96px)] min-[900px]:gap-y-4"}>
        <nav aria-label="Breadcrumb" className="min-[900px]:col-span-full">
          <ol role="list" className="flex flex-wrap gap-x-2.5 gap-y-1 text-xs tracking-[0.08em] text-espresso-soft [&_a]:inline-block [&_a]:py-2.5 [&_a:hover]:text-espresso [&_a:hover]:underline [&_a:hover]:underline-offset-4 [&>li+li]:before:mr-2.5 [&>li+li]:before:opacity-50 [&>li+li]:before:content-['/']">
            <li>
              <Link href="/shop">Shop</Link>
            </li>
            <li>
              <Link href={`/collections/${product.collection}`}>{product.collectionName}</Link>
            </li>
            <li aria-current="page" className="py-2.5">{product.name}</li>
          </ol>
        </nav>

        <ProductGallery product={product} />

        <div className="pb-6">
          <div className="min-[900px]:sticky min-[900px]:top-[calc(var(--header-h)+32px)]">
            <p className="eyebrow">{product.collectionName}</p>
            <h1 className="mt-3 text-[clamp(2.4rem,4.4vw,3.6rem)] font-light">{product.name}</h1>
            <p className="mt-3.5 text-[1.05rem] tracking-[0.04em]">{formatPrice(product.price)}</p>
            <p className="mt-3.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.9rem]">
              <span className={`size-[7px] shrink-0 rounded-full ${inStock ? "bg-success" : "border border-gold"}`} aria-hidden="true" />
              <span>
                {availabilityLabel(product)}
                {inStock && (product.stock ?? 0) <= 3 && ` — only ${product.stock} left`}
              </span>
              {!inStock && (
                <span className="basis-full text-[0.85rem] text-espresso-soft">
                  {product.leadTime ?? "Made by hand for you after you order. We'll tell you when it will be ready."}
                </span>
              )}
            </p>

            {product.sample && (
              <p className="mt-5 border-l-2 border-gold bg-sand px-3.5 py-3 text-[0.85rem] text-espresso-soft">
                Sample listing — this is placeholder content and will be replaced with a real piece.
              </p>
            )}

            <div className={"copy mt-6 mb-8 border-t border-line pt-6"}>
              <p>{product.description}</p>
            </div>

            <PurchasePanel product={product} siteUrl={site.url} />

            <div className="accordion mt-9 border-t border-line [&_details]:border-b [&_details]:border-line">
              <details open>
                <summary className="flex min-h-14 cursor-pointer items-center justify-between text-[0.6875rem] font-bold tracking-[0.22em] uppercase">Materials</summary>
                <p className="max-w-[56ch] pb-[22px] text-[0.95rem] text-espresso-soft">
                  {product.materials ??
                    "Ask us about the materials used in this piece — we're happy to tell you more before you order."}
                </p>
              </details>
              {product.details && product.details.length > 0 && (
                <details>
                  <summary className="flex min-h-14 cursor-pointer items-center justify-between text-[0.6875rem] font-bold tracking-[0.22em] uppercase">Details</summary>
                  <ul className="max-w-[56ch] pb-[22px] text-[0.95rem] text-espresso-soft list-disc pl-[1.1em]">
                    {product.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </details>
              )}
              <details>
                <summary className="flex min-h-14 cursor-pointer items-center justify-between text-[0.6875rem] font-bold tracking-[0.22em] uppercase">Ordering &amp; delivery</summary>
                <p className="max-w-[56ch] pb-[22px] text-[0.95rem] text-espresso-soft">
                  Orders are confirmed by message on WhatsApp or Instagram. Collect in Kabul, or ask us about delivery
                  to your area. Payment is {site.payment.toLowerCase()} — nothing is paid online.
                </p>
              </details>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className={"section mt-(--section) border-t border-line"} aria-labelledby="related-title">
          <div className="wrap">
            <h2 id="related-title" className="h2 mb-[clamp(32px,5vw,56px)]">
              You may <em>also like</em>
            </h2>
            <ProductGrid products={related} columns={4} />
          </div>
        </section>
      )}
    </>
  );
}
