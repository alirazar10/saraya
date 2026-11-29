import type { Metadata } from "next";
import { Suspense } from "react";
import ProductGrid from "@/components/product/ProductGrid";
import ShopBrowser from "@/components/shop/ShopBrowser";
import PageHeader from "@/components/ui/PageHeader";
import { getCatalog } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse SARAYA's handmade necklaces, earrings, rings and bracelets.",
  alternates: { canonical: "/shop" },
};

export default async function ShopPage() {
  const { collections, products } = await getCatalog();
  return (
    <div className="section pt-0">
      <PageHeader
        eyebrow="Shop"
        title={
          <>
            Every piece, <em>made by hand</em>
          </>
        }
        intro="Each piece is shaped and finished by hand. See something you love? Add it to your bag and send us your order by WhatsApp."
      />
      {/* ShopBrowser reads the URL's search params, so it renders on the client; the fallback is the full catalogue. */}
      <Suspense
        fallback={
          <div className="wrap">
            <ProductGrid products={products} />
          </div>
        }
      >
        <ShopBrowser products={products} collections={collections} />
      </Suspense>
    </div>
  );
}
