import Link from "next/link";
import Photo from "@/components/ui/Photo";
import type { Product } from "@/lib/catalog/types";
import { availabilityLabel } from "@/lib/catalog/utils";
import { formatPrice } from "@/lib/format";

export default function ProductCard({
  product,
  showCollection = true,
  priority = false,
}: {
  product: Product;
  showCollection?: boolean;
  priority?: boolean;
}) {
  return (
    <article className="min-w-0">
      <Link href={`/products/${product.slug}`} className="group block">
        <Photo
          image={product.images[0]}
          hoverImage={product.images[1]}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 300px"
          priority={priority}
          note={product.sample ? "Sample listing" : undefined}
        />
        <div className="grid gap-1 pt-4">
          {showCollection && <p className="eyebrow">{product.collectionName}</p>}
          <h3 className="font-display text-[clamp(1.15rem,1.6vw,1.4rem)] leading-[1.2] font-medium decoration-gold decoration-1 underline-offset-[5px] group-hover:underline">
            {product.name}
          </h3>
          <p className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 text-sm tracking-[0.04em] text-espresso-soft">
            {formatPrice(product.price)}
            <span className="text-xs tracking-[0.06em] before:mr-2.5 before:content-['·']">{availabilityLabel(product)}</span>
          </p>
        </div>
      </Link>
    </article>
  );
}
