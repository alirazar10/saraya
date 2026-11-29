import Link from "next/link";
import SiteChrome from "@/components/layout/SiteChrome";
import PageHeader from "@/components/ui/PageHeader";

export default function NotFound() {
  return (
    <SiteChrome>
    <div className="section pt-0">
      <PageHeader
        eyebrow="Page not found"
        title={
          <>
            This page <em>isn&apos;t here</em>
          </>
        }
        intro="The link may be out of date, or the piece may no longer be listed."
      >
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/shop" className="btn">
            Browse the shop
          </Link>
          <Link href="/" className="btn btn-outline">
            Go to the homepage
          </Link>
        </div>
      </PageHeader>
    </div>
    </SiteChrome>
  );
}
