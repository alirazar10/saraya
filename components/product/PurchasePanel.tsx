"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { MAX_QUANTITY, useCart } from "@/components/cart/CartProvider";
import { WhatsAppIcon } from "@/components/ui/icons";
import type { Product } from "@/lib/catalog";
import { productEnquiry, whatsappUrl } from "@/lib/whatsapp";
import QuantityStepper from "./QuantityStepper";
import styles from "./PurchasePanel.module.css";

export default function PurchasePanel({ product, siteUrl }: { product: Product; siteUrl: string }) {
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
    add(product.slug, quantity, option);
    setAdded(true);
  };

  return (
    <div className={styles.panel}>
      {product.variant && (
        <fieldset className={styles.options} aria-describedby={missingOption ? `${optionId}-err` : undefined}>
          <legend className="eyebrow">{product.variant.name}</legend>
          <div className={styles.optionList}>
            {product.variant.options.map((o) => (
              <label key={o} className={styles.option}>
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
                />
                <span>{o}</span>
              </label>
            ))}
          </div>
          {missingOption && (
            <p id={`${optionId}-err`} className={styles.error} role="alert">
              Choose a {product.variant.name.toLowerCase()} to add this piece to your bag.
            </p>
          )}
        </fieldset>
      )}

      <div className={styles.buy}>
        <QuantityStepper value={quantity} max={MAX_QUANTITY} onChange={(n) => {
            setQuantity(n);
            setAdded(false);
          }} label="Quantity" />
        <button type="button" className="btn" onClick={onAdd}>
          Add to bag
        </button>
      </div>

      <p className={styles.status} role="status">
        {added && (
          <>
            Added to your bag. <Link href="/bag">View bag</Link>
          </>
        )}
      </p>

      <a
        className={`btn btn-outline btn-block ${styles.whatsapp}`}
        href={whatsappUrl(productEnquiry(product, siteUrl, option))}
        target="_blank"
        rel="noopener"
      >
        <WhatsAppIcon /> Ask about this piece
      </a>
    </div>
  );
}
