import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductGrid from "@/components/product/ProductGrid";
import PageHeader from "@/components/ui/PageHeader";
import { getCollection, getCollections, productsIn } from "@/lib/catalog";

// Known collections are built ahead of time; ones added in Sanity later render on first visit.
export const generateStaticParams = async () => (await getCollections()).map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = await getCollection(slug);
  if (!c) return {};
  return { title: c.name, description: c.description, alternates: { canonical: `/collections/${c.slug}` } };
}

export default async function CollectionPage({ params }: PageProps<"/collections/[slug]">) {
  const { slug } = await params;
  const collection = await getCollection(slug);
  if (!collection) notFound();
  const items = await productsIn(collection.slug);

  return (
    <div className="section pt-0">
      <PageHeader eyebrow="Collection" title={collection.name} intro={collection.description} />
      <div className="wrap">
        {items.length > 0 ? (
          <ProductGrid products={items} showCollection={false} />
        ) : (
          <div className="grid justify-items-center gap-5 py-10 text-center">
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
