import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { InstagramIcon, PinIcon, WhatsAppIcon } from "@/components/ui/icons";
import PageHeader from "@/components/ui/PageHeader";
import { site } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact SARAYA on WhatsApp (${site.whatsapp.display}) or Instagram (@${site.instagram.handle}).`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Let&apos;s make something <em>beautiful</em>
          </>
        }
        intro="Questions about a piece, an order or a custom design? Send us a message on WhatsApp or Instagram."
      />

      <div className={`wrap section ${styles.layout}`}>
        <ul role="list" className={styles.channels}>
          <li>
            <a href={whatsappUrl()} target="_blank" rel="noopener" className={styles.channel}>
              <WhatsAppIcon className={styles.icon} />
              <span className="eyebrow">WhatsApp</span>
              <span className={styles.value}>{site.whatsapp.display}</span>
              <span className={styles.hint}>The quickest way to order or ask a question</span>
            </a>
          </li>
          <li>
            <a href={site.instagram.url} target="_blank" rel="noopener" className={styles.channel}>
              <InstagramIcon className={styles.icon} />
              <span className="eyebrow">Instagram</span>
              <span className={styles.value}>@{site.instagram.handle}</span>
              <span className={styles.hint}>See more pieces, or send us a direct message</span>
            </a>
          </li>
          <li>
            <div className={styles.channel}>
              <PinIcon className={styles.icon} />
              <span className="eyebrow">Based in</span>
              <span className={styles.value}>{site.location}</span>
              <span className={styles.hint}>Collect in person, or ask us about delivery</span>
            </div>
          </li>
        </ul>

        <section className={styles.formWrap} aria-labelledby="message-title">
          <h2 id="message-title" className="h3">
            Write to us
          </h2>
          <p className={styles.formIntro}>
            Your message opens in WhatsApp, ready to send. Nothing is stored on this website.
          </p>
          <ContactForm />
        </section>
      </div>
    </>
  );
}
