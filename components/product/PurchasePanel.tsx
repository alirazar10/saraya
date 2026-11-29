"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import type { Product } from "@/lib/catalog/types";
import { maxQuantity } from "@/lib/catalog/utils";
import { formatPrice } from "@/lib/format";
import { productEnquiry, whatsappUrl } from "@/lib/whatsapp";
import QuantityStepper from "./QuantityStepper";

export default function PurchasePanel({ product, siteUrl }: { product: Product; siteUrl: string }) {
  const t = useTranslations("product");
  const locale = useLocale() as Locale;
  const { add } = useCart();
  const [option, setOption] = useState<string | undefined>(undefined);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [missingOption, setMissingOption] = useState(false);
  const optionId = useId();
  const optionsRef = useRef<HTMLFieldSetElement>(null);
  const buyRow = useRef<HTMLDivElement>(null);
  // Phones: a bar fixed to the bottom of the screen whenever the main "Add to bag" button is out of view.
  const [showBar, setShowBar] = useState(false);

  useEffect(() => {
    const el = buyRow.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setShowBar(!entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Leave room at the bottom of the page so the bar never covers the footer (styles in globals.css).
  useEffect(() => {
    document.body.toggleAttribute("data-buy-bar", showBar);
    return () => document.body.removeAttribute("data-buy-bar");
  }, [showBar]);

  const needsOption = !!product.variant && !option;

  const onAdd = () => {
    if (needsOption) {
      setMissingOption(true);
      // From the bottom bar the choice may be off screen: bring it into view.
      optionsRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    add(product, quantity, option);
    setAdded(true);
  };

  return (
    <div className="grid gap-[18px]">
      {product.variant && (
        <fieldset ref={optionsRef} className="min-w-0 scroll-mt-[calc(var(--header-h)+16px)]" aria-describedby={missingOption ? `${optionId}-err` : undefined}>
          <legend className="eyebrow mb-3">{product.variant.name}</legend>
          <div className="flex flex-wrap gap-2">
            {product.variant.options.map((o, i) => (
              <label key={o} className="relative">
                <input
                  type="radio"
                  name={optionId}
                  value={o}
                  checked={option === o}
                  onChange={() => {
                    setOption(o);
                    setMissingOption(false);
                    setAdded(false);
                  }}
                  className="peer absolute inset-0 m-0 cursor-pointer opacity-0"
                />
                <span className="inline-flex min-h-11 min-w-14 items-center justify-center border border-line-strong px-4 text-[0.9rem] transition-colors peer-hover:border-espresso peer-checked:border-espresso peer-checked:bg-espresso peer-checked:text-ivory peer-focus-visible:outline-2 peer-focus-visible:outline-offset-[3px] peer-focus-visible:outline-espresso">
                  {product.variant?.labels?.[i] ?? o}
                </span>
              </label>
            ))}
          </div>
          {missingOption && (
            <p id={`${optionId}-err`} className="mt-2.5 text-sm text-danger" role="alert">
              {t("chooseOption", {
                option: locale === "en" ? product.variant.name.toLowerCase() : product.variant.name,
              })}
            </p>
          )}
        </fieldset>
      )}

      <div ref={buyRow} className="grid grid-cols-[auto_1fr] gap-2.5">
        <QuantityStepper
          value={quantity}
          max={maxQuantity(product)}
          onChange={(n) => {
            setQuantity(n);
            setAdded(false);
          }}
          label={t("quantity")}
        />
        <button type="button" className="btn" onClick={onAdd}>
          {t("addToBag")}
        </button>
      </div>

      <p className="-mt-1.5 min-h-[1.7em] text-[0.9rem] text-espresso-soft" role="status">
        {added && (
          <>
            {t("added")}{" "}
            <Link href="/bag" className="text-espresso underline decoration-gold underline-offset-4">
              {t("viewBag")}
            </Link>
          </>
        )}
      </p>

      <a
        className="btn btn-outline -mt-1.5 w-full"
        href={whatsappUrl(productEnquiry(product, siteUrl, option, locale))}
        target="_blank"
        rel="noopener"
      >
        <WhatsAppIcon /> {t("ask")}
      </a>

      {/* Phones only. aria-hidden while off screen; the main controls above stay the accessible route. */}
      <div
        className={`fixed inset-x-0 bottom-0 z-30 border-t border-line bg-ivory/95 px-(--gutter) pt-3 pb-[max(12px,env(safe-area-inset-bottom))] backdrop-blur-md transition-transform duration-300 ease-soft min-[900px]:hidden ${
          showBar ? "translate-y-0" : "pointer-events-none translate-y-full"
        }`}
        aria-hidden={!showBar}
        inert={!showBar}
      >
        <div className="flex items-center gap-4">
          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-[1.1rem] leading-tight">{product.name}</p>
            <p className="text-[0.85rem] text-espresso-soft">{formatPrice(product.price, locale)}</p>
          </div>
          {added ? (
            <Link href="/bag" className="btn btn-outline min-h-12 shrink-0 px-6">
              {t("viewBag")}
            </Link>
          ) : (
            <button type="button" className="btn min-h-12 shrink-0 px-6" onClick={onAdd}>
              {t("addToBag")}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
