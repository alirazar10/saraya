import Image from "next/image";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import ProductGrid from "@/components/product/ProductGrid";
import Pendant from "@/components/ui/Pendant";
import Photo from "@/components/ui/Photo";
import { InstagramIcon } from "@/components/ui/icons";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { collectionImage, featuredProducts, getCollections, getProducts, getSiteContent } from "@/lib/catalog";
import { localeAlternates } from "@/lib/i18n-meta";
import { site } from "@/lib/site";
import { businessJsonLd, JsonLd } from "@/lib/structured-data";
import { whatsappUrl } from "@/lib/whatsapp";

/** The four brand values; text is in messages/*.json under home.values. */
const values = ["handmade", "madeToOrder", "custom", "delivery"] as const;

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  return { alternates: localeAlternates("/", (await params).locale as Locale) };
}

const sectionHead = "mb-[clamp(32px,5vw,56px)] flex flex-wrap items-end justify-between gap-x-8 gap-y-4 [&_h2]:mt-3";

export default async function Home({ params }: PageProps<"/[locale]">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const [collections, featuredList, products, content, t, business] = await Promise.all([
    getCollections(locale),
    featuredProducts(locale),
    getProducts(locale),
    getSiteContent(locale),
    getTranslations("home"),
    businessJsonLd(locale),
  ]);
  const em = (c: React.ReactNode) => <em>{c}</em>;
  // Nothing marked "Show on the homepage" yet → show the newest pieces instead.
  const featured = (featuredList.length > 0 ? featuredList : products).slice(0, 4);
  const collectionImages = await Promise.all(collections.map((c) => collectionImage(c, locale)));
  const { width: heroW, height: heroH } = content.heroImage;
  const heroRatio = heroW && heroH ? heroW / heroH : 4 / 5;

  return (
    <>
      <JsonLd data={business} />

      {/* ── Hero ── */}
      <section className="pt-[clamp(24px,4vw,56px)]" aria-labelledby="hero-title">
        <div className="wrap grid gap-10 min-[900px]:grid-cols-[minmax(0,1fr)_auto] min-[900px]:items-center min-[900px]:gap-[clamp(40px,6vw,96px)]">
          <div className="order-2 min-[900px]:order-none">
            <p className="eyebrow animate-rise">{t("eyebrow")}</p>
            <h1 id="hero-title" className="h1 mt-[18px] animate-rise text-[clamp(2.9rem,5.4vw,5.25rem)]">
              {t.rich("title", { em: (c) => <em className="block">{c}</em> })}
            </h1>
            <Pendant draw className="my-[26px] w-[200px]" />
            <p className="lede animate-rise [animation-delay:0.9s]">
              {t("lede")}
            </p>
            <div className="mt-9 flex animate-rise flex-wrap items-center gap-x-8 gap-y-5 [animation-delay:1.1s]">
              <Link href="/shop" className="btn">
                {t("shopCta")}
              </Link>
              <Link href="/about" className="link">
                {t("storyCta")}
              </Link>
            </div>
          </div>
          {/* The photo keeps its own shape (no forced crop): its height is capped and the width follows.
              Phones: above the headline, at most 62% of the screen tall. Desktop: beside the text, filling most of the screen height (up to 820px); the text column takes the rest. */}
          <div
            style={{ "--r": heroRatio } as React.CSSProperties}
            className="relative order-1 aspect-(--r) h-[min(62svh,calc((100vw-2*var(--gutter))/var(--r)))] max-w-full animate-[rise_1.4s_var(--ease-soft)_both] justify-self-center overflow-hidden bg-sand min-[900px]:order-none min-[900px]:h-[clamp(520px,calc(100dvh-var(--header-h)-80px),820px)] min-[900px]:max-w-[56vw] min-[900px]:justify-self-end"
          >
            <Image
              src={content.heroImage.src}
              alt={content.heroImage.alt}
              fill
              priority
              sizes="(max-width: 900px) 100vw, 50vw"
              className="object-cover"
              style={content.heroImage.position ? { objectPosition: content.heroImage.position } : undefined}
            />
          </div>
        </div>
      </section>

      {/* ── Collections (hidden until at least one exists) ── */}
      {collections.length > 0 && (
        <section className="section" aria-labelledby="collections-title">
          <div className="wrap">
            <div className={sectionHead}>
              <div>
                <p className="eyebrow">{t("collectionsEyebrow")}</p>
                <h2 id="collections-title" className="h2">
                  {t.rich("collectionsTitle", { em })}
                </h2>
              </div>
              <Link href="/collections" className="link">
                {t("allCollections")}
              </Link>
            </div>
            {/* Portrait 4:5 tiles, matching how the product photos are shot, so nothing important is cropped.
                Two per row on phones, three on wider screens. */}
            <ul role="list" className="grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 md:gap-x-7 md:gap-y-14">
              {collections.map((c, i) => (
                <li key={c.slug} className="reveal" style={{ transitionDelay: `${(i % 3) * 120}ms` }}>
                  <Link href={`/collections/${c.slug}`} className="group block">
                    <Photo image={collectionImages[i]} sizes="(max-width: 760px) 50vw, 33vw" />
                    <div className="grid gap-1 pt-4">
                      <h3 className="h3 group-hover:italic">{c.name}</h3>
                      <span className="text-sm text-espresso-soft">{c.summary}</span>
                    </div>
                  </Link>
                </li>
              ))}
              {/* An odd number of collections would leave a gap on phones; fill it with a made-to-order invitation. */}
              {collections.length % 2 === 1 && (
                <li className="reveal" style={{ transitionDelay: `${(collections.length % 3) * 120}ms` }}>
                  <a
                    href={whatsappUrl(t("customMessage"))}
                    target="_blank"
                    rel="noopener"
                    className="group block"
                  >
                    <div className="grid aspect-[4/5] w-full content-center justify-items-center gap-4 bg-beige p-6 text-center">
                      <Pendant variant="drop" className="w-4" />
                      <p className="font-display text-[clamp(1.4rem,2.4vw,2.1rem)] leading-tight">
                        {t.rich("customTitle", { em })}
                      </p>
                      <p className="hidden max-w-[26ch] text-sm text-espresso-soft sm:block">
                        {t("customBody")}
                      </p>
                    </div>
                    <div className="grid gap-1 pt-4">
                      <h3 className="h3 group-hover:italic">{t("customName")}</h3>
                      <span className="text-sm text-espresso-soft">{t("customLink")}</span>
                    </div>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </section>
      )}

      {/* ── Brand introduction ── */}
      <section className="section bg-beige" aria-labelledby="intro-title">
        <div className="wrap grid justify-items-center text-center">
          <p className="eyebrow">{t("aboutEyebrow")}</p>
          <h2 id="intro-title" className="sr-only">
            {t("aboutEyebrow")}
          </h2>
          <blockquote className="reveal mt-7 max-w-[24ch] font-display text-[clamp(1.9rem,4vw,3.25rem)] leading-[1.18] font-light text-balance">
            {t.rich("aboutQuote", { em })}
          </blockquote>
          <Pendant className="mt-9 mb-[30px]" />
          <Link href="/about" className="link">
            {t("readStory")}
          </Link>
        </div>
      </section>

      {/* ── Featured pieces (hidden until there are products) ── */}
      {featured.length > 0 && (
        <section className="section" aria-labelledby="featured-title">
          <div className="wrap">
            <div className={sectionHead}>
              <div>
                <p className="eyebrow">{t("featuredEyebrow")}</p>
                <h2 id="featured-title" className="h2">
                  {t.rich("featuredTitle", { em })}
                </h2>
              </div>
              <Link href="/shop" className="link">
                {t("shopAll")}
              </Link>
            </div>
            <ProductGrid products={featured} columns={4} />
          </div>
        </section>
      )}

      {/* ── Values ── */}
      <section className={`section ${featured.length > 0 ? "pt-0" : ""}`} aria-labelledby="values-title">
        <div className="wrap">
          <h2 id="values-title" className="sr-only">
            {t("valuesTitle")}
          </h2>
          <ul role="list" className="grid gap-8 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-11 lg:grid-cols-4">
            {values.map((v, i) => (
              <li key={v} className="reveal border-t border-gold pt-[22px]" style={{ transitionDelay: `${i * 90}ms` }}>
                <h3 className="mb-2 text-2xl font-medium">{t(`values.${v}.title`)}</h3>
                <p className="max-w-[30ch] text-[0.95rem] text-espresso-soft">{t(`values.${v}.body`)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Instagram ── */}
      <section className="section bg-beige" aria-labelledby="insta-title">
        <div className="wrap">
          {content.instagramImages.length > 0 ? (
            <>
              <div className={sectionHead}>
                <div>
                  <p className="eyebrow">{t("instagram")}</p>
                  <h2 id="insta-title" className="h2">
                    <bdi dir="ltr">@{site.instagram.handle}</bdi>
                  </h2>
                </div>
                <a href={site.instagram.url} className="link" target="_blank" rel="noopener">
                  {t("followUs")}
                </a>
              </div>
              <ul role="list" className="grid grid-cols-2 gap-2 md:grid-cols-6">
                {content.instagramImages.slice(0, 6).map((img) => (
                  <li key={img.src}>
                    <a href={site.instagram.url} target="_blank" rel="noopener" className="group block">
                      <Photo image={img} ratio="1 / 1" sizes="(max-width: 760px) 50vw, 16vw" />
                    </a>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <div className="grid items-center gap-12 min-[900px]:grid-cols-[1.1fr_1fr] min-[900px]:gap-[clamp(48px,7vw,112px)]">
              {/* The card's slight tilt lives on the image: .reveal resets transforms on its own element */}
              <a href={site.instagram.url} target="_blank" rel="noopener" className="reveal group block">
                <Image
                  src="/images/thank-you-card.png"
                  alt={t("thankYouAlt")}
                  width={912}
                  height={409}
                  sizes="(max-width: 900px) 100vw, 50vw"
                  className="h-auto w-full -rotate-[1.5deg] shadow-[0_30px_60px_-40px_rgb(73_48_33/0.55)] transition-transform duration-600 ease-soft group-hover:rotate-0"
                />
              </a>
              <div>
                <p className="eyebrow">{t("instagram")}</p>
                <h2 id="insta-title" className="h2 mt-3 mb-5">
                  {t("followAlong")}{" "}
                  <em className="mt-1.5 block text-[0.62em]">
                    <bdi dir="ltr">@{site.instagram.handle}</bdi>
                  </em>
                </h2>
                <p className="lede">
                  {t("instagramLede")}
                </p>
                <a href={site.instagram.url} className="btn btn-outline mt-[30px]" target="_blank" rel="noopener">
                  <InstagramIcon /> {t("visitInstagram")}
                </a>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
