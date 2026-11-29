import { setRequestLocale } from "next-intl/server";
import SiteChrome from "@/components/layout/SiteChrome";
import type { Locale } from "@/i18n/routing";

export default async function SiteLayout({ children, params }: LayoutProps<"/[locale]">) {
  // Layouts render in parallel with pages, so each one sets the language itself to stay static.
  setRequestLocale((await params).locale as Locale);
  return <SiteChrome>{children}</SiteChrome>;
}
