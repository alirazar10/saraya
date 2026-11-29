# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

The website for **SARAYA**, a small, female-owned handmade jewellery brand based in Kabul. It is a boutique shop: visitors browse the catalogue, put pieces in a bag, and send the order to the business as a **WhatsApp message**. Payment is **cash on delivery** (`site.payment` in `lib/site.ts`, shown in the bag, product pages, footer and order message). There is no backend, database, CMS or payment gateway, so never add UI that implies online payment.

It is built with Next.js 16 (App Router, Turbopack), React 19 and TypeScript, with plain CSS (CSS Modules plus one global stylesheet). Every route is statically generated. The original one-page HTML site is kept in `_legacy/index.html` for reference only, and TypeScript and ESLint ignore it.

## Commands

```bash
npm run dev        # http://localhost:3000
npm run build      # production build; also type-checks and prerenders every route
npm start          # serve the production build
npm run lint       # eslint (flat config: next core-web-vitals + typescript)
npm run typecheck  # tsc --noEmit
```

There is no test suite. To verify a change, run `npm run build && npm run lint`. When checking visuals, look at a phone width (~390px) as well as desktop, because most visitors arrive from Instagram on their phones.

Set `NEXT_PUBLIC_SITE_URL` in production. Canonical URLs, the sitemap, the Open Graph image URL, the product JSON-LD, and the product links in WhatsApp order messages all use it, and it falls back to `http://localhost:3000`.

## Where content lives

- **`lib/catalog.ts` is the single source of truth for collections and products.** Pages and components only read from it, so never hardcode products anywhere else. It also holds the lookups (`getProduct`, `relatedProducts`, `collectionImage`, …) and the sort logic for the shop.
  - The current products are **sample listings** (`sample: true`, slugs `sample-*`), with placeholder names, prices and descriptions. A sample shows a "Sample listing" note, is set to `noindex`, and is left out of the sitemap.
  - Optional fields are optional on purpose. Do not invent product facts (materials, dimensions, stock, gemstones). If a field like `materials` is missing, the product page shows an "ask us" note instead.
  - Product images go in `public/` and are referenced as `images: [{ src, alt }]`, in portrait 4:5. With no image, `components/ui/Photo.tsx` renders a clearly marked placeholder. Never substitute generated jewellery pictures.
- **`lib/site.ts`** holds contact details (WhatsApp number, Instagram), the announcement-bar text (an empty string hides the bar), the currency (`AFN`, used for every price via `lib/format.ts`), the hero image, the optional Instagram grid images, and the nav links.
- **`lib/whatsapp.ts`** builds `wa.me` links and the text of the order and enquiry messages.
- **`app/about/page.tsx`** wraps story details only the owner can supply in `<Todo>` placeholders (founder's name, history). Keep them as placeholders until real content is given.

## Architecture

- **The bag (cart)** is `components/cart/CartProvider.tsx`, a client context wrapped around the whole app in `app/layout.tsx` and saved in `localStorage` (`saraya-bag-v1`).
  - It stores only `{ slug, option, quantity }`, and resolves product data from the catalogue on every render. Lines whose product no longer exists are dropped silently.
  - `ready` is false until the saved bag has been read, so components must render a loading state, not "empty", before that.
  - `/bag` (`components/cart/BagView.tsx`) turns the bag plus optional name, city and note into a WhatsApp message.
- **Server vs client components.** Pages are server components. Client components are limited to the interactive parts: `Header` (active link, mobile `<dialog>` menu, bag count), `ShopBrowser`, `PurchasePanel`, `ProductGallery`, `QuantityStepper`, `BagView`, `ContactForm` and `RevealObserver`.
- **Shop filtering and sorting** keep their state in the URL (`/shop?collection=rings&sort=price-asc`) through `useSearchParams`. That's why `ShopBrowser` sits inside `<Suspense>`, with the full grid as its server-rendered fallback.
- **Dynamic routes** `collections/[slug]` and `products/[slug]` use `generateStaticParams` with `dynamicParams = false`, so a new product needs no route work. They use Next 16's global `PageProps<"/route">` type, and their `params` are awaited Promises.
- **The Contact form** has no email backend. It also composes a WhatsApp message.

## Design system

- **Tokens** are on `:root` in `app/globals.css`. The brand palette (gold `#B88635`, champagne `#D4AF70`, ivory `#F7F0E5`, beige `#E5D5BF`, espresso `#493021`, white) is fixed by the brand brief. `--espresso-soft` is the colour for secondary text.
  - **Gold is for hairlines and the pendant motif only.** It's 2.9:1 on ivory, too low for text.
- **Fonts** come from `next/font` in `layout.tsx`: Cormorant Garamond for display and headings, Lato for body, labels and buttons. Google serves Lato without a Medium weight, so labels and buttons use 700 at small sizes. `body` sets `lining-nums`, because Cormorant's default old-style figures look wrong in prices.
- **Global classes** (`.btn`, `.btn-outline`, `.link`, `.eyebrow`, `.h1`/`.h2`/`.h3`, `.lede`, `.prose`, `.wrap`, `.section`, `.surface`, `.field`/`.input`, `.reveal`) are defined in `globals.css`. Buttons are square-edged on purpose: no pills, no heavy shadows or gradients.
- **The signature motif** is `components/ui/Pendant.tsx`, the necklace swash and marquise drop from the logo. It appears under page titles (`PageHeader`), in the hero, and as the active-filter marker in the shop. Keep it rare.
- **Logos.** `public/images/logo-wordmark.png` is a transparent cut-out of the wordmark from `logo-square.png`. Don't redesign the logo.
- **Scroll reveal.** Add `className="reveal"` and `RevealObserver` adds `.in` when the element enters the viewport. A MutationObserver also catches elements rendered later. An inline script sets `html.js` before paint, so content stays visible without JavaScript. `prefers-reduced-motion` turns motion off globally.

## Gotchas

- **Global class names inside CSS Modules.** Every class in a `*.module.css` file is renamed (hashed). To target a global class, write `.foo :global(.wrap)`; a bare `.wrap` there silently matches nothing.
- **`.reveal.in` overrides `transform`** (it sets `transform: none`). Don't put a transform on an element that also has `.reveal`; put it on a child instead.
- **Spelling.** Visible copy uses British spelling ("jewellery", "colour"). The Instagram handle `saraya_jewelry_` is spelled differently on purpose, so leave it as it is.
- **Environment.** Developed on Windows. The repo is github.com/alirazar10/saraya and is deployed on Vercel; set `NEXT_PUBLIC_SITE_URL` there.
