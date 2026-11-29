/**
 * One-off import of SARAYA's own product photos into Sanity as DRAFT products.
 *
 *   cd studio
 *   CONTENT_DIR=../../saraya-content npx sanity exec scripts/import-saraya-content.ts --with-user-token
 *
 * - Products are created as drafts (ids "drafts.product-…"): nothing appears on the site until
 *   they are reviewed and published in the Studio.
 * - Prices are left empty ("Price on request"). Materials are filled only where the photo itself
 *   states them. Names are plain descriptions of what each photo shows — rename freely.
 * - Safe to re-run: document ids are fixed and Sanity de-duplicates identical image uploads.
 */
import fs from "node:fs";
import path from "node:path";
import { getCliClient } from "sanity/cli";

const client = getCliClient({ apiVersion: "2025-02-19" });
const dir = path.resolve(process.env.CONTENT_DIR ?? "../../saraya-content");

type Photo = { file: string; alt: string };
type Item = {
  slug: string;
  name: string;
  collection: "necklaces" | "earrings" | "rings" | "bracelets" | "sets";
  description: string;
  photos: Photo[];
  materials?: string;
  details?: string[];
  featured?: boolean;
  variant?: { name: string; options: string[] };
};

const items: Item[] = [
  // ── Necklaces ──
  {
    slug: "personalised-name-necklace",
    name: "Personalised Name Necklace",
    collection: "necklaces",
    description:
      "A name necklace made by hand to order, shaped in flowing script on a fine chain. Write the name you'd like in the note when you order — we'll confirm the design with you before we begin.",
    photos: [
      { file: "IMG_0415.JPG", alt: "Gold-tone name necklace reading “Zaynab” with a small flower and butterfly, on cream satin" },
      { file: "IMG_0038.JPG", alt: "Gold-tone name necklace reading “Kobra” on a cream display bust" },
      { file: "IMG_9229.PNG", alt: "Gold-tone name necklace reading “Tanin” with a butterfly charm, held in an open hand" },
    ],
    featured: true,
  },
  {
    slug: "persian-calligraphy-name-necklace",
    name: "Persian Calligraphy Name Necklace",
    collection: "necklaces",
    description:
      "A name written in Persian calligraphy and cut by hand into a pendant. Tell us the name in your order note and we'll confirm the design together.",
    photos: [
      { file: "IMG_0416.JPG", alt: "Gold-tone pendant with a name in Persian calligraphy on cream satin" },
      { file: "IMG_0419.JPG", alt: "Gold-tone Persian calligraphy pendant on a cream display bust" },
    ],
  },
  {
    slug: "infinity-initials-necklace",
    name: "Infinity Initials Necklace",
    collection: "necklaces",
    description: "An infinity-shaped pendant holding two initials, made to order with the letters you choose.",
    photos: [{ file: "IMG_0169.JPG", alt: "Silver-tone infinity necklace with the initials R and F on a cream display bust" }],
  },
  {
    slug: "swan-pendant-necklace",
    name: "Swan Pendant Necklace",
    collection: "necklaces",
    description: "A graceful swan pendant on a fine chain.",
    photos: [{ file: "IMG_0410.JPG", alt: "Gold-tone swan pendant necklace on a cream display bust" }],
    featured: true,
  },
  {
    slug: "clover-necklace",
    name: "Clover Necklace",
    collection: "necklaces",
    description: "Three small clover charms set along a delicate chain.",
    photos: [{ file: "IMG_0412.JPG", alt: "Gold-tone necklace with three small clover charms on a cream display bust" }],
  },
  {
    slug: "leaf-and-daisy-necklace",
    name: "Leaf & Daisy Necklace",
    collection: "necklaces",
    description: "A sprig of leaves with a small daisy hanging below.",
    photos: [{ file: "IMG_0413.PNG", alt: "Gold-tone leaf necklace with a hanging silver-tone daisy on a cream display bust" }],
  },
  {
    slug: "flower-pendant-necklace",
    name: "Flower Pendant Necklace",
    collection: "necklaces",
    description: "A simple open flower pendant on a fine chain.",
    photos: [{ file: "IMG_0414.JPG", alt: "Gold-tone open flower pendant necklace on a cream display bust" }],
  },
  {
    slug: "black-teardrop-necklace",
    name: "Black Teardrop Necklace",
    collection: "necklaces",
    description: "A black teardrop stone in a slim frame, on a textured chain.",
    photos: [{ file: "IMG_0417.JPG", alt: "Gold-tone necklace with a black teardrop stone on black fabric" }],
  },
  {
    slug: "cloud-necklace",
    name: "Cloud Necklace",
    collection: "necklaces",
    description: "A playful cloud-and-sun pendant on a fine chain.",
    photos: [
      { file: "IMG_0421.JPG", alt: "Silver-tone cloud and sun pendant necklace on a dark display bust" },
      { file: "IMG_0420.JPG", alt: "Silver-tone cloud and sun pendant necklace on black velvet" },
    ],
  },
  {
    slug: "two-sided-initial-necklace",
    name: "Two-Sided Stone & Initial Necklace",
    collection: "necklaces",
    description:
      "One pendant, two faces: a blue oval stone on the front and an initial on the back. Tell us the letter you'd like in your order note.",
    photos: [
      { file: "IMG_0472.JPG", alt: "The front and back of one pendant: a blue oval stone, and the letter S, shown on two green display busts" },
    ],
  },
  {
    slug: "lapis-pendant-necklace",
    name: "Lapis Pendant Necklace",
    collection: "necklaces",
    description: "A lapis lazuli stone set in a scalloped frame, hanging from a chunky link chain.",
    materials: "Lapis lazuli, brass",
    photos: [{ file: "IMG_9340.JPG", alt: "Lapis lazuli pendant in a scalloped brass frame on a link chain, on cream fabric" }],
    featured: true,
  },
  {
    slug: "silhouette-and-leaves-necklace",
    name: "Silhouette & Leaves Necklace",
    collection: "necklaces",
    description: "A woman's profile framed by leaves, cut by hand into a statement pendant.",
    photos: [{ file: "IMG_9522.PNG", alt: "Gold-tone pendant of a woman's profile surrounded by leaves on a cream display bust" }],
  },

  // ── Earrings ──
  {
    slug: "flower-stud-earrings",
    name: "Flower Stud Earrings",
    collection: "earrings",
    description: "Hand-shaped flower studs with softly textured petals.",
    photos: [
      { file: "IMG_0629.PNG", alt: "Gold-tone flower stud earrings with textured petals on cream fabric" },
      { file: "IMG_0767.JPEG", alt: "A pair of gold-tone flower stud earrings on cream satin" },
    ],
    featured: true,
  },
  {
    slug: "large-flower-earrings",
    name: "Large Flower Earrings",
    collection: "earrings",
    description: "Generous flower earrings with layered, hand-textured petals.",
    photos: [{ file: "IMG_9485.JPG", alt: "Large gold-tone layered flower earrings on cream fabric" }],
  },
  {
    slug: "three-leaf-clover-earrings",
    name: "Three-Leaf Clover Earrings",
    collection: "earrings",
    description: "Open three-leaf clover drops on simple hooks.",
    materials: "Handmade brass",
    photos: [{ file: "IMG_9284.JPG", alt: "Brass three-leaf clover drop earrings on green velvet" }],
  },
  {
    slug: "four-leaf-clover-earrings",
    name: "Four-Leaf Clover Earrings",
    collection: "earrings",
    description: "Open four-leaf clover drops on simple hooks — a little luck to wear every day.",
    materials: "Handmade brass",
    photos: [{ file: "IMG_9285.JPG", alt: "Brass four-leaf clover drop earrings on green velvet" }],
  },

  // ── Rings ──
  {
    slug: "classic-band-rings",
    name: "Classic Band Rings",
    collection: "rings",
    description: "Smooth, polished bands — shown here as a gold-tone and silver-tone pair.",
    photos: [{ file: "IMG_0110.JPEG", alt: "A gold-tone and a silver-tone band ring on a wooden block" }],
  },
  {
    slug: "oval-stone-ring",
    name: "Oval Stone Ring",
    collection: "rings",
    description: "A large oval stone held in a scalloped setting, on a band with a woven pattern.",
    photos: [{ file: "IMG_0473.PNG", alt: "Silver-tone ring with a large pale oval stone and a woven-pattern band, on green velvet" }],
  },
  {
    slug: "silver-band-ring",
    name: "Silver Band Ring",
    collection: "rings",
    description: "A simple, rounded band for every day.",
    photos: [{ file: "IMG_0497.JPG", alt: "Plain silver-tone band ring on green velvet" }],
  },
  {
    slug: "yellow-stone-ring",
    name: "Yellow Stone Ring",
    collection: "rings",
    description: "A bright yellow oval stone in a classic claw setting.",
    photos: [{ file: "IMG_0987.JPG", alt: "Silver-tone ring with a yellow oval stone in a claw setting" }],
    featured: true,
  },
  {
    slug: "disc-and-clover-rings",
    name: "Disc & Clover Rings",
    collection: "rings",
    description: "Delicate rings with a small disc or clover, made to be stacked or worn alone.",
    photos: [{ file: "IMG_0418.JPG", alt: "Two delicate gold-tone rings, one with a disc and one with a clover, worn on a hand" }],
  },

  // ── Bracelets ──
  {
    slug: "butterfly-bracelet",
    name: "Butterfly Bracelet",
    collection: "bracelets",
    description: "A fine chain bracelet with butterfly and flower charms, presented in a gift box.",
    photos: [{ file: "IMG_0648.JPG", alt: "Gold-tone chain bracelet with butterfly and flower charms in a gift box" }],
    featured: true,
  },

  // ── Sets ──
  {
    slug: "red-stone-ring-and-earrings-set",
    name: "Red Stone Ring & Earrings Set",
    collection: "sets",
    description: "A ring and drop earrings with matching rectangular red stones and small star tops.",
    photos: [
      { file: "IMG_9271.PNG", alt: "Ring and drop earrings with rectangular red stones on a stone block" },
      { file: "IMG_9153.PNG", alt: "Matching red stone ring and drop earrings in a cream jewellery box" },
    ],
  },
  {
    slug: "lapis-dream-set",
    name: "Lapis Dream Set (لاجورد خیال)",
    collection: "sets",
    description:
      "A matching set of necklace, ring and earrings, each with a lapis stone. Handmade, classic and one of a kind.",
    materials: "Lapis lazuli",
    photos: [{ file: "IMG_9173.JPEG", alt: "Lapis necklace, ring and earrings set in a blue gift box" }],
  },
];

const siteImages = {
  hero: { file: "IMG_0413.PNG", alt: "Gold-tone leaf necklace with a hanging daisy on a cream display bust" },
  instagram: [
    { file: "IMG_9271.PNG", alt: "Red stone ring and earrings on a stone block" },
    { file: "IMG_0648.JPG", alt: "Butterfly bracelet in a gift box" },
    { file: "IMG_0987.JPG", alt: "Yellow stone ring" },
    { file: "IMG_9173.JPEG", alt: "Lapis necklace, ring and earrings set" },
    { file: "IMG_9229.PNG", alt: "Name necklace held in a hand" },
    { file: "IMG_0418.JPG", alt: "Delicate rings worn on a hand" },
  ],
};

// ─────────────────────────────────────────────────────────────────────────────

const uploaded = new Map<string, string>();
async function upload(file: string): Promise<string> {
  const cached = uploaded.get(file);
  if (cached) return cached;
  const full = path.join(dir, file);
  if (!fs.existsSync(full)) throw new Error(`Missing photo: ${full}`);
  const asset = await client.assets.upload("image", fs.createReadStream(full), { filename: file });
  uploaded.set(file, asset._id);
  console.log(`  uploaded ${file}`);
  return asset._id;
}

const imageField = async (p: Photo, key?: string) => ({
  ...(key && { _key: key }),
  _type: "imageWithAlt",
  asset: { _type: "reference", _ref: await upload(p.file) },
  alt: p.alt,
});

async function main() {
  console.log(`Reading photos from ${dir}`);

  // New "Sets" collection, published so draft products can reference it.
  await client.createIfNotExists({
    _id: "collection-sets",
    _type: "collection",
    name: "Sets",
    slug: { _type: "slug", current: "sets" },
    summary: "Matching pieces",
    description: "Pieces made to be worn together — necklaces, rings and earrings that match.",
    order: 5,
  });

  const tx = client.transaction();
  for (const item of items) {
    const images = [];
    for (const [i, p] of item.photos.entries()) images.push(await imageField(p, `img${i}`));
    tx.createOrReplace({
      _id: `drafts.product-${item.slug}`,
      _type: "product",
      name: item.name,
      slug: { _type: "slug", current: item.slug },
      collection: { _type: "reference", _ref: `collection-${item.collection}` },
      description: item.description,
      images,
      availability: "made_to_order",
      featured: item.featured ?? false,
      ...(item.materials && { materials: item.materials }),
      ...(item.details && { details: item.details }),
      ...(item.variant && { variant: item.variant }),
    });
  }

  // Homepage photos go into a draft of Site settings, keeping the published announcement.
  // Drop system fields (_rev, timestamps) from the published copy before using it as the draft's base.
  const { _rev, _createdAt, _updatedAt, ...settings } = (await client.getDocument("siteSettings")) ?? {};
  void _rev; void _createdAt; void _updatedAt;
  const instagramImages = [];
  for (const [i, p] of siteImages.instagram.entries()) instagramImages.push(await imageField(p, `ig${i}`));
  tx.createOrReplace({
    ...settings,
    _id: "drafts.siteSettings",
    _type: "siteSettings",
    heroImage: await imageField(siteImages.hero),
    instagramImages,
  });

  await tx.commit();
  console.log(`Created ${items.length} draft products and a draft of Site settings.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
