import type { Metadata } from "next";
import Link from "next/link";
import Photo from "@/components/ui/Photo";
import PageHeader from "@/components/ui/PageHeader";
import { collectionImage, collections, productsIn } from "@/lib/catalog";
import styles from "./collections.module.css";

export const metadata: Metadata = {
  title: "Collections",
  description: "SARAYA collections: necklaces, earrings, rings and bracelets, each made by hand.",
  alternates: { canonical: "/collections" },
};

export default function CollectionsPage() {
  return (
    <div className="section" style={{ paddingTop: 0 }}>
      <PageHeader
        eyebrow="Collections"
        title={
          <>
            Explore the <em>collections</em>
          </>
        }
      />
      <ol role="list" className={`wrap ${styles.list}`}>
        {collections.map((c, i) => {
          const count = productsIn(c.slug).length;
          return (
            <li key={c.slug} className={`reveal ${styles.row}`}>
              <Link href={`/collections/${c.slug}`} className={styles.photoLink} tabIndex={-1} aria-hidden="true">
                <Photo image={collectionImage(c)} sizes="(max-width: 800px) 100vw, 50vw" priority={i === 0} />
              </Link>
              <div className={styles.text}>
                <p className="eyebrow">
                  {count} {count === 1 ? "piece" : "pieces"}
                </p>
                <h2 className="h2">
                  <Link href={`/collections/${c.slug}`}>{c.name}</Link>
                </h2>
                <p className="lede">{c.description}</p>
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
