import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import RevealObserver from "@/components/RevealObserver";
import { isRtl, localeTags, routing } from "@/i18n/routing";
import { fontVariables } from "@/lib/fonts";
import { site } from "@/lib/site";
import "../globals.css";

export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    metadataBase: new URL(site.url),
    title: { default: t("siteTitle"), template: locale === "fa" ? "%s · سارایا" : "%s · SARAYA" },
    description: t("description"),
    icons: { icon: "/images/logo-square.png", apple: "/images/logo-square.png" },
    openGraph: {
      type: "website",
      siteName: "SARAYA",
      locale: localeTags[locale].og,
      alternateLocale: routing.locales.filter((l) => l !== locale).map((l) => localeTags[l].og),
      title: t("siteTitle"),
      description: t("description"),
    },
    twitter: { card: "summary_large_image" },
  };
}

export const viewport: Viewport = { themeColor: "#F7F0E5" };

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  // Lets pages in this language render statically.
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "meta" });

  return (
    <html
      lang={localeTags[locale].html}
      dir={isRtl(locale) ? "rtl" : "ltr"}
      className={fontVariables}
      suppressHydrationWarning
    >
      <head>
        {/* Marks JS as available before first paint, so .reveal elements only start hidden when they can be revealed. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <NextIntlClientProvider>
          <a href="#content" className="skip-link">
            {t("skipToContent")}
          </a>
          {children}
          <RevealObserver />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
