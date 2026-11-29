"use client";

import { useLocale, useTranslations } from "next-intl";
import { useId, useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import type { Product } from "@/lib/catalog/types";
import { maxQuantity } from "@/lib/catalog/utils";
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

  const needsOption = !!product.variant && !option;

  const onAdd = () => {
    if (needsOption) {
      setMissingOption(true);
      return;
    }
    add(product, quantity, option);
    setAdded(true);
  };

  return (
    <div className="grid gap-[18px]">
      {product.variant && (
        <fieldset className="min-w-0" aria-describedby={missingOption ? `${optionId}-err` : undefined}>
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

      <div className="grid grid-cols-[auto_1fr] gap-2.5">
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
    </div>
  );
}
