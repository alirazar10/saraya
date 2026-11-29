import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Lato } from "next/font/google";
import { CartProvider } from "@/components/cart/CartProvider";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import RevealObserver from "@/components/RevealObserver";
import { site } from "@/lib/site";
import "./globals.css";

// Brand typefaces. Google Fonts serves Lato only in 100/300/400/700/900 (no Medium),
// so labels and buttons use 700 at small sizes.
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});
const lato = Lato({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-lato" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "SARAYA · Handcrafted Jewellery", template: "%s · SARAYA" },
  description: site.description,
  icons: { icon: "/images/logo-square.png", apple: "/images/logo-square.png" },
  openGraph: {
    type: "website",
    siteName: "SARAYA",
    locale: "en_GB",
    title: "SARAYA · Handcrafted Jewellery",
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#F7F0E5" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${cormorant.variable} ${lato.variable}`} suppressHydrationWarning>
      <head>
        {/* Marks JS as available before first paint, so .reveal elements only start hidden when they can be revealed. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a href="#content" className="skip-link">
          Skip to content
        </a>
        <CartProvider>
          <Header />
          <main id="content">{children}</main>
          <Footer />
        </CartProvider>
        <RevealObserver />
      </body>
    </html>
  );
}
