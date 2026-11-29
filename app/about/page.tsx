import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import styles from "./about.module.css";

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
    <span className={styles.todo} title="Placeholder — to be supplied">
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

      <section className={`wrap ${styles.story}`}>
        <div className={`reveal ${styles.art}`}>
          <Image
            src="/images/logo-square.png"
            alt="The SARAYA wordmark on cream paper"
            fill
            sizes="(max-width: 900px) 100vw, 45vw"
          />
        </div>
        <div className={`prose ${styles.text}`}>
          <p className={styles.opening}>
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
          <p className={styles.signoff}>With love, SARAYA</p>
        </div>
      </section>

      <section className={`section ${styles.custom}`}>
        <div className="wrap">
          <p className="eyebrow">Made to order</p>
          <h2 className="h2">
            Have a piece <em>in mind?</em>
          </h2>
          <p className="lede">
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
