import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductGallery from "@/components/product/ProductGallery";
import ProductGrid from "@/components/product/ProductGrid";
import PurchasePanel from "@/components/product/PurchasePanel";
import { getCollection, getProduct, products, relatedProducts } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { site } from "@/lib/site";
import styles from "./product.module.css";

export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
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
  const product = getProduct(slug);
  if (!product) notFound();
  const collection = getCollection(product.collection);
  const related = relatedProducts(product);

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
        url: new URL(`/products/${product.slug}`, site.url).toString(),
      },
    }),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <div className={`wrap ${styles.layout}`}>
        <nav aria-label="Breadcrumb" className={styles.crumbs}>
          <ol role="list">
            <li>
              <Link href="/shop">Shop</Link>
            </li>
            {collection && (
              <li>
                <Link href={`/collections/${collection.slug}`}>{collection.name}</Link>
              </li>
            )}
            <li aria-current="page">{product.name}</li>
          </ol>
        </nav>

        <ProductGallery product={product} />

        <div className={styles.info}>
          <div className={styles.sticky}>
            {collection && <p className="eyebrow">{collection.name}</p>}
            <h1 className={styles.title}>{product.name}</h1>
            <p className={styles.price}>{formatPrice(product.price)}</p>

            {product.sample && (
              <p className={styles.sample}>
                Sample listing — this is placeholder content and will be replaced with a real piece.
              </p>
            )}

            <div className={`prose ${styles.description}`}>
              <p>{product.description}</p>
            </div>

            <PurchasePanel product={product} siteUrl={site.url} />

            <div className={styles.accordion}>
              <details open>
                <summary>Materials</summary>
                <p>
                  {product.materials ??
                    "Ask us about the materials used in this piece — we're happy to tell you more before you order."}
                </p>
              </details>
              {product.details && product.details.length > 0 && (
                <details>
                  <summary>Details</summary>
                  <ul>
                    {product.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </details>
              )}
              <details>
                <summary>Ordering &amp; delivery</summary>
                <p>
                  Orders are confirmed by message on WhatsApp or Instagram. Collect in Kabul, or ask us about delivery
                  to your area. Payment is {site.payment.toLowerCase()} — nothing is paid online.
                </p>
              </details>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className={`section ${styles.related}`} aria-labelledby="related-title">
          <div className="wrap">
            <h2 id="related-title" className="h2">
              You may <em>also like</em>
            </h2>
            <ProductGrid products={related} columns={4} />
          </div>
        </section>
      )}
    </>
  );
}
