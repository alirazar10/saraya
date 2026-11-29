import type { Metadata } from "next";
import BagView from "@/components/cart/BagView";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Your bag",
  robots: { index: false },
};

export default function BagPage() {
  return <BagView siteUrl={site.url} />;
}
