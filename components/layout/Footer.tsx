import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { InstagramIcon, PinIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { getCollections } from "@/lib/catalog";
import { nav, site } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";

const item = "inline-flex min-h-9 items-center gap-2.5 text-[0.95rem]";
const link = `${item} decoration-gold underline-offset-[5px] hover:underline`;
const icon = "size-[17px] shrink-0";

export default async function Footer() {
  const locale = (await getLocale()) as Locale;
  const [collections, t] = await Promise.all([getCollections(locale), getTranslations()]);
  return (
    <footer className="bg-beige pt-[clamp(56px,8vw,96px)]">
      <div className="wrap grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
        <div className="col-span-full max-w-[380px] lg:col-span-1">
          <Image src="/images/logo-wordmark.png" alt="SARAYA" width={857} height={232} className="mb-[22px] h-auto w-[170px]" />
          <p className="text-[0.95rem] text-espresso-soft">
            {t("footer.blurb")}
          </p>
        </div>

        <nav aria-label={t("footer.label")}>
          <h2 className="eyebrow mb-4">{t("footer.explore")}</h2>
          <ul role="list" className="grid gap-0.5">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className={link}>
                  {t(`nav.${n.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="eyebrow mb-4">{t("footer.collections")}</h2>
          <ul role="list" className="grid gap-0.5">
            {collections.map((c) => (
              <li key={c.slug}>
                <Link href={`/collections/${c.slug}`} className={link}>
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-full lg:col-span-1">
          <h2 className="eyebrow mb-4">{t("footer.getInTouch")}</h2>
          <ul role="list" className="grid gap-0.5">
            <li>
              <a href={site.instagram.url} target="_blank" rel="noopener" className={link}>
                <InstagramIcon className={icon} /> <bdi dir="ltr">@{site.instagram.handle}</bdi>
              </a>
            </li>
            <li>
              <a href={whatsappUrl()} target="_blank" rel="noopener" className={link}>
                <WhatsAppIcon className={icon} /> <bdi dir="ltr">{site.whatsapp.display}</bdi>
              </a>
            </li>
            <li>
              <span className={item}>
                <PinIcon className={icon} /> {t("site.location")}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="wrap mt-[clamp(48px,6vw,80px)] flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-line-strong pt-6 pb-8 text-xs tracking-[0.04em] text-espresso-soft">
        <p>{t("footer.rights", { year: new Date().getFullYear() })}</p>
        <p>{t("footer.confirmed", { payment: t("site.payment") })}</p>
      </div>
    </footer>
  );
}
