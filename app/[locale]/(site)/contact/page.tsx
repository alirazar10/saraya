import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import ContactForm from "@/components/ContactForm";
import { InstagramIcon, PinIcon, WhatsAppIcon } from "@/components/ui/icons";
import PageHeader from "@/components/ui/PageHeader";
import type { Locale } from "@/i18n/routing";
import { localeAlternates } from "@/lib/i18n-meta";
import { site } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "contact" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription", { phone: site.whatsapp.display, handle: site.instagram.handle }),
    alternates: localeAlternates("/contact", locale),
  };
}

const row = "grid grid-cols-[28px_1fr] gap-x-5 gap-y-1 border-b border-line py-[26px] [&>*:not(svg)]:col-start-2";
const big = "font-display text-[clamp(1.6rem,2.6vw,2.1rem)] leading-[1.2]";

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations();
  return (
    <>
      <PageHeader
        eyebrow={t("contact.eyebrow")}
        title={t.rich("contact.title", { em: (c) => <em>{c}</em> })}
        intro={t("contact.intro")}
      />

      <div className="wrap section grid gap-14 pt-0 min-[900px]:grid-cols-2 min-[900px]:items-start min-[900px]:gap-[clamp(48px,7vw,112px)]">
        <ul role="list" className="grid border-t border-line">
          <li>
            <a href={whatsappUrl()} target="_blank" rel="noopener" className={`group ${row}`}>
              <WhatsAppIcon className="row-span-3 mt-0.5 size-6 text-gold" />
              <span className="eyebrow">{t("contact.whatsapp")}</span>
              <span className={`${big} group-hover:italic`}>
                <bdi dir="ltr">{site.whatsapp.display}</bdi>
              </span>
              <span className="text-sm text-espresso-soft">{t("contact.whatsappNote")}</span>
            </a>
          </li>
          <li>
            <a href={site.instagram.url} target="_blank" rel="noopener" className={`group ${row}`}>
              <InstagramIcon className="row-span-3 mt-0.5 size-6 text-gold" />
              <span className="eyebrow">{t("contact.instagram")}</span>
              <span className={`${big} group-hover:italic`}>
                <bdi dir="ltr">@{site.instagram.handle}</bdi>
              </span>
              <span className="text-sm text-espresso-soft">{t("contact.instagramNote")}</span>
            </a>
          </li>
          <li>
            <div className={row}>
              <PinIcon className="row-span-3 mt-0.5 size-6 text-gold" />
              <span className="eyebrow">{t("contact.basedIn")}</span>
              <span className={big}>{t("site.location")}</span>
              <span className="text-sm text-espresso-soft">{t("contact.basedInNote")}</span>
            </div>
          </li>
        </ul>

        <section className="border border-line bg-white p-[clamp(24px,4vw,44px)]" aria-labelledby="message-title">
          <h2 id="message-title" className="h3">
            {t("contact.writeTitle")}
          </h2>
          <p className="mt-2.5 mb-6 text-[0.9rem] text-espresso-soft">{t("contact.writeIntro")}</p>
          <ContactForm />
        </section>
      </div>
    </>
  );
}
