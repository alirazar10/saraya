"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { BagIcon, CloseIcon, InstagramIcon, MenuIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { nav, site } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";

// usePathname from next-intl returns the path without the language prefix ("/shop", not "/fa/shop").
const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

const icon = "size-[22px]";
const iconButton = "inline-flex min-h-11 min-w-11 items-center justify-center";
// Small spaced capitals used by the desktop nav and the "Bag" label (letter-spacing is removed in Dari)
const navText = "text-[0.6875rem] font-bold tracking-[0.2em] uppercase";

/**
 * Link to the same page in the other language, labelled in that language ("فارسی" on English pages).
 * `short` uses the compact label on phones, where the header has little room ("EN" on Dari pages).
 */
function LanguageSwitch({ className = "", short = false }: { className?: string; short?: boolean }) {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const other = routing.locales.find((l) => l !== locale) ?? routing.defaultLocale;
  return (
    <Link
      href={pathname}
      locale={other}
      hrefLang={other}
      lang={other}
      className={className}
      aria-label={`${t("language")}: ${t("switchTo")}`}
    >
      {short ? (
        <>
          <span className="lg:hidden">{t("switchToShort")}</span>
          <span className="hidden lg:inline">{t("switchTo")}</span>
        </>
      ) : (
        t("switchTo")
      )}
    </Link>
  );
}

export default function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const { count } = useCart();
  const menu = useRef<HTMLDialogElement>(null);

  // Close the mobile menu after navigating.
  useEffect(() => {
    menu.current?.close();
  }, [pathname]);

  const bagLabel = count > 0 ? t("bagWithCount", { count }) : t("bag");

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-ivory/95 backdrop-blur-md">
        <div className="wrap grid h-(--header-h) grid-cols-[1fr_auto_1fr] items-center gap-6">
          <button
            type="button"
            className={`${iconButton} col-start-1 row-start-1 -ms-2.5 justify-self-start lg:hidden`}
            aria-label={t("openMenu")}
            aria-haspopup="dialog"
            onClick={() => menu.current?.showModal()}
          >
            <MenuIcon className={icon} />
          </button>

          <nav aria-label={t("main")} className="col-start-1 row-start-1 hidden lg:block">
            <ul role="list" className="flex gap-[clamp(18px,2.2vw,34px)]">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    // The gold underline grows from the centre on hover and stays on the current page.
                    className={`${navText} inline-block bg-[linear-gradient(var(--color-gold),var(--color-gold))] bg-[length:0_1px] bg-[position:50%_calc(100%-2px)] bg-no-repeat py-2 text-espresso-soft transition-[color,background-size] duration-300 hover:bg-[length:100%_1px] hover:text-espresso aria-[current=page]:bg-[length:100%_1px] aria-[current=page]:text-espresso`}
                  >
                    {t(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Link href="/" className="col-start-2 row-start-1 block w-[136px] lg:w-[168px]" aria-label={t("homeLink")}>
            <Image src="/images/logo-wordmark.png" alt="" width={857} height={232} priority className="h-auto w-full" />
          </Link>

          <div className="col-start-3 row-start-1 flex items-center gap-1.5 justify-self-end">
            {/* Visible on phones too: a Dari speaker landing on the English site should find it without the menu. */}
            <LanguageSwitch
              short
              className={`${navText} inline-flex min-h-11 min-w-11 items-center justify-center px-1.5 text-espresso hover:text-espresso lg:px-2 lg:text-espresso-soft`}
            />
            <a
              className="hidden min-h-11 min-w-11 items-center justify-center text-espresso-soft hover:text-espresso lg:inline-flex"
              href={site.instagram.url}
              target="_blank"
              rel="noopener"
              aria-label={t("instagram")}
            >
              <InstagramIcon className={icon} />
            </a>
            <Link
              href="/bag"
              className={`${iconButton} relative -me-2.5 gap-2 lg:me-0 lg:ps-2.5`}
              aria-label={bagLabel}
              aria-current={pathname === "/bag" ? "page" : undefined}
            >
              <BagIcon className={icon} />
              <span className={`${navText} hidden lg:inline`} aria-hidden="true">
                {t("bag")}
              </span>
              {count > 0 && (
                <span
                  className="absolute end-0.5 top-1.5 h-[17px] min-w-[17px] rounded-full bg-espresso px-1 text-center text-[0.625rem] leading-[17px] font-bold text-ivory lg:static"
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
        aria-label={t("menu")}
        onClick={(e) => e.target === menu.current && menu.current?.close()}
        className="drawer m-0 h-dvh max-h-none w-[min(420px,100%)] max-w-none border-0 bg-ivory p-0 text-espresso"
      >
        <div className="flex min-h-full flex-col px-(--gutter) pt-3 pb-8">
          <div className="flex h-[60px] items-center justify-between">
            <Image src="/images/logo-wordmark.png" alt="SARAYA" width={857} height={232} className="h-auto w-[120px]" />
            <button type="button" className={`${iconButton} -me-2.5`} aria-label={t("closeMenu")} onClick={() => menu.current?.close()}>
              <CloseIcon className={icon} />
            </button>
          </div>
          <nav aria-label={t("mobile")}>
            <ul role="list" className="mt-10 border-t border-line">
              {[...nav.map((n) => ({ href: n.href, label: t(n.key) })), { href: "/bag", label: count > 0 ? t("bagMenu", { count }) : t("bag") }].map(
                (item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(pathname, item.href) ? "page" : undefined}
                      className="block border-b border-line py-3.5 font-display text-[2rem] leading-[1.2] font-light aria-[current=page]:italic"
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>
          <div className="mt-auto grid gap-1 pt-10">
            <LanguageSwitch className="flex min-h-11 items-center font-bold text-espresso" />
            {[
              { href: site.instagram.url, Icon: InstagramIcon, text: `@${site.instagram.handle}` },
              { href: whatsappUrl(), Icon: WhatsAppIcon, text: site.whatsapp.display },
            ].map(({ href, Icon, text }) => (
              <a key={href} href={href} target="_blank" rel="noopener" className="flex min-h-11 items-center gap-3 text-espresso-soft">
                <Icon className="size-[18px]" /> <bdi dir="ltr">{text}</bdi>
              </a>
            ))}
          </div>
        </div>
      </dialog>
    </>
  );
}
