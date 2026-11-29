import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import PageHeader from "@/components/ui/PageHeader";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { localeAlternates } from "@/lib/i18n-meta";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "about" });
  return { title: t("metaTitle"), description: t("metaDescription"), alternates: localeAlternates("/about", locale) };
}

// The English copy is SARAYA's own, word for word (messages/en.json "about"). Don't add facts the owner hasn't given.
export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations("about");
  const em = (c: React.ReactNode) => <em>{c}</em>;
  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t.rich("title", { em })} />

      <section className="wrap grid gap-12 pb-(--section) min-[900px]:grid-cols-[5fr_6fr] min-[900px]:gap-[clamp(48px,8vw,128px)]">
        <div className="reveal relative aspect-[4/5] overflow-hidden bg-sand">
          <Image src="/images/logo-square.png" alt={t("imageAlt")} fill sizes="(max-width: 900px) 100vw, 45vw" className="object-cover" />
        </div>
        <div className="copy self-center">
          <p className="mb-[1.2em] font-display text-[clamp(1.6rem,2.6vw,2.1rem)] leading-[1.3] text-espresso!">{t("lead")}</p>
          <p>{t("p1")}</p>
          <p>{t("p2")}</p>
        </div>
      </section>

      <section className="section border-t border-line bg-beige" aria-labelledby="care-title">
        <div className="wrap grid justify-items-center gap-[18px] text-center">
          <p className="eyebrow">{t("customEyebrow")}</p>
          <h2 id="care-title" className="h2">
            {t.rich("customTitle", { em })}
          </h2>
          <p className="lede mb-3 max-w-[52ch]">{t("customBody")}</p>
          <Link href="/contact" className="btn">
            {t("customCta")}
          </Link>
        </div>
      </section>

      <section className="section" aria-label={t("noteLabel")}>
        <div className="wrap grid justify-items-center gap-5 text-center">
          <p className="max-w-[34ch] font-display text-[clamp(1.5rem,2.6vw,2.1rem)] leading-[1.35] text-balance">{t("thanks")}</p>
          <p className="font-display text-[1.6rem] leading-tight italic">{t.rich("signoff", { br: () => <br /> })}</p>
        </div>
      </section>
    </>
  );
}
