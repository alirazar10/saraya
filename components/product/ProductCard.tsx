import Link from "next/link";
import Photo from "@/components/ui/Photo";
import { getCollection, type Product } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import styles from "./ProductCard.module.css";

export default function ProductCard({
  product,
  showCollection = true,
  priority = false,
}: {
  product: Product;
  showCollection?: boolean;
  priority?: boolean;
}) {
  const collection = getCollection(product.collection);
  return (
    <article className={styles.card}>
      <Link href={`/products/${product.slug}`} className={styles.link}>
        <Photo
          image={product.images[0]}
          hoverImage={product.images[1]}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 300px"
          priority={priority}
          note={product.sample ? "Sample listing" : undefined}
        />
        <div className={styles.meta}>
          {showCollection && collection && <p className="eyebrow">{collection.name}</p>}
          <h3 className={styles.name}>{product.name}</h3>
          <p className={styles.price}>{formatPrice(product.price)}</p>
        </div>
      </Link>
    </article>
  );
}
