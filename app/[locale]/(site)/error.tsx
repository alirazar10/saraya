"use client";

import { useTranslations } from "next-intl";
import { useEffect } from "react";
import PageHeader from "@/components/ui/PageHeader";
import { Link } from "@/i18n/navigation";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useTranslations("errors");
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="section pt-0">
      <PageHeader
        eyebrow={t("errorEyebrow")}
        title={t.rich("errorTitle", { em: (c) => <em>{c}</em> })}
        intro={t("errorIntro")}
      >
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <button type="button" className="btn" onClick={reset}>
            {t("tryAgain")}
          </button>
          <Link href="/contact" className="btn btn-outline">
            {t("contact")}
          </Link>
        </div>
      </PageHeader>
    </div>
  );
}
