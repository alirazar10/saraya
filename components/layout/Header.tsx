"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { BagIcon, CloseIcon, InstagramIcon, MenuIcon, WhatsAppIcon } from "@/components/ui/icons";
import { nav, site } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";
import styles from "./Header.module.css";

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

export default function Header() {
  const pathname = usePathname();
  const { count, ready } = useCart();
  const menu = useRef<HTMLDialogElement>(null);

  // Close the mobile menu after navigating.
  useEffect(() => {
    menu.current?.close();
  }, [pathname]);

  const bagLabel = ready && count > 0 ? `Bag, ${count} ${count === 1 ? "item" : "items"}` : "Bag";

  return (
    <>
      {site.announcement && (
        <div className={styles.announcement}>
          <p className="wrap">{site.announcement}</p>
        </div>
      )}
      <header className={styles.header}>
        <div className={`wrap ${styles.bar}`}>
          <button
            type="button"
            className={styles.menuButton}
            aria-label="Open menu"
            aria-haspopup="dialog"
            onClick={() => menu.current?.showModal()}
          >
            <MenuIcon className={styles.icon} />
          </button>

          <nav aria-label="Main" className={styles.nav}>
            <ul role="list">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} aria-current={isActive(pathname, item.href) ? "page" : undefined}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Link href="/" className={styles.logo} aria-label="SARAYA — home">
            <Image src="/images/logo-wordmark.png" alt="" width={857} height={232} priority />
          </Link>

          <div className={styles.end}>
            <a className={styles.social} href={site.instagram.url} target="_blank" rel="noopener" aria-label="SARAYA on Instagram">
              <InstagramIcon className={styles.icon} />
            </a>
            <Link href="/bag" className={styles.bag} aria-label={bagLabel} aria-current={pathname === "/bag" ? "page" : undefined}>
              <BagIcon className={styles.icon} />
              <span className={styles.bagText} aria-hidden="true">
                Bag
              </span>
              {ready && count > 0 && (
                <span className={styles.count} aria-hidden="true">
                  {count}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      <dialog ref={menu} className={styles.drawer} aria-label="Menu" onClick={(e) => e.target === menu.current && menu.current?.close()}>
        <div className={styles.drawerInner}>
          <div className={styles.drawerTop}>
            <Image src="/images/logo-wordmark.png" alt="SARAYA" width={857} height={232} className={styles.drawerLogo} />
            <button type="button" className={styles.menuButton} aria-label="Close menu" onClick={() => menu.current?.close()}>
              <CloseIcon className={styles.icon} />
            </button>
          </div>
          <nav aria-label="Mobile">
            <ul role="list" className={styles.drawerNav}>
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} aria-current={isActive(pathname, item.href) ? "page" : undefined}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/bag">Bag{ready && count > 0 ? ` (${count})` : ""}</Link>
              </li>
            </ul>
          </nav>
          <div className={styles.drawerContact}>
            <a href={site.instagram.url} target="_blank" rel="noopener">
              <InstagramIcon className={styles.icon} /> @{site.instagram.handle}
            </a>
            <a href={whatsappUrl()} target="_blank" rel="noopener">
              <WhatsAppIcon className={styles.icon} /> {site.whatsapp.display}
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
