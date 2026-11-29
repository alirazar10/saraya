"use client";

import Link from "next/link";
import { useState } from "react";
import QuantityStepper from "@/components/product/QuantityStepper";
import Photo from "@/components/ui/Photo";
import { WhatsAppIcon } from "@/components/ui/icons";
import { formatPrice } from "@/lib/format";
import { site } from "@/lib/site";
import { orderMessage, whatsappUrl } from "@/lib/whatsapp";
import { MAX_QUANTITY, useCart } from "./CartProvider";
import styles from "./BagView.module.css";

export default function BagView({ siteUrl }: { siteUrl: string }) {
  const { lines, ready, setQuantity, remove, clear } = useCart();
  const [contact, setContact] = useState({ name: "", city: "", note: "" });

  const allPriced = lines.every((l) => l.product.price !== null);
  const subtotal = lines.reduce((sum, l) => sum + (l.product.price ?? 0) * l.quantity, 0);
  const message = orderMessage(lines, contact, siteUrl);

  return (
    <div className={`wrap section ${styles.page}`}>
      <h1 className="h2">Your bag</h1>

      {!ready ? (
        <div className={styles.loading} role="status">
          <span className={styles.skeleton} />
          <span className={styles.skeleton} />
          <span className="sr-only">Loading your bag…</span>
        </div>
      ) : lines.length === 0 ? (
        <div className={styles.empty}>
          <p className="lede">Your bag is empty.</p>
          <Link href="/shop" className="btn">
            Browse the shop
          </Link>
        </div>
      ) : (
        <div className={styles.layout}>
          <section aria-label="Items in your bag">
            <ul role="list" className={styles.lines}>
              {lines.map((l) => (
                <li key={l.key} className={styles.line}>
                  <Link href={`/products/${l.product.slug}`} className={styles.thumb} tabIndex={-1} aria-hidden="true">
                    <Photo image={l.product.images[0]} sizes="120px" label="" />
                  </Link>
                  <div className={styles.lineInfo}>
                    <h2 className={styles.name}>
                      <Link href={`/products/${l.product.slug}`}>{l.product.name}</Link>
                    </h2>
                    {l.option && l.product.variant && (
                      <p className={styles.option}>
                        {l.product.variant.name}: {l.option}
                      </p>
                    )}
                    <p className={styles.unit}>{formatPrice(l.product.price)}</p>
                    <div className={styles.controls}>
                      <QuantityStepper
                        size="small"
                        value={l.quantity}
                        max={MAX_QUANTITY}
                        label={`Quantity of ${l.product.name}`}
                        onChange={(n) => setQuantity(l.key, n)}
                      />
                      <button type="button" className={styles.remove} onClick={() => remove(l.key)}>
                        Remove<span className="sr-only"> {l.product.name}</span>
                      </button>
                    </div>
                  </div>
                  <p className={styles.lineTotal}>
                    {l.product.price === null ? "—" : formatPrice(l.product.price * l.quantity)}
                  </p>
                </li>
              ))}
            </ul>
            <button type="button" className={styles.clear} onClick={clear}>
              Clear bag
            </button>
          </section>

          <aside className={styles.summary} aria-labelledby="summary-title">
            <h2 id="summary-title" className="h3">
              Order summary
            </h2>
            <dl className={styles.totals}>
              <dt>{allPriced ? "Total" : "Total for priced items"}</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </dl>
            {!allPriced && <p className={styles.small}>Some pieces are priced on request — we&apos;ll confirm the total.</p>}
            <dl className={styles.payment}>
              <dt>Payment</dt>
              <dd>{site.payment}</dd>
            </dl>

            <form
              className={styles.form}
              onSubmit={(e) => {
                e.preventDefault();
                window.open(whatsappUrl(message), "_blank", "noopener");
              }}
            >
              <p className={styles.small}>Optional — helps us reply faster.</p>
              <div className="field">
                <label htmlFor="bag-name">Your name</label>
                <input
                  id="bag-name"
                  className="input"
                  autoComplete="name"
                  value={contact.name}
                  onChange={(e) => setContact({ ...contact, name: e.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="bag-city">Delivery city</label>
                <input
                  id="bag-city"
                  className="input"
                  autoComplete="address-level2"
                  value={contact.city}
                  onChange={(e) => setContact({ ...contact, city: e.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="bag-note">Note</label>
                <textarea
                  id="bag-note"
                  className="input"
                  placeholder="Sizes, gift wrapping, questions…"
                  value={contact.note}
                  onChange={(e) => setContact({ ...contact, note: e.target.value })}
                />
              </div>
              <button type="submit" className="btn btn-block">
                <WhatsAppIcon /> Send order on WhatsApp
              </button>
            </form>

            <p className={styles.small}>
              Nothing is paid online. Your order opens as a WhatsApp message to SARAYA; we&apos;ll reply to confirm
              availability and delivery, and you pay in cash when your order arrives.
            </p>

            <details className={styles.preview}>
              <summary>Preview your message</summary>
              <pre>{message}</pre>
            </details>
          </aside>
        </div>
      )}
    </div>
  );
}
