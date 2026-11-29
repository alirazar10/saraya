import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import BagView from "@/components/cart/BagView";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({ params }: PageProps<"/[locale]/bag">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "bag" });
  return { title: t("metaTitle"), robots: { index: false } };
}

export default async function BagPage({ params }: PageProps<"/[locale]/bag">) {
  setRequestLocale((await params).locale as Locale);
  return <BagView />;
}
