import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Photo from "@/components/ui/Photo";
import PageHeader from "@/components/ui/PageHeader";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { collectionImage, getCatalog } from "@/lib/catalog";
import { localeAlternates } from "@/lib/i18n-meta";

export async function generateMetadata({ params }: PageProps<"/[locale]/collections">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "collections" });
  return { title: t("metaTitle"), description: t("metaDescription"), alternates: localeAlternates("/collections", locale) };
}

export default async function CollectionsPage({ params }: PageProps<"/[locale]/collections">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const [{ collections, products }, t] = await Promise.all([getCatalog(locale), getTranslations("collections")]);
  const images = await Promise.all(collections.map((c) => collectionImage(c, locale)));
  return (
    <div className="section pt-0">
      <PageHeader eyebrow={t("eyebrow")} title={t.rich("title", { em: (c) => <em>{c}</em> })} />
      {collections.length === 0 && (
        <div className="wrap grid justify-items-center gap-5 text-center">
          <p className="lede">{t("empty")}</p>
          <Link href="/contact" className="btn btn-outline">
            {t("getInTouch")}
          </Link>
        </div>
      )}
      <ol role="list" className="wrap grid gap-[clamp(64px,9vw,128px)]">
        {collections.map((c, i) => {
          const count = products.filter((p) => p.collection === c.slug).length;
          return (
            <li
              key={c.slug}
              className="reveal grid items-center gap-7 min-[800px]:grid-cols-2 min-[800px]:gap-[clamp(48px,7vw,112px)] min-[800px]:[&:nth-child(even)>a]:order-2 min-[800px]:[&:nth-child(odd)>a]:justify-self-end"
            >
              <Link href={`/collections/${c.slug}`} className="block w-full min-[800px]:max-w-[520px]" tabIndex={-1} aria-hidden="true">
                <Photo image={images[i]} sizes="(max-width: 800px) 100vw, 50vw" priority={i === 0} />
              </Link>
              <div className="grid justify-items-start gap-4">
                <p className="eyebrow">{t("count", { count })}</p>
                <h2 className="h2">
                  <Link href={`/collections/${c.slug}`} className="hover:italic">
                    {c.name}
                  </Link>
                </h2>
                <p dir="auto" className="lede mb-2.5">
                  {c.description}
                </p>
                <Link href={`/collections/${c.slug}`} className="link">
                  {t("view", { name: locale === "en" ? c.name.toLowerCase() : c.name })}
                </Link>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
