import type { Product } from "@/lib/catalog";
import ProductCard from "./ProductCard";
import styles from "./ProductGrid.module.css";

export default function ProductGrid({
  products,
  showCollection = true,
  columns = 3,
}: {
  products: Product[];
  showCollection?: boolean;
  columns?: 3 | 4;
}) {
  return (
    <ul role="list" className={`${styles.grid} ${columns === 4 ? styles.four : ""}`}>
      {products.map((p, i) => (
        <li key={p.slug} className="reveal" style={{ transitionDelay: `${(i % columns) * 80}ms` }}>
          <ProductCard product={p} showCollection={showCollection} priority={i < 2} />
        </li>
      ))}
    </ul>
  );
}
