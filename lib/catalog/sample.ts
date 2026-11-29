// Sample catalogue, used only when Sanity is not configured (no NEXT_PUBLIC_SANITY_PROJECT_ID).
// It lets the site run locally and on a first deploy before real products exist.
// Every product here is a placeholder: sample: true shows a "Sample listing" note.
import type { Catalog, Collection, Product } from "./types";

const collections: Collection[] = [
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

const description =
  "Sample listing — replace this with a short description of the real piece: how it is made, how it sits when worn, and what makes it special.";

type SampleInput = Omit<Product, "collectionName" | "description" | "images" | "availability" | "sample"> &
  Partial<Pick<Product, "availability" | "stock">>;

const raw: SampleInput[] = [
  { slug: "sample-pendant-necklace", name: "Pendant Necklace", collection: "necklaces", price: 2400, featured: true },
  { slug: "sample-fine-chain-necklace", name: "Fine Chain Necklace", collection: "necklaces", price: 1800 },
  { slug: "sample-layered-necklace", name: "Layered Necklace", collection: "necklaces", price: 2900 },
  { slug: "sample-drop-earrings", name: "Drop Earrings", collection: "earrings", price: 1600, featured: true },
  { slug: "sample-stud-earrings", name: "Stud Earrings", collection: "earrings", price: 1200 },
  { slug: "sample-hoop-earrings", name: "Hoop Earrings", collection: "earrings", price: 1500 },
  {
    slug: "sample-signet-ring",
    name: "Signet Ring",
    collection: "rings",
    price: 2200,
    variant: { name: "Ring size", options: ["Small", "Medium", "Large"] },
    featured: true,
  },
  // One in-stock sample so the stock behaviour can be seen before real stock exists.
  { slug: "sample-stacking-ring", name: "Stacking Ring", collection: "rings", price: 1300, availability: "in_stock", stock: 2 },
  { slug: "sample-bangle", name: "Bangle", collection: "bracelets", price: 2600, featured: true },
  { slug: "sample-chain-bracelet", name: "Chain Bracelet", collection: "bracelets", price: null },
];

export const sampleCatalog: Catalog = {
  collections,
  products: raw.map((p) => ({
    availability: "made_to_order",
    ...p,
    collectionName: collections.find((c) => c.slug === p.collection)?.name ?? "",
    description,
    images: [],
    sample: true,
  })),
};
