"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { BagIcon, CloseIcon, InstagramIcon, MenuIcon, WhatsAppIcon } from "@/components/ui/icons";
import { nav, site } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

const icon = "size-[22px]";
const iconButton = "inline-flex min-h-11 min-w-11 items-center justify-center";
// Small spaced capitals used by the desktop nav and the "Bag" label
const navText = "text-[0.6875rem] font-bold tracking-[0.2em] uppercase";

export default function Header() {
  const pathname = usePathname();
  const { count } = useCart();
  const menu = useRef<HTMLDialogElement>(null);

  // Close the mobile menu after navigating.
  useEffect(() => {
    menu.current?.close();
  }, [pathname]);

  const bagLabel = count > 0 ? `Bag, ${count} ${count === 1 ? "item" : "items"}` : "Bag";

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-ivory/95 backdrop-blur-md">
        <div className="wrap grid h-(--header-h) grid-cols-[1fr_auto_1fr] items-center gap-6">
          <button
            type="button"
            className={`${iconButton} col-start-1 row-start-1 -ml-2.5 justify-self-start lg:hidden`}
            aria-label="Open menu"
            aria-haspopup="dialog"
            onClick={() => menu.current?.showModal()}
          >
            <MenuIcon className={icon} />
          </button>

          <nav aria-label="Main" className="col-start-1 row-start-1 hidden lg:block">
            <ul role="list" className="flex gap-[clamp(18px,2.2vw,34px)]">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    // The gold underline grows from the centre on hover and stays on the current page.
                    className={`${navText} inline-block bg-[linear-gradient(var(--color-gold),var(--color-gold))] bg-[length:0_1px] bg-[position:50%_calc(100%-2px)] bg-no-repeat py-2 text-espresso-soft transition-[color,background-size] duration-300 hover:bg-[length:100%_1px] hover:text-espresso aria-[current=page]:bg-[length:100%_1px] aria-[current=page]:text-espresso`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Link href="/" className="col-start-2 row-start-1 block w-[136px] lg:w-[168px]" aria-label="SARAYA — home">
            <Image src="/images/logo-wordmark.png" alt="" width={857} height={232} priority className="h-auto w-full" />
          </Link>

          <div className="col-start-3 row-start-1 flex items-center gap-1.5 justify-self-end">
            <a
              className="hidden min-h-11 min-w-11 items-center justify-center text-espresso-soft hover:text-espresso lg:inline-flex"
              href={site.instagram.url}
              target="_blank"
              rel="noopener"
              aria-label="SARAYA on Instagram"
            >
              <InstagramIcon className={icon} />
            </a>
            <Link
              href="/bag"
              className={`${iconButton} relative -mr-2.5 gap-2 lg:mr-0 lg:pl-2.5`}
              aria-label={bagLabel}
              aria-current={pathname === "/bag" ? "page" : undefined}
            >
              <BagIcon className={icon} />
              <span className={`${navText} hidden lg:inline`} aria-hidden="true">
                Bag
              </span>
              {count > 0 && (
                <span
                  className="absolute top-1.5 right-0.5 h-[17px] min-w-[17px] rounded-full bg-espresso px-1 text-center text-[0.625rem] leading-[17px] font-bold text-ivory lg:static"
                  aria-hidden="true"
                >
                  {count}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile menu: native <dialog> gives focus trapping and Esc for free. Clicking the backdrop closes it. */}
      <dialog
        ref={menu}
        aria-label="Menu"
        onClick={(e) => e.target === menu.current && menu.current?.close()}
        className="drawer m-0 h-dvh max-h-none w-[min(420px,100%)] max-w-none border-0 bg-ivory p-0 text-espresso"
      >
        <div className="flex min-h-full flex-col px-(--gutter) pt-3 pb-8">
          <div className="flex h-[60px] items-center justify-between">
            <Image src="/images/logo-wordmark.png" alt="SARAYA" width={857} height={232} className="h-auto w-[120px]" />
            <button type="button" className={`${iconButton} -mr-2.5`} aria-label="Close menu" onClick={() => menu.current?.close()}>
              <CloseIcon className={icon} />
            </button>
          </div>
          <nav aria-label="Mobile">
            <ul role="list" className="mt-10 border-t border-line">
              {[...nav, { href: "/bag", label: count > 0 ? `Bag (${count})` : "Bag" }].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    className="block border-b border-line py-3.5 font-display text-[2rem] leading-[1.2] font-light aria-[current=page]:italic"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto grid gap-1 pt-10">
            {[
              { href: site.instagram.url, Icon: InstagramIcon, text: `@${site.instagram.handle}` },
              { href: whatsappUrl(), Icon: WhatsAppIcon, text: site.whatsapp.display },
            ].map(({ href, Icon, text }) => (
              <a key={href} href={href} target="_blank" rel="noopener" className="flex min-h-11 items-center gap-3 text-espresso-soft">
                <Icon className="size-[18px]" /> {text}
              </a>
            ))}
          </div>
        </div>
      </dialog>
    </>
  );
}
