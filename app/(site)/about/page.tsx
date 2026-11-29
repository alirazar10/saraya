import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "About",
  description: "The story of SARAYA, a female-owned handmade jewellery brand.",
  alternates: { canonical: "/about" },
};

/**
 * Text in <Todo> is a placeholder for information only the owner can supply.
 * Replace each one with real content (and remove the component) before launch.
 */
function Todo({ children }: { children: React.ReactNode }) {
  return (
    <span className="border-b border-dashed border-gold bg-champagne/20 px-[3px] text-espresso" title="Placeholder — to be supplied">
      {children}
    </span>
  );
}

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

      <section className={"wrap grid gap-12 pb-(--section) min-[900px]:grid-cols-[5fr_6fr] min-[900px]:gap-[clamp(48px,8vw,128px)]"}>
        <div className={"reveal relative aspect-[4/5] overflow-hidden bg-sand"}>
          <Image
            src="/images/logo-square.png"
            alt="The SARAYA wordmark on cream paper"
            fill
            sizes="(max-width: 900px) 100vw, 45vw"
            className="object-cover"
          />
        </div>
        <div className={"copy self-center"}>
          <p className="mb-[1.2em] font-display text-[clamp(1.6rem,2.6vw,2.1rem)] leading-[1.3] text-espresso!">
            SARAYA is a female-owned jewellery brand. Every piece is made by hand, one at a time, with close attention
            to each detail.
          </p>
          <p>
            <Todo>[The founder&apos;s name]</Todo> started SARAYA <Todo>[when and why — the moment the idea began]</Todo>
            .
          </p>
          <p>
            <Todo>
              [A few sentences on how the pieces are made: the workshop, the process, what inspires the designs.]
            </Todo>
          </p>
          <p>
            We make jewellery for everyday wear, for special occasions and as gifts, and we&apos;re happy to make a
            piece to your own design.
          </p>
          <p className="mt-[1.6em] font-display text-[1.6rem] text-espresso! italic">With love, SARAYA</p>
        </div>
      </section>

      <section className={"section border-t border-line"}>
        <div className="wrap grid justify-items-center gap-[18px] text-center">
          <p className="eyebrow">Made to order</p>
          <h2 className="h2">
            Have a piece <em>in mind?</em>
          </h2>
          <p className="lede mb-3">
            Send us a photo or describe your idea. We&apos;ll agree on the design, size and price together before we
            begin.
          </p>
          <Link href="/contact" className="btn">
            Get in touch
          </Link>
        </div>
      </section>
    </>
  );
}
