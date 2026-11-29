# SARAYA — handmade jewellery shop

The website for SARAYA, a handmade jewellery brand in Kabul. Visitors browse pieces, add them to a bag, and send the order to the shop on **WhatsApp**. Payment is **cash on delivery**.

- **Updating products and the homepage:** see **[docs/sanity-guide.md](docs/sanity-guide.md)**.
- **Developer notes** (architecture, conventions, gotchas): see [CLAUDE.md](CLAUDE.md).

---

## What's been built

### The shop
| Page | What it does |
|---|---|
| **Home** `/` | Hero photo, collections grid, brand story, featured pieces, values, and Instagram section |
| **Shop** `/shop` | All pieces, with collection filters and sorting kept in the address (so a link reproduces the view) |
| **Collections** `/collections`, `/collections/<name>` | One page per collection |
| **Product** `/products/<name>` | Photo gallery, price or "Price on request", availability, customer choice (e.g. ring size), quantity, Add to bag, Ask on WhatsApp, and materials/details/delivery sections |
| **Bag** `/bag` | Change quantities, enter name, phone and address, then **Send order on WhatsApp** |
| **About**, **Contact** | The brand story in SARAYA's own words, and a contact form that writes a WhatsApp message |
| **Admin** `/admin` | Owner-only list of orders, with status tabs (new → confirmed → making → ready → delivered / cancelled) |

The site also has a sitemap, search-engine and social-sharing metadata, product structured data, a custom 404 page, and a layout tuned for phones (most visitors arrive from Instagram).

### Two languages
English (`/en/…`) and Afghan Dari (`/fa/…`, right to left), switchable from the header. Old links without a language (e.g. `/shop`) redirect to the visitor's language. Products and collections can be translated in Sanity's **دری (Dari)** fields; anything not yet translated shows in English. Copy follows [docs/brand-voice.md](docs/brand-voice.md).

### How an order works
1. The customer fills the bag. Bag contents are saved in their browser.
2. On **Send order**, the server re-checks every line: the piece exists, the option is valid, the quantity is allowed, and the price comes from the catalogue, never the browser.
3. The order is saved in Supabase with a number such as **SAR-1001**.
4. WhatsApp opens with the order written out, ready to send to +93 780 924 906.
5. The owner sees the order in `/admin` and updates its status.

If saving the order fails, the customer can still send it on WhatsApp; it just won't have a number.

### Stock
- Pieces are **made to order** by default.
- A piece can be marked **in stock** with a count. Customers can't order more than that, and at 0 it shows as made to order again.
- The count is lowered by hand in Sanity after confirming an order.
- There is no "sold" state.

### Technology
| Part | Used for |
|---|---|
| **Next.js 16** (React 19, TypeScript) | The website |
| **Tailwind CSS v4** | Styling: brand colours (gold, champagne, ivory, beige, espresso), Cormorant Garamond headings, Lato text |
| **Sanity** (project `y28vdto3`) | Products, collections, homepage content. Editor at https://saraya.sanity.studio |
| **Supabase** | Orders database and admin sign-in, protected by row-level security |
| **Vercel** | Hosting |

### Content
- Products and photos from `saraya-content` were imported into Sanity: 24 pieces across Necklaces, Earrings, Rings, Bracelets and Sets.
- All are published.
- Product facts that weren't supplied, such as materials and sizes, were left empty rather than invented. The site shows "ask us" notes instead.

---

## Running it locally

```bash
npm install
npm run dev            # http://localhost:3000
```

- **Configuration:** copy `.env.example` to `.env.local` and fill in the values. Without Sanity keys the site shows sample pieces; without Supabase keys, orders aren't recorded.
- **Checks:** `npm run build`, `npm run lint` and `npm run typecheck`.
- **Editor:** `cd studio && npm install && npm run dev` opens it at http://localhost:3333.

### Making someone an admin
1. Create their user in Supabase → **Authentication → Users → Add user** (tick *Auto confirm*).
2. Run:

```bash
node --env-file=.env.local scripts/add-admin.mjs <email>
```

---

## Still to do

- [ ] Create the owner's Supabase user, then run the admin script above.
- [ ] Place a test order end to end and check it appears in `/admin`.
- [ ] Deploy to Vercel:
  - Add the variables from `.env.example`, with `NEXT_PUBLIC_SITE_URL` set to the real address. `DATABASE_URL` isn't needed there.
  - The Vercel **Hobby** plan doesn't allow commercial sites; use **Pro** or another host.
- [ ] Add the Sanity webhook and CORS origin. See [docs/sanity-guide.md §8](docs/sanity-guide.md#9-one-time-technical-setup-developer).
- [ ] Add materials and sizes to products where known.
