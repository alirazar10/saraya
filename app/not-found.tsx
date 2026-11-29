import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = { metadataBase: new URL(site.url), title: "Page not found · SARAYA" };

// Only reached for requests the language proxy doesn't handle (it sends every page path to /en or /fa,
// where app/[locale]/not-found.tsx renders the branded page). Needs its own <html> as there is no root layout.
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body className="grid min-h-dvh place-content-center gap-4 text-center">
        <h1 className="font-display text-4xl">Page not found</h1>
        <Link href="/" className="link justify-self-center">
          Go to the homepage
        </Link>
      </body>
    </html>
  );
}
