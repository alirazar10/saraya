import type { Product } from "@/lib/catalog/types";
import ProductCard from "./ProductCard";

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
    <ul
      role="list"
      className={`grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-7 md:gap-y-14 ${columns === 4 ? "xl:grid-cols-4" : ""}`}
    >
      {products.map((p, i) => (
        <li key={p.slug} className="reveal" style={{ transitionDelay: `${(i % columns) * 80}ms` }}>
          <ProductCard product={p} showCollection={showCollection} priority={i < 2} />
        </li>
      ))}
    </ul>
  );
}
