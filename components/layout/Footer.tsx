import Image from "next/image";
import Link from "next/link";
import { InstagramIcon, PinIcon, WhatsAppIcon } from "@/components/ui/icons";
import { collections } from "@/lib/catalog";
import { nav, site } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.brand}>
          <Image src="/images/logo-wordmark.png" alt="SARAYA" width={857} height={232} className={styles.logo} />
          <p>
            Handmade jewellery from a small, female-owned studio. Each piece is made by hand, with close attention to
            every detail.
          </p>
        </div>

        <nav aria-label="Footer" className={styles.col}>
          <h2 className="eyebrow">Explore</h2>
          <ul role="list">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.col}>
          <h2 className="eyebrow">Collections</h2>
          <ul role="list">
            {collections.map((c) => (
              <li key={c.slug}>
                <Link href={`/collections/${c.slug}`}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.col}>
          <h2 className="eyebrow">Get in touch</h2>
          <ul role="list" className={styles.contact}>
            <li>
              <a href={site.instagram.url} target="_blank" rel="noopener">
                <InstagramIcon /> @{site.instagram.handle}
              </a>
            </li>
            <li>
              <a href={whatsappUrl()} target="_blank" rel="noopener">
                <WhatsAppIcon /> {site.whatsapp.display}
              </a>
            </li>
            <li>
              <span>
                <PinIcon /> {site.location}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className={`wrap ${styles.base}`}>
        <p>© {new Date().getFullYear()} SARAYA. All rights reserved.</p>
        <p>Orders confirmed by message · {site.payment}</p>
      </div>
    </footer>
  );
}
