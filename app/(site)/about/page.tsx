import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "About",
  description: "The story of SARAYA, a female-owned handmade jewellery brand.",
  alternates: { canonical: "/about" },
};

// Copy supplied by SARAYA. Keep it word for word; don't add facts the owner hasn't given.
export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our story"
        title={
          <>
            Every piece has <em>its own story</em>
          </>
        }
      />

      <section className="wrap grid gap-12 pb-(--section) min-[900px]:grid-cols-[5fr_6fr] min-[900px]:gap-[clamp(48px,8vw,128px)]">
        <div className="reveal relative aspect-[4/5] overflow-hidden bg-sand">
          <Image
            src="/images/logo-square.png"
            alt="The SARAYA wordmark on cream paper"
            fill
            sizes="(max-width: 900px) 100vw, 45vw"
            className="object-cover"
          />
        </div>
        <div className="copy self-center">
          <p className="mb-[1.2em] font-display text-[clamp(1.6rem,2.6vw,2.1rem)] leading-[1.3] text-espresso!">
            SARAYA is a female-owned handmade jewellery brand, built around a love for creativity, thoughtful details
            and the beauty of handmade things.
          </p>
          <p>
            Each piece is carefully made by hand, one at a time. We believe jewellery doesn&apos;t need to be
            extravagant to be special. Sometimes, it&apos;s the little details, a meaningful design or a piece that
            feels uniquely yours that make it worth keeping.
          </p>
          <p>
            From everyday favourites to pieces for special occasions, our aim is to create jewellery that feels
            personal and brings a little beauty to the moments that matter.
          </p>
        </div>
      </section>

      <section className="section border-t border-line bg-beige" aria-labelledby="care-title">
        <div className="wrap grid justify-items-center gap-[18px] text-center">
          <p className="eyebrow">Custom ideas welcome</p>
          <h2 id="care-title" className="h2">
            Made with care, <em>made for you</em>
          </h2>
          <p className="lede mb-3 max-w-[52ch]">
            Every SARAYA piece is made with attention to its details. We also welcome custom ideas. If you&apos;ve seen
            a design you love or have something special in mind, share a photo or tell us about it. We&apos;ll discuss
            the design, size and price together before getting started.
          </p>
          <Link href="/contact" className="btn">
            Share your idea
          </Link>
        </div>
      </section>

      <section className="section" aria-label="A note from SARAYA">
        <div className="wrap grid justify-items-center gap-5 text-center">
          <p className="max-w-[34ch] font-display text-[clamp(1.5rem,2.6vw,2.1rem)] leading-[1.35] text-balance">
            Thank you for supporting a small, female-owned business and being part of the SARAYA story.
          </p>
          <p className="font-display text-[1.6rem] leading-tight italic">
            With love,
            <br />
            SARAYA
          </p>
        </div>
      </section>
    </>
  );
}
