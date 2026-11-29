import Image from "next/image";
import Link from "next/link";
import ProductGrid from "@/components/product/ProductGrid";
import Pendant from "@/components/ui/Pendant";
import Photo from "@/components/ui/Photo";
import { InstagramIcon } from "@/components/ui/icons";
import { collectionImage, collections, featuredProducts } from "@/lib/catalog";
import { site } from "@/lib/site";
import styles from "./page.module.css";

const values = [
  { title: "Handmade with care", body: "Each piece is shaped and finished by hand, one at a time." },
  { title: "Thoughtful details", body: "A clasp, a curve, a finish — the small things are considered closely." },
  { title: "Designed with creativity", body: "Original designs, and pieces made to your own idea." },
  { title: "Made to be cherished", body: "Jewellery meant to be worn often, given with love and kept." },
];

export default function Home() {
  return (
    <>
      {/* ── Hero ── */}
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={`wrap ${styles.heroGrid}`}>
          <div className={styles.heroText}>
            <p className={`eyebrow ${styles.rise}`}>Handmade jewellery</p>
            <h1 id="hero-title" className={`h1 ${styles.heroTitle} ${styles.rise}`}>
              Jewellery with a <em>Personal Touch</em>
            </h1>
            <Pendant draw className={styles.heroSwash} />
            <p className={`lede ${styles.rise} ${styles.d2}`}>
              Thoughtfully handcrafted pieces, made to bring a little more beauty to everyday moments.
            </p>
            <div className={`${styles.heroActions} ${styles.rise} ${styles.d3}`}>
              <Link href="/shop" className="btn">
                Shop the collection
              </Link>
              <Link href="/about" className="link">
                Our story
              </Link>
            </div>
          </div>
          <div className={styles.heroImage}>
            <Image
              src={site.heroImage.src}
              alt={site.heroImage.alt}
              fill
              priority
              sizes="(max-width: 900px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* ── Collections ── */}
      <section className="section" aria-labelledby="collections-title">
        <div className="wrap">
          <div className={styles.sectionHead}>
            <div>
              <p className="eyebrow">The collections</p>
              <h2 id="collections-title" className="h2">
                Find your <em>piece</em>
              </h2>
            </div>
            <Link href="/collections" className="link">
              All collections
            </Link>
          </div>
          <ul role="list" className={styles.collections}>
            {collections.map((c, i) => (
              <li key={c.slug} className={`reveal ${styles.collection}`} style={{ transitionDelay: `${(i % 2) * 120}ms` }}>
                <Link href={`/collections/${c.slug}`}>
                  <Photo image={collectionImage(c)} className={styles.collectionPhoto} sizes="(max-width: 760px) 50vw, 58vw" />
                  <div className={styles.collectionMeta}>
                    <h3 className="h3">{c.name}</h3>
                    <span>{c.summary}</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Brand introduction ── */}
      <section className={`section surface ${styles.intro}`} aria-labelledby="intro-title">
        <div className="wrap">
          <p className="eyebrow">About SARAYA</p>
          <h2 id="intro-title" className="sr-only">
            About SARAYA
          </h2>
          <blockquote className={`reveal ${styles.statement}`}>
            Every piece has its own story. At SARAYA, we celebrate the beauty of handmade jewellery through
            thoughtful details, creativity, and a <em>personal touch</em>.
          </blockquote>
          <Pendant className={styles.introSwash} />
          <Link href="/about" className="link">
            Read our story
          </Link>
        </div>
      </section>

      {/* ── Featured pieces ── */}
      <section className="section" aria-labelledby="featured-title">
        <div className="wrap">
          <div className={styles.sectionHead}>
            <div>
              <p className="eyebrow">Featured</p>
              <h2 id="featured-title" className="h2">
                Selected <em>pieces</em>
              </h2>
            </div>
            <Link href="/shop" className="link">
              Shop all
            </Link>
          </div>
          <ProductGrid products={featuredProducts()} columns={4} />
        </div>
      </section>

      {/* ── Values ── */}
      <section className={`section ${styles.valuesSection}`} aria-labelledby="values-title">
        <div className="wrap">
          <h2 id="values-title" className="sr-only">
            What we care about
          </h2>
          <ul role="list" className={styles.values}>
            {values.map((v, i) => (
              <li key={v.title} className="reveal" style={{ transitionDelay: `${i * 90}ms` }}>
                <h3>{v.title}</h3>
                <p>{v.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Instagram ── */}
      <section className={`section surface ${styles.insta}`} aria-labelledby="insta-title">
        <div className="wrap">
          {site.instagramImages.length > 0 ? (
            <>
              <div className={styles.sectionHead}>
                <div>
                  <p className="eyebrow">Instagram</p>
                  <h2 id="insta-title" className="h2">
                    @{site.instagram.handle}
                  </h2>
                </div>
                <a href={site.instagram.url} className="link" target="_blank" rel="noopener">
                  Follow us
                </a>
              </div>
              <ul role="list" className={styles.instaGrid}>
                {site.instagramImages.slice(0, 6).map((img) => (
                  <li key={img.src}>
                    <a href={site.instagram.url} target="_blank" rel="noopener">
                      <Photo image={img} ratio="1 / 1" sizes="(max-width: 760px) 50vw, 16vw" />
                    </a>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <div className={styles.instaInvite}>
              <a href={site.instagram.url} target="_blank" rel="noopener" className={`reveal ${styles.card}`}>
                <Image
                  src="/images/thank-you-card.png"
                  alt="A SARAYA thank-you card: Thank you for supporting our small business."
                  width={912}
                  height={409}
                  sizes="(max-width: 900px) 100vw, 50vw"
                />
              </a>
              <div>
                <p className="eyebrow">Instagram</p>
                <h2 id="insta-title" className="h2">
                  Follow along <em>@{site.instagram.handle}</em>
                </h2>
                <p className="lede">
                  See more pieces on Instagram, or send us a message there to ask about anything you love.
                </p>
                <a href={site.instagram.url} className={`btn btn-outline ${styles.instaBtn}`} target="_blank" rel="noopener">
                  <InstagramIcon /> Visit Instagram
                </a>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
