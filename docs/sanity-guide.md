# How to update the SARAYA shop (Sanity)

This guide is for whoever updates the shop: adding pieces, changing prices, and editing the homepage. You don't need to code.

Orders are **not** in Sanity. They're on the site at **/admin**.

---

## 1. Open the editor

- **Online:** go to **https://saraya.sanity.studio** and sign in with the shop's Sanity account.
- **On the developer's computer:** run `cd studio && npm run dev`, then open http://localhost:3333.

Both edit the same content.

The menu on the left has three sections:

| Section | What it's for |
|---|---|
| **Products** | Every piece in the shop |
| **Collections** | Groups of pieces: Necklaces, Earrings, Rings, Bracelets, Sets |
| **Site settings** | The announcement bar, homepage photo and Instagram photos |

---

## 2. The one rule: press Publish

- Every change saves itself as a **draft**. Visitors can't see drafts.
- A change only appears on the site when you press **Publish** (bottom right).
- A piece that has never been published shows a **Draft** label in the list.
- If the Publish button is greyed out, a required field is empty. It is marked in red.

**When a published change appears on the site:**
- **Once the site is live and the webhook is set up (section 8):** within a few seconds.
- **Until then:** within about 5 minutes.

---

## 3. Add a new piece

Go to **Products**, press **+ (Create)**, and fill in the three tabs.

### Main tab

| Field | What to enter |
|---|---|
| **Name** | For example, "Flower Stud Earrings". Required. |
| **Web address** | Press **Generate**. It becomes `…/products/flower-stud-earrings`. Don't change it after you've shared the link. |
| **Collection** | Pick one. Required. |
| **Price (AFN)** | Whole number, no commas. **Leave it empty** to show "Price on request". |
| **Photos** | Drag photos in. Details below. |
| **Description** | A few sentences about the piece. Required. |
| **Show on the homepage** | Turn on to feature the piece in "Selected pieces". About 4 look best. |

**Photos**
- **Order:** the **first** photo is the main one. The **second** appears when a visitor's mouse is over the piece. Drag photos to reorder them.
- **Shape:** portrait photos (4:5, taller than wide) look best.
- **Description:** each photo needs a short one, for example "Gold flower studs on cream silk". People using screen readers hear it, and search engines read it.
- **Crop:** click the photo, then the **crop/edit** icon.
  - **Crop handles (the rectangle):** cut away edges you never want shown, such as black bars or captions burnt into the photo.
  - **Circle (hotspot):** drag it onto the jewellery. When the site has to fit a photo into a different shape, it keeps this spot in view. Use it if a pendant or stone gets cut off.

### Availability tab

- **Made to order** is the default. Optionally add a note, such as "Usually ready in about a week". It shows on the product page.
- **In stock (ready to send)**: enter **how many** you have.
  - Customers can't order more than that number.
  - **The site doesn't lower the count by itself.** When you confirm an order, open the piece and lower the number, then press Publish.
  - At **0**, the piece shows as "Made to order" again. It never shows as "sold out".

### Details tab (all optional)

| Field | Use |
|---|---|
| **Customer choice** | When the customer must choose something. For example, name it `Ring size` with the options `Small`, `Medium` and `Large`. The customer must pick one before adding the piece to the bag. |
| **Materials** | **Only what you are sure of**, for example "Gold-plated brass". When it's empty, the site shows "Ask us about the materials". |
| **Details** | Short facts, one per line, for example "Chain length 45 cm". |

Press **Publish**.

---

## 4. Change or remove a piece

- **Change the price, photos or text:** open the piece, edit it, and press **Publish**.
- **Take a piece off the shop for now:** open the **⋯** menu next to Publish and choose **Unpublish**. The piece stays in the editor, so you can publish it again later.
- **Delete a piece permanently:** ⋯ → **Delete**. This can't be undone, so prefer Unpublish.
- **Undo a mistake:** the **clock icon** (History) at the top right shows every earlier version. Pick one and press **Restore**.

---

## 5. Collections

| Field | What to enter |
|---|---|
| **Name** / **Web address** | As for products. Press Generate. |
| **Short line** | Shown under the name, for example "Pendants & chains". |
| **Description** | One or two sentences at the top of the collection page. |
| **Cover photo** | Optional. Without one, the site uses the first photo of the first piece in that collection. |
| **Position** | 1, 2, 3… Lower numbers come first on the homepage and the Collections page. |

**How collections appear on the homepage**
- They show as portrait tiles: three per row on computers, two on phones.
- With an odd number of collections, the last space shows a "Something else in mind? / Made to order" tile that opens WhatsApp. This is automatic.

**Before deleting a collection**, move its pieces to another collection. Sanity won't let you delete a collection that pieces still point to.

---

## 6. Site settings (homepage)

| Field | What it does |
|---|---|
| **Announcement bar** | The thin dark line at the top of every page. Delete the text to hide the bar. |
| **Homepage photo** | The large photo next to "Jewellery with a Personal Touch". It shows **whole, in its own shape**, with nothing cut off, so anything inside the picture (like a logo) stays visible. Portrait photos look best. To trim the edges, use the crop rectangle. |
| **Instagram photos** | Up to 6 **square** photos for the Instagram section on the homepage. |

Press **Publish** after changing anything here too.

---

## 7. Dari (دری) translations

The site has an English version (`/en`) and a Dari version (`/fa`). Prices, photos, stock and web addresses are shared; only the words are translated.

- **Products:** open a piece and use the **دری (Dari)** tab. Translate the name, description, made-to-order note, materials and details.
- **Customer choice** (for example ring size): translate the name and each option **in the same order** as the English options.
- **Collections:** fill in the **دری (Dari)** section (name, short line, description).
- **Photos:** each photo has an optional **Description (Dari)**.
- **Site settings:** **Announcement bar (Dari)** is the top line on the Dari site. Leave it empty to use the built-in Dari line.

**Anything left empty shows the English text on the Dari site**, so you can translate a little at a time. Write in natural Afghan Dari (see `docs/brand-voice.md`). Press **Publish** as usual.

---

## 8. Things to keep in mind

- **Everything in Sanity is public.** Anyone with the right link could read it, so never put customer names, phone numbers, addresses or orders in Sanity.
- **Don't invent product facts.** If you aren't sure of a material or size, leave the field empty. The site asks customers to message you instead.
- **Photo size.** Photos straight from a phone are fine; the site resizes them automatically.
- **Adding another editor:** go to sanity.io/manage → the **Saraya** project → **Members** → **Invite**.

---

## 9. One-time technical setup (developer)

Do this once the site has its real address, for example `https://saraya.af`.

1. **Webhook (instant updates):** sanity.io/manage → Saraya → **API** → **Webhooks** → **Create webhook**.
   - **URL:** `https://www.sarayastudio.com/api/revalidate?secret=<SANITY_REVALIDATE_SECRET>`. The secret is the value in `.env.local` and in Vercel.
   - **Dataset:** `production`
   - **Trigger on:** Create, Update, Delete
   - **HTTP method:** POST
2. **CORS origins:** API → **CORS origins** → add `https://<site>`.
3. **Deploy editor changes:** if a developer changes the editor's fields (`studio/schemaTypes/`), run `cd studio && npm run deploy` so saraya.sanity.studio updates. Then run `npm run typegen` in `studio/` so the website's types stay in sync.
