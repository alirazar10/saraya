import { getTranslations } from "next-intl/server";
import SiteChrome from "@/components/layout/SiteChrome";
import PageHeader from "@/components/ui/PageHeader";
import { Link } from "@/i18n/navigation";

// Renders outside the (site) group, so it adds the header and footer itself.
export default async function NotFound() {
  const t = await getTranslations("errors");
  return (
    <SiteChrome>
      <div className="section pt-0">
        <PageHeader
          eyebrow={t("notFoundEyebrow")}
          title={t.rich("notFoundTitle", { em: (c) => <em>{c}</em> })}
          intro={t("notFoundIntro")}
        >
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/shop" className="btn">
              {t("browseShop")}
            </Link>
            <Link href="/" className="btn btn-outline">
              {t("home")}
            </Link>
          </div>
        </PageHeader>
      </div>
    </SiteChrome>
  );
}
