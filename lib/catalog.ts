// The product catalogue: the only place collections and products are defined.
// Every page reads from here, so adding a product means adding one entry below.
//
// ─── IMPORTANT ──────────────────────────────────────────────────────────────
// The products below are SAMPLE LISTINGS (sample: true). Their names, prices
// and descriptions are placeholders so the shop can be reviewed. Replace them
// with real pieces, real photographs and real prices before launch, and delete
// any field you cannot confirm (e.g. leave `materials` out rather than guess).
// ────────────────────────────────────────────────────────────────────────────

export type ProductImage = {
  /** Path under /public, e.g. "/products/pearl-drop-1.jpg". Portrait 4:5 photographs work best. */
  src: string;
  alt: string;
};

export type Collection = {
  slug: string;
  name: string;
  /** One line shown under the name in grids. */
  summary: string;
  /** A sentence or two shown at the top of the collection page. */
  description: string;
  image?: ProductImage;
};

export type Product = {
  slug: string;
  name: string;
  collection: Collection["slug"];
  /** Price in site.currency. null shows "Price on request". */
  price: number | null;
  description: string;
  images: ProductImage[];
  /** Optional customer choice, e.g. { name: "Ring size", options: ["6", "7", "8"] }. */
  variant?: { name: string; options: string[] };
  /** Only list facts you can confirm. Omit to show an "ask us" note instead. */
  materials?: string;
  details?: string[];
  /** Shown on the homepage "Featured pieces" row. */
  featured?: boolean;
  /** Placeholder listing — shows a "Sample listing" note until replaced. */
  sample?: boolean;
};

export const collections: Collection[] = [
  {
    slug: "necklaces",
    name: "Necklaces",
    summary: "Pendants & chains",
    description: "Pendants and chains to wear every day, or to keep for the moments that matter.",
  },
  {
    slug: "earrings",
    name: "Earrings",
    summary: "Drops & studs",
    description: "From quiet studs to drops that catch the light as you move.",
  },
  {
    slug: "rings",
    name: "Rings",
    summary: "Everyday & statement",
    description: "Rings made to be worn often — simple enough for every day, special enough to be noticed.",
  },
  {
    slug: "bracelets",
    name: "Bracelets",
    summary: "Bangles & chains",
    description: "Bangles and fine chains, finished by hand one at a time.",
  },
];

const sampleDescription =
  "Sample listing — replace this with a short description of the real piece: how it is made, how it sits when worn, and what makes it special.";

export const products: Product[] = [
  { slug: "sample-pendant-necklace", name: "Pendant Necklace", collection: "necklaces", price: 2400, description: sampleDescription, images: [], featured: true, sample: true },
  { slug: "sample-fine-chain-necklace", name: "Fine Chain Necklace", collection: "necklaces", price: 1800, description: sampleDescription, images: [], sample: true },
  { slug: "sample-layered-necklace", name: "Layered Necklace", collection: "necklaces", price: 2900, description: sampleDescription, images: [], sample: true },
  { slug: "sample-drop-earrings", name: "Drop Earrings", collection: "earrings", price: 1600, description: sampleDescription, images: [], featured: true, sample: true },
  { slug: "sample-stud-earrings", name: "Stud Earrings", collection: "earrings", price: 1200, description: sampleDescription, images: [], sample: true },
  { slug: "sample-hoop-earrings", name: "Hoop Earrings", collection: "earrings", price: 1500, description: sampleDescription, images: [], sample: true },
  {
    slug: "sample-signet-ring",
    name: "Signet Ring",
    collection: "rings",
    price: 2200,
    description: sampleDescription,
    images: [],
    variant: { name: "Ring size", options: ["Small", "Medium", "Large"] },
    featured: true,
    sample: true,
  },
  { slug: "sample-stacking-ring", name: "Stacking Ring", collection: "rings", price: 1300, description: sampleDescription, images: [], sample: true },
  { slug: "sample-bangle", name: "Bangle", collection: "bracelets", price: 2600, description: sampleDescription, images: [], featured: true, sample: true },
  { slug: "sample-chain-bracelet", name: "Chain Bracelet", collection: "bracelets", price: null, description: sampleDescription, images: [], sample: true },
];

// ─── Lookups ────────────────────────────────────────────────────────────────

export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const productsIn = (collection: string) => products.filter((p) => p.collection === collection);
export const featuredProducts = () => products.filter((p) => p.featured);

/** Other pieces from the same collection first, then from the rest of the catalogue. */
export function relatedProducts(product: Product, count = 4) {
  const same = products.filter((p) => p.collection === product.collection && p.slug !== product.slug);
  const others = products.filter((p) => p.collection !== product.collection);
  return [...same, ...others].slice(0, count);
}

/** The image that represents a collection: its own, or the first photographed product in it. */
export function collectionImage(c: Collection): ProductImage | undefined {
  return c.image ?? productsIn(c.slug).find((p) => p.images[0])?.images[0];
}

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "name", label: "Name" },
] as const;
export type SortValue = (typeof sortOptions)[number]["value"];

export function sortProducts(list: Product[], sort: SortValue): Product[] {
  const byPrice = (dir: 1 | -1) => (a: Product, b: Product) => {
    // Unpriced pieces ("price on request") always sort last.
    if (a.price === null) return b.price === null ? 0 : 1;
    if (b.price === null) return -1;
    return (a.price - b.price) * dir;
  };
  switch (sort) {
    case "price-asc":
      return [...list].sort(byPrice(1));
    case "price-desc":
      return [...list].sort(byPrice(-1));
    case "name":
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    default:
      return [...list].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  }
}
