import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";

export default function NotFound() {
  return (
    <div className="section" style={{ paddingTop: 0 }}>
      <PageHeader
        eyebrow="Page not found"
        title={
          <>
            This page <em>isn&apos;t here</em>
          </>
        }
        intro="The link may be out of date, or the piece may no longer be listed."
      >
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "center", marginTop: 32 }}>
          <Link href="/shop" className="btn">
            Browse the shop
          </Link>
          <Link href="/" className="btn btn-outline">
            Go to the homepage
          </Link>
        </div>
      </PageHeader>
    </div>
  );
}
