import type { Metadata } from "next";
import Link from "next/link";
import Photo from "@/components/ui/Photo";
import PageHeader from "@/components/ui/PageHeader";
import { collectionImage, getCatalog } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Collections",
  description: "SARAYA collections: necklaces, earrings, rings and bracelets, each made by hand.",
  alternates: { canonical: "/collections" },
};

export default async function CollectionsPage() {
  const { collections, products } = await getCatalog();
  const images = await Promise.all(collections.map(collectionImage));
  return (
    <div className="section pt-0">
      <PageHeader
        eyebrow="Collections"
        title={
          <>
            Explore the <em>collections</em>
          </>
        }
      />
      {collections.length === 0 && (
        <div className="wrap grid justify-items-center gap-5 text-center">
          <p className="lede">Our collections are being prepared. Message us about a piece made to order in the meantime.</p>
          <Link href="/contact" className="btn btn-outline">
            Get in touch
          </Link>
        </div>
      )}
      <ol role="list" className={"wrap grid gap-[clamp(64px,9vw,128px)]"}>
        {collections.map((c, i) => {
          const count = products.filter((p) => p.collection === c.slug).length;
          return (
            <li key={c.slug} className={"reveal grid items-center gap-7 min-[800px]:grid-cols-2 min-[800px]:gap-[clamp(48px,7vw,112px)] min-[800px]:[&:nth-child(even)>a]:order-2 min-[800px]:[&:nth-child(odd)>a]:justify-self-end"}>
              <Link href={`/collections/${c.slug}`} className="block w-full min-[800px]:max-w-[520px]" tabIndex={-1} aria-hidden="true">
                <Photo image={images[i]} sizes="(max-width: 800px) 100vw, 50vw" priority={i === 0} />
              </Link>
              <div className="grid justify-items-start gap-4">
                <p className="eyebrow">
                  {count} {count === 1 ? "piece" : "pieces"}
                </p>
                <h2 className="h2">
                  <Link href={`/collections/${c.slug}`} className="hover:italic">{c.name}</Link>
                </h2>
                <p className="lede mb-2.5">{c.description}</p>
                <Link href={`/collections/${c.slug}`} className="link">
                  View {c.name.toLowerCase()}
                </Link>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
