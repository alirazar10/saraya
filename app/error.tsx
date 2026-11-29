"use client";

import Link from "next/link";
import { useEffect } from "react";
import PageHeader from "@/components/ui/PageHeader";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="section" style={{ paddingTop: 0 }}>
      <PageHeader
        eyebrow="Something went wrong"
        title={
          <>
            This page <em>didn&apos;t load</em>
          </>
        }
        intro="Try again. If it keeps happening, you can still reach us on WhatsApp or Instagram."
      >
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "center", marginTop: 32 }}>
          <button type="button" className="btn" onClick={reset}>
            Try again
          </button>
          <Link href="/contact" className="btn btn-outline">
            Contact us
          </Link>
        </div>
      </PageHeader>
    </div>
  );
}
