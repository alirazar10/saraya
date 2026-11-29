import type { Metadata } from "next";
import { site } from "@/lib/site";

// Resolves the root opengraph-image.jpg (and other relative URLs) against the real domain for every route.
export const metadata: Metadata = { metadataBase: new URL(site.url) };

// The real root layouts are app/[locale]/layout.tsx (the shop, which sets <html lang dir>)
// and app/admin/layout.tsx. This one only passes through, as next-intl recommends.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
