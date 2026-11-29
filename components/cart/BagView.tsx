"use client";

import Link from "next/link";
import { useState, useSyncExternalStore, useTransition } from "react";
import { placeOrder } from "@/app/actions";
import QuantityStepper from "@/components/product/QuantityStepper";
import Photo from "@/components/ui/Photo";
import { WhatsAppIcon } from "@/components/ui/icons";
import { availabilityLabel, maxQuantity } from "@/lib/catalog/utils";
import { formatPrice } from "@/lib/format";
import { site } from "@/lib/site";
import { useCart } from "./CartProvider";

/** The last order sent from this browser, so a visitor returning from WhatsApp can resend it. */
type LastOrder = { reference: string | null; whatsappUrl: string; at: number };
const LAST_ORDER_KEY = "saraya-last-order";

const readLastOrder = (): LastOrder | null => {
  try {
    const raw = window.localStorage.getItem(LAST_ORDER_KEY);
    const order = raw ? (JSON.parse(raw) as LastOrder) : null;
    // Only offer "send again" for a few days.
    return order && Date.now() - order.at < 1000 * 60 * 60 * 24 * 3 ? order : null;
  } catch {
    return null;
  }
};
// Read once per page load; the value only changes right before we navigate away to WhatsApp.
let lastOrderSnapshot: LastOrder | null | undefined;
const subscribeNoop = () => () => {};
const getLastOrder = () => (lastOrderSnapshot === undefined ? (lastOrderSnapshot = readLastOrder()) : lastOrderSnapshot);

// Small underlined text buttons ("Remove", "Clear bag")
const textButton =
  "min-h-11 text-xs tracking-[0.14em] text-espresso-soft uppercase underline underline-offset-4 hover:text-espresso";

export default function BagView() {
  const { lines, ready, setQuantity, remove, clear } = useCart();
  const [contact, setContact] = useState({ name: "", address: "", note: "" });
  const [error, setError] = useState<string | null>(null);
  const [sending, startSending] = useTransition();
  const lastOrder = useSyncExternalStore(subscribeNoop, getLastOrder, () => null);

  const allPriced = lines.every((l) => l.product.price !== null);
  const subtotal = lines.reduce((sum, l) => sum + (l.product.price ?? 0) * l.quantity, 0);

  const send = () => {
    setError(null);
    startSending(async () => {
      try {
        const result = await placeOrder({
          lines: lines.map((l) => ({ slug: l.slug, option: l.option, quantity: l.quantity })),
          contact,
        });
        if (!result.ok) {
          setError(result.error);
          return;
        }
        try {
          const saved: LastOrder = { reference: result.reference, whatsappUrl: result.whatsappUrl, at: Date.now() };
          window.localStorage.setItem(LAST_ORDER_KEY, JSON.stringify(saved));
        } catch {
          // Not critical — only used to offer "send again".
        }
        clear();
        // Same-tab navigation is never blocked as a pop-up; on phones it opens the WhatsApp app.
        window.location.href = result.whatsappUrl;
      } catch {
        setError("Something went wrong sending your order. Please try again, or message us on WhatsApp directly.");
      }
    });
  };

  return (
    <div className={"wrap section"}>
      <h1 className="h2 mb-[clamp(28px,4vw,48px)]">Your bag</h1>

      {!ready ? (
        <div className="grid gap-4" role="status">
          <span className="block h-32 animate-[shimmer_1.4s_linear_infinite] bg-[linear-gradient(90deg,var(--color-sand),var(--color-beige),var(--color-sand))] bg-size-[200%_100%]" />
          <span className="block h-32 animate-[shimmer_1.4s_linear_infinite] bg-[linear-gradient(90deg,var(--color-sand),var(--color-beige),var(--color-sand))] bg-size-[200%_100%]" />
          <span className="sr-only">Loading your bag…</span>
        </div>
      ) : lines.length === 0 ? (
        <div className="grid justify-items-start gap-6 pt-6 pb-12 [&_strong]:font-bold [&_strong]:text-espresso">
          {lastOrder ? (
            <>
              <p className="lede">
                {lastOrder.reference ? (
                  <>
                    Your order <strong>{lastOrder.reference}</strong> is ready to send on WhatsApp.
                  </>
                ) : (
                  <>Your order is ready to send on WhatsApp.</>
                )}{" "}
                Once you send the message, we&apos;ll reply to confirm.
              </p>
              <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
                <a href={lastOrder.whatsappUrl} className="btn">
                  <WhatsAppIcon /> Open WhatsApp again
                </a>
                <Link href="/shop" className="link">
                  Continue browsing
                </Link>
              </div>
            </>
          ) : (
            <>
              <p className="lede">Your bag is empty.</p>
              <Link href="/shop" className="btn">
                Browse the shop
              </Link>
            </>
          )}
        </div>
      ) : (
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(320px,1fr)] lg:items-start lg:gap-[clamp(40px,6vw,88px)]">
          <section aria-label="Items in your bag">
            <ul role="list" className="border-t border-line">
              {lines.map((l) => (
                <li key={l.key} className="grid grid-cols-[88px_1fr_auto] gap-x-5 gap-y-4 border-b border-line py-5 lg:grid-cols-[112px_1fr_auto]">
                  <Link href={`/products/${l.product.slug}`} className="block" tabIndex={-1} aria-hidden="true">
                    <Photo image={l.product.images[0]} sizes="120px" label="" />
                  </Link>
                  <div className="grid content-start gap-0.5">
                    <h2 className="font-display text-[1.35rem] leading-[1.2] font-medium [&_a:hover]:underline [&_a:hover]:decoration-gold [&_a:hover]:underline-offset-4">
                      <Link href={`/products/${l.product.slug}`}>{l.product.name}</Link>
                    </h2>
                    {l.option && l.product.variant && (
                      <p className="text-sm text-espresso-soft">
                        {l.product.variant.name}: {l.option}
                      </p>
                    )}
                    <p className="text-sm text-espresso-soft">
                      {formatPrice(l.product.price)} · {availabilityLabel(l.product)}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-x-[18px] gap-y-2">
                      <QuantityStepper
                        size="small"
                        value={l.quantity}
                        max={maxQuantity(l.product)}
                        label={`Quantity of ${l.product.name}`}
                        onChange={(n) => setQuantity(l.key, n)}
                      />
                      <button type="button" className={textButton} onClick={() => remove(l.key)}>
                        Remove<span className="sr-only"> {l.product.name}</span>
                      </button>
                    </div>
                  </div>
                  <p className="text-[0.95rem] whitespace-nowrap">
                    {l.product.price === null ? "—" : formatPrice(l.product.price * l.quantity)}
                  </p>
                </li>
              ))}
            </ul>
            <button type="button" className={`${textButton} mt-2`} onClick={clear}>
              Clear bag
            </button>
          </section>

          <aside className="grid content-start gap-[18px] border border-line bg-white p-[clamp(24px,3vw,36px)] lg:sticky lg:top-[calc(var(--header-h)+24px)]" aria-labelledby="summary-title">
            <h2 id="summary-title" className="h3">
              Order summary
            </h2>
            <dl className="flex items-baseline justify-between border-y border-line py-4">
              <dt className="eyebrow text-espresso">{allPriced ? "Total" : "Total for priced items"}</dt>
              <dd className="font-display text-[1.6rem]">{formatPrice(subtotal)}</dd>
            </dl>
            {!allPriced && <p className="text-[0.85rem] text-espresso-soft">Some pieces are priced on request — we&apos;ll confirm the total.</p>}
            <dl className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
              <dt className="eyebrow text-espresso">Payment</dt>
              <dd className="text-[0.95rem]">{site.payment}</dd>
            </dl>

            <form
              className="grid gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
            >
              <p className="text-[0.85rem] text-espresso-soft">Optional — helps us reply faster.</p>
              <div className="field">
                <label htmlFor="bag-name">Your name</label>
                <input
                  id="bag-name"
                  className="input"
                  autoComplete="name"
                  maxLength={120}
                  value={contact.name}
                  onChange={(e) => setContact({ ...contact, name: e.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="bag-address">Delivery address</label>
                <textarea
                  id="bag-address"
                  className="input min-h-[84px]!"
                  rows={2}
                  autoComplete="street-address"
                  maxLength={300}
                  placeholder="Street, area and city"
                  value={contact.address}
                  onChange={(e) => setContact({ ...contact, address: e.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="bag-note">Note</label>
                <textarea
                  id="bag-note"
                  className="input"
                  maxLength={1000}
                  placeholder="Sizes, gift wrapping, questions…"
                  value={contact.note}
                  onChange={(e) => setContact({ ...contact, note: e.target.value })}
                />
              </div>
              {error && (
                <p className="border-l-2 border-danger bg-danger-soft px-3.5 py-3 text-[0.9rem] text-danger" role="alert">
                  {error}
                </p>
              )}
              <button type="submit" className="btn w-full" disabled={sending} aria-busy={sending}>
                <WhatsAppIcon /> {sending ? "Preparing your order…" : "Send order on WhatsApp"}
              </button>
            </form>

            <p className="text-[0.85rem] text-espresso-soft">
              Nothing is paid online. Your order opens as a WhatsApp message to SARAYA; we&apos;ll
              reply to confirm availability and delivery, and you pay in cash when your order arrives.
            </p>
          </aside>
        </div>
      )}
    </div>
  );
}
