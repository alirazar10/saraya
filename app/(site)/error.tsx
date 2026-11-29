"use client";

import Link from "next/link";
import { useEffect } from "react";
import PageHeader from "@/components/ui/PageHeader";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="section pt-0">
      <PageHeader
        eyebrow="Something went wrong"
        title={
          <>
            This page <em>didn&apos;t load</em>
          </>
        }
        intro="Try again. If it keeps happening, you can still reach us on WhatsApp or Instagram."
      >
        <div className="mt-8 flex flex-wrap justify-center gap-4">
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
