# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

The website for **SARAYA**, a small, female-owned handmade jewellery brand based in Kabul. Visitors browse the catalogue, put pieces in a bag, and send the order as a **WhatsApp message**. Payment is **cash on delivery** (`site.payment` in `messages/*.json`). There is no payment gateway, so never add UI that implies online payment.

Most pieces are **made to order**. A product can also be **in stock** with a count; at 0 it falls back to "Made to order". There is deliberately no "sold" state.

**Stack:** Next.js 16 (App Router, Turbopack), React 19 and TypeScript, styled with **Tailwind CSS v4** (via `@tailwindcss/postcss`; no `tailwind.config` file — the theme lives in `app/globals.css`).

- **Sanity** holds products, collections and homepage content. Its editor app lives in `studio/`.
- **Supabase** stores orders and handles the `/admin` login.

Both services are optional at runtime (see "Fallbacks" below). `_legacy/index.html` is the original one-page site, kept for reference only.

## Languages (next-intl)

The site is in **English and Afghan Dari** (`en`, `fa`). Every shop page lives under a language prefix: `/en/shop`, `/fa/shop`.

- **Routing:** `i18n/routing.ts` (locales, `isRtl`, BCP 47 tags). `proxy.ts` redirects paths without a prefix (old links like `/shop`) to the visitor's language: saved choice, then browser language, then English.
- **Navigation:** in site code, import `Link`, `usePathname`, `useRouter` from `@/i18n/navigation`, never `next/link` or `next/navigation`. They add the language prefix; `usePathname` returns the path without it.
- **UI text** lives in `messages/en.json` and `messages/fa.json` (same keys). Use `useTranslations` in components, `getTranslations` in async server code, and `t.rich(key, { em })` for headings with emphasised words. Code outside React (WhatsApp messages, prices, availability labels) imports the JSON and uses `createTranslator`; see `lib/whatsapp.ts` and `lib/format.ts`.
- **Static rendering:** every page and layout under `app/[locale]/` calls `setRequestLocale(locale)` before using translations. Without it the page silently becomes dynamic.
- **Copy rules:** all English and Dari copy follows `docs/brand-voice.md`. Dari must be natural **Afghan** Dari, not Iranian Persian or a word-for-word translation. The brand name in Dari is **سارایا**.
- **Right-to-left:** `/fa` pages render `<html dir="rtl">`. Use logical utilities (`ms-`/`me-`, `ps-`/`pe-`, `start-`/`end-`, `border-s`) rather than `ml-`/`left-`, so layouts mirror automatically. The `:lang(fa)` block in `globals.css` swaps the fonts to Vazirmatn, removes letter-spacing, uppercase and italics (they break Persian script), and enlarges small text. Wrap phone numbers and handles in `<bdi dir="ltr">`; give catalogue text that may fall back to English `dir="auto"`.
- **Sanity content:** English fields are the main version; each text field has an optional Dari twin (`nameFa`, `descriptionFa`, `variantFa`, …, plus `altFa` on photos and `announcementFa` in Site settings). `lib/catalog/sanity.ts` picks Dari where filled and falls back to English field by field, so every getter takes a `locale`. Slugs, prices, stock and photos are shared. Option **values** stay English, because they identify the choice in orders; `variant.labels` holds the translated labels.
- **Orders** are validated in the customer's language and the WhatsApp message is written in it, but the Supabase record stores English names and option values so the admin list reads consistently.
- **Admin** (`/admin`) is English-only and outside the language routes.

## Commands

```bash
npm run dev        # http://localhost:3000
npm run build      # production build; also type-checks
npm run lint       # eslint (flat config: next core-web-vitals + typescript)
npm run typecheck  # tsc --noEmit

cd studio && npm run dev      # Sanity Studio at http://localhost:3333 (needs studio/.env)
cd studio && npm run deploy   # publish the Studio to https://saraya.sanity.studio
cd studio && npm run typegen  # regenerate lib/catalog/sanity.types.ts after schema or query changes
```

There is no test suite. To verify a change, run `npm run build && npm run lint`, and check visuals at a phone width (~390px) as well as desktop, because most visitors arrive from Instagram on their phones.

Environment variables are listed in `.env.example` (website) and `studio/.env.example` (Studio).

## Where data lives

- **Catalogue: `lib/catalog/`.** Server code gets products only through `lib/catalog/index.ts` (`getCatalog`, `getProduct`, `productsIn`, `relatedProducts`, `getSiteContent`, …). That file is `server-only`.
  - Client components import `lib/catalog/types.ts` and `lib/catalog/utils.ts` (sorting, `isInStock`, `maxQuantity`, `availabilityLabel`) instead.
  - `getCatalog()` fetches the **whole** catalogue in one GROQ query, which is fine for a boutique-sized catalogue. It's deduped per request by React `cache`, and cached between requests by Next with tag `sanity` and a 300-second fallback revalidate.
  - `lib/catalog/sanity.ts` normalises Sanity's nulls into the same shapes as `lib/catalog/sample.ts`, so components never know which source they got.
  - Don't invent product facts (materials, dimensions, gemstones). Missing optional fields render an "ask us" note.
- **Sanity** project `y28vdto3`, dataset `production`. The ID is public and hard-coded as the Studio's default.
  - Schemas are in `studio/schemaTypes/`. To add a field, update the schema, the query and normalisation in `lib/catalog/sanity.ts`, and `lib/catalog/types.ts`, then run `npm run typegen` in `studio/`.
  - **Queries must be static strings wrapped in `defineQuery` (from `groq`)**, with no `${}` interpolation, so TypeGen can read them. TypeGen writes `lib/catalog/sanity.types.ts` (committed, generated: don't edit, excluded from lint) and overloads `client.fetch` so results are typed automatically.
  - Images are served from `cdn.sanity.io`, capped at 2400px in the query, and optimised by `next/image` (allowed in `next.config.ts`).
  - Publishing in Sanity triggers a webhook to `app/api/revalidate/route.ts`, which expires the `sanity` tag.
  - Product and collection pages pre-render the known slugs; new slugs render on first visit.
- **Orders: Supabase table `public.orders`**, created by `supabase/migrations/0001_orders.sql`. If you change the table, add a new migration file rather than editing the existing one.
  - `lib/orders/place.ts` re-validates every bag on the server: product exists, the option is valid, quantity is within `maxQuantity` (stock caps in-stock pieces), and prices come from the catalogue, never the browser. It then inserts the order with the **secret key** (`lib/supabase/admin.ts`, server-only, bypasses RLS) and returns the WhatsApp message with an order number `SAR-<number>`.
  - Recording is best-effort: if Supabase fails, the customer still gets the WhatsApp message, just without a number.
  - Stock is **not** decremented automatically. The owner lowers it in Sanity once an order is confirmed.
- **Order statuses** (`lib/orders/status.ts`) must match the `order_status` enum: new → confirmed → making → ready → delivered, or cancelled.
- **`lib/site.ts`** holds contact details, currency (`AFN`), nav links (with message keys) and *defaults* for the hero image and Instagram images. Translatable site text (announcement, payment method, location) is in `messages/*.json` under `site`. Sanity's "Site settings" document overrides the announcement, hero image and Instagram images.
- **`app/(site)/about/page.tsx`** uses the owner's own copy, word for word. Don't add facts the owner hasn't given (founder's name, dates, workshop details).

## Architecture

- **Routes.** `app/layout.tsx` only passes through. The real root layouts are `app/[locale]/layout.tsx` (sets `<html lang dir>`, fonts and the `NextIntlClientProvider`) and `app/admin/layout.tsx`. Shop pages live in `app/[locale]/(site)/`, whose layout renders `SiteChrome`: the announcement bar, header, footer and `CartProvider`, keyed by language. `app/[locale]/not-found.tsx` wraps itself in `SiteChrome`, because it renders outside the group; `app/[locale]/[...rest]` sends unknown paths to it.
- **Server Actions.** `app/actions.ts` holds the shop's actions (`getBagProducts`, `placeOrder`); `app/admin/actions.ts` holds sign-in, sign-out and `updateOrder`. Keep the actions thin, with the logic in `lib/`.
- **The bag.** `components/cart/CartProvider.tsx` saves only `{ slug, option, quantity }` in `localStorage` (`saraya-bag-v1`).
  - On load it fetches current product data through `getBagProducts` and drops pieces that no longer exist.
  - `count` is available immediately; `ready` stays false until the products have loaded.
  - `BagView` calls `placeOrder`, clears the bag, saves the result as `saraya-last-order` (so "Open WhatsApp again" works for 3 days), then navigates to `wa.me` in the same tab, so it is never blocked as a pop-up.
- **Admin.**
  - `proxy.ts` (Next 16's replacement for middleware) refreshes the Supabase session cookie on `/admin` and sends signed-out visitors to `/admin/login`. On every other page it runs the next-intl language routing.
  - The actual access check is `currentAdmin()` (signed in **and** listed in `public.admins`), and RLS enforces the same rule in the database.
  - The admin pages are `force-dynamic`.
- **Fallbacks.**
  - **No `NEXT_PUBLIC_SANITY_PROJECT_ID`:** the site uses the sample catalogue (`sample: true` products, kept out of the sitemap and search indexing).
  - **Sanity set but failing:** catalogue errors surface rather than silently showing samples. Site settings fall back to the `lib/site.ts` defaults.
  - **No Supabase keys:** orders are not recorded and `/admin/login` shows a "not connected" notice.
- **Shop filtering and sorting** keep their state in the URL (`?collection=…&sort=…`). `ShopBrowser` receives the catalogue as props and sits in `<Suspense>`.
- **Structured data for Google.** `lib/structured-data.tsx` builds the business details (`WebSite` + `JewelryStore`: name, سارایا, logo, Kabul, WhatsApp, Instagram, cash on delivery) shown on the homepage; product pages add `Product` data whose offer points to the same business. Only owner-given facts: no street address, opening hours or ratings until the owner supplies them.
- **Sharing previews.** `app/[locale]/(site)/products/[slug]/opengraph-image.tsx` draws each product's 1200×630 link preview (photo, name, price, wordmark) with `next/og`, using fonts and the logo from `assets/og/`. The renderer lays words out left to right and mis-measures joined Persian letters, so Dari text goes through `lib/og/shape-dari.ts` (pre-joined letter forms, words placed right to left). Other pages use `app/opengraph-image.jpg`. WhatsApp and Instagram cache a link's preview, so changes show only for links not shared before.
- **Floating WhatsApp button** (`components/layout/WhatsAppFloat.tsx`, rendered by `SiteChrome`) sits in the bottom end corner with a greeting from `nav.whatsappGreeting`. It's hidden on `/bag` and rises above the phone buy bar via `body[data-buy-bar] .wa-float` in `globals.css`.
- **The Contact form** composes a WhatsApp message; there's no email backend.
- **Homepage collections grid** uses uniform portrait 4:5 tiles: 2 columns on phones, 3 on wider screens. The product photos are shot portrait, so wide or landscape tiles crop off pendants. With an odd number of collections, a "Made to order" WhatsApp tile fills the gap.
- **Image crop and hotspot.** `toImage` in `lib/catalog/sanity.ts` applies the editor's crop as a CDN `rect` and turns the hotspot into `ProductImage.position`. Every `next/image` that renders catalogue images must pass `style={{ objectPosition: image.position }}`; `Photo` already does.
- **Docs:** `README.md` covers what's built and what's left to do. `docs/sanity-guide.md` is the editor how-to for the shop owner; update it when Studio fields change.

## Design system

- **Styling is Tailwind utilities in the components.** There are no CSS Modules. `app/globals.css` holds three things:
  - the `@theme` tokens
  - base element styles
  - a small set of shared component classes in `@layer components`, so utilities can still override them (e.g. `btn w-full`)
- **Theme tokens** (`@theme` in `globals.css`):
  - Brand colours: `gold`, `champagne`, `ivory`, `beige`, `espresso`.
  - Derived colours: `espresso-soft` (secondary text), `espresso-deep`, `sand` (placeholders), `line`/`line-strong` (hairlines), `danger`, `success`.
  - Fonts: `font-display` (Cormorant Garamond) and `font-body` (Lato).
  - **Gold is for hairlines and the pendant motif only.** It's 2.9:1 on ivory, too low for text.
  - **Contrast:** text must be at least 4.5:1 against its background; the brand aims higher. `espresso` is 10.7:1 on ivory, `espresso-soft` 7.7:1 on ivory and 6.1:1 on beige. Don't lighten text with opacity, or with `champagne`/`gold`/`beige`. Check any new text colour or background pairing before using it.
- **Layout variables** on `:root`: `--gutter`, `--wrap`, `--section` and `--header-h`. Use them as `px-(--gutter)`, `py-(--section)` and so on. Layout breakpoints that aren't Tailwind defaults use `min-[900px]:` / `min-[800px]:`.
- **Shared classes** in `globals.css`:
  - `wrap`, `section`
  - `h1`/`h2`/`h3`, `lede`, `copy` (paragraph styles for long text), `eyebrow`
  - `btn`, `btn-outline`, `link` (gold-underlined text link)
  - `field`, `input`
  - `reveal`, `accordion`, `drawer`, and the `pendant-*` animation hooks

  Buttons are square-edged on purpose: no pills, no heavy shadows or gradients.
- **Fonts** come from `next/font` in `lib/fonts.ts`, which exposes `--font-cormorant`, `--font-lato` and `--font-vazirmatn` (Dari) for the theme. Google serves Lato without a Medium weight, so labels and buttons use 700 at small sizes. `body` sets `lining-nums`.
- **The signature motif** is `components/ui/Pendant.tsx`, the necklace swash and drop from the logo. It appears under page titles, in the hero, and as the active-filter marker in the shop. Keep it rare.
- **Photos.** `components/ui/Photo.tsx` defaults to 4:5 and shows a clearly marked placeholder without a photo. Never substitute generated jewellery images. Its hover zoom responds to a parent with the `group` class.
- **Logos.** `public/images/logo-wordmark.png` is a transparent cut-out of the wordmark from `logo-square.png`. Don't redesign the logo.
- **Scroll reveal.** Add `className="reveal"`. An inline script sets `html.js`, so content stays visible without JavaScript, and `prefers-reduced-motion` disables motion.

## Gotchas

- **Conflicting Tailwind display utilities.** Two plain utilities for the same property (e.g. `hidden` and `inline-flex`) resolve by Tailwind's internal order, not class order. Put the default in one place and change it with a breakpoint variant (`hidden lg:inline-flex`).
- **Don't put data URLs or escaped quotes in arbitrary classes** (`bg-[url("data:…")]`). Tailwind generates invalid CSS from them and the whole stylesheet fails. Add a class in `globals.css` instead.
- **Dropdowns use `components/ui/Select.tsx`** (an ARIA listbox styled to the brand), not a native `<select>`, whose open menu can't be styled.
- **`.reveal.in` sets `transform: none`.** Put transforms (rotate, translate) on a child, not on the element that has `.reveal`.
- **Folders starting with `_` under `app/` are private** and are not routed.
- **Next 16 API changes.** `revalidateTag` needs a second argument (`{ expire: 0 }` from webhooks); `cookies()` and `params` are async; middleware is named `proxy.ts`.
- **Sanity's free plan datasets are public.** Never store customer data in Sanity; it belongs in Supabase.
- **Spelling.** Visible copy uses British spelling ("jewellery"). The Instagram handle `saraya_jewelry_` is spelled differently on purpose.
- **Environment.** Developed on Windows. Repo: github.com/alirazar10/saraya. Hosting: Vercel (the Hobby plan is non-commercial; a shop needs Pro, or another host).

## Setup (one-time, needs the owner's accounts)

1. **Sanity**
   - Create a project at sanity.io/manage, then add `studio/.env` with its ID.
   - In `studio/`, run `npm install`, `npx sanity login`, then `npm run deploy` to publish the Studio.
   - Optionally seed the collections and settings: `npx sanity dataset import seed/collections.ndjson production`.
   - In the project's API settings, add the site URL under **CORS origins**.
   - Add a **webhook**: POST to `https://<site>/api/revalidate?secret=<SANITY_REVALIDATE_SECRET>`, triggered on create, update and delete.
2. **Supabase**
   - Create a project, then run `supabase/migrations/0001_orders.sql` in the SQL editor.
   - Create the owner's user under Authentication → Users, then run `insert into public.admins (user_id) select id from auth.users where email = '<owner email>';`.
3. **Vercel:** add every variable from `.env.example`, then redeploy.
