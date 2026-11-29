import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { InstagramIcon, PinIcon, WhatsAppIcon } from "@/components/ui/icons";
import PageHeader from "@/components/ui/PageHeader";
import { site } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";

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

      <div className={"wrap section grid gap-14 pt-0 min-[900px]:grid-cols-2 min-[900px]:items-start min-[900px]:gap-[clamp(48px,7vw,112px)]"}>
        <ul role="list" className="grid border-t border-line">
          <li>
            <a href={whatsappUrl()} target="_blank" rel="noopener" className="group grid grid-cols-[28px_1fr] gap-x-5 gap-y-1 border-b border-line py-[26px] [&>*:not(svg)]:col-start-2">
              <WhatsAppIcon className="row-span-3 mt-0.5 size-6 text-gold" />
              <span className="eyebrow">WhatsApp</span>
              <span className="font-display text-[clamp(1.6rem,2.6vw,2.1rem)] leading-[1.2] group-hover:italic">{site.whatsapp.display}</span>
              <span className="text-sm text-espresso-soft">The quickest way to order or ask a question</span>
            </a>
          </li>
          <li>
            <a href={site.instagram.url} target="_blank" rel="noopener" className="group grid grid-cols-[28px_1fr] gap-x-5 gap-y-1 border-b border-line py-[26px] [&>*:not(svg)]:col-start-2">
              <InstagramIcon className="row-span-3 mt-0.5 size-6 text-gold" />
              <span className="eyebrow">Instagram</span>
              <span className="font-display text-[clamp(1.6rem,2.6vw,2.1rem)] leading-[1.2] group-hover:italic">@{site.instagram.handle}</span>
              <span className="text-sm text-espresso-soft">See more pieces, or send us a direct message</span>
            </a>
          </li>
          <li>
            <div className="grid grid-cols-[28px_1fr] gap-x-5 gap-y-1 border-b border-line py-[26px] [&>*:not(svg)]:col-start-2">
              <PinIcon className="row-span-3 mt-0.5 size-6 text-gold" />
              <span className="eyebrow">Based in</span>
              <span className="font-display text-[clamp(1.6rem,2.6vw,2.1rem)] leading-[1.2] group-hover:italic">{site.location}</span>
              <span className="text-sm text-espresso-soft">Collect in person, or ask us about delivery</span>
            </div>
          </li>
        </ul>

        <section className="border border-line bg-white p-[clamp(24px,4vw,44px)]" aria-labelledby="message-title">
          <h2 id="message-title" className="h3">
            Write to us
          </h2>
          <p className="mt-2.5 mb-6 text-[0.9rem] text-espresso-soft">
            Your message opens in WhatsApp, ready to send. Nothing is stored on this website.
          </p>
          <ContactForm />
        </section>
      </div>
    </>
  );
}
