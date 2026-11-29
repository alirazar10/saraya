import Image from "next/image";
import Link from "next/link";
import { InstagramIcon, PinIcon, WhatsAppIcon } from "@/components/ui/icons";
import { getCollections } from "@/lib/catalog";
import { nav, site } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";

const item = "inline-flex min-h-9 items-center gap-2.5 text-[0.95rem]";
const link = `${item} decoration-gold underline-offset-[5px] hover:underline`;
const icon = "size-[17px] shrink-0";

export default async function Footer() {
  const collections = await getCollections();
  return (
    <footer className="bg-beige pt-[clamp(56px,8vw,96px)]">
      <div className="wrap grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
        <div className="col-span-full max-w-[380px] lg:col-span-1">
          <Image src="/images/logo-wordmark.png" alt="SARAYA" width={857} height={232} className="mb-[22px] h-auto w-[170px]" />
          <p className="text-[0.95rem] text-espresso-soft">
            Handmade jewellery from a small, female-owned studio. Each piece is made by hand, with close attention to
            every detail.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="eyebrow mb-4">Explore</h2>
          <ul role="list" className="grid gap-0.5">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className={link}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="eyebrow mb-4">Collections</h2>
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
          <h2 className="eyebrow mb-4">Get in touch</h2>
          <ul role="list" className="grid gap-0.5">
            <li>
              <a href={site.instagram.url} target="_blank" rel="noopener" className={link}>
                <InstagramIcon className={icon} /> @{site.instagram.handle}
              </a>
            </li>
            <li>
              <a href={whatsappUrl()} target="_blank" rel="noopener" className={link}>
                <WhatsAppIcon className={icon} /> {site.whatsapp.display}
              </a>
            </li>
            <li>
              <span className={item}>
                <PinIcon className={icon} /> {site.location}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="wrap mt-[clamp(48px,6vw,80px)] flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-line-strong pt-6 pb-8 text-xs tracking-[0.04em] text-espresso-soft">
        <p>© {new Date().getFullYear()} SARAYA. All rights reserved.</p>
        <p>Orders confirmed by message · {site.payment}</p>
      </div>
    </footer>
  );
}
