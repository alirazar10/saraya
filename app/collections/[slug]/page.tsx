import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductGrid from "@/components/product/ProductGrid";
import PageHeader from "@/components/ui/PageHeader";
import { collections, getCollection, productsIn } from "@/lib/catalog";

export const dynamicParams = false;
export const generateStaticParams = () => collections.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = getCollection(slug);
  if (!c) return {};
  return { title: c.name, description: c.description, alternates: { canonical: `/collections/${c.slug}` } };
}

export default async function CollectionPage({ params }: PageProps<"/collections/[slug]">) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();
  const items = productsIn(collection.slug);

  return (
    <div className="section" style={{ paddingTop: 0 }}>
      <PageHeader eyebrow="Collection" title={collection.name} intro={collection.description} />
      <div className="wrap">
        {items.length > 0 ? (
          <ProductGrid products={items} showCollection={false} />
        ) : (
          <div style={{ display: "grid", justifyItems: "center", gap: 20, textAlign: "center", padding: "40px 0" }}>
            <p className="lede">There are no pieces in this collection right now.</p>
            <Link href="/shop" className="btn btn-outline">
              Browse the shop
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
