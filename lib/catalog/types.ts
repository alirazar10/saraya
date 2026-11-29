// Shapes shared by the whole site. Both catalogue sources (Sanity and the sample data)
// are normalised into these, so components never know where the data came from.

export type ProductImage = {
  /** Absolute URL (Sanity CDN) or a path under /public. */
  src: string;
  alt: string;
  /** CSS object-position from the editor's hotspot, e.g. "50% 30%". Keeps the subject in view when cropped. */
  position?: string;
  /** Pixel size after the editor's crop, when known. Lets a frame match the photo's own shape. */
  width?: number;
  height?: number;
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

/**
 * - made_to_order: made after the customer orders (the default today).
 * - in_stock: ready to send; `stock` says how many. At 0 the piece is offered as made to order again.
 */
export type Availability = "made_to_order" | "in_stock";

export type Product = {
  slug: string;
  name: string;
  /** Collection slug. */
  collection: string;
  /** Resolved collection name, for labels. */
  collectionName: string;
  /** Price in site.currency. null shows "Price on request". */
  price: number | null;
  description: string;
  images: ProductImage[];
  availability: Availability;
  /** Only meaningful when availability is "in_stock". */
  stock?: number;
  /** Optional customer-facing note, e.g. "Usually ready in about a week". */
  leadTime?: string;
  /** Optional customer choice, e.g. { name: "Ring size", options: ["6", "7", "8"] }. */
  /**
   * A choice the customer must make, e.g. ring size. `options` are the values sent in orders (English);
   * `labels` are what to show in the current language, same order.
   */
  variant?: { name: string; options: string[]; labels?: string[] };
  /** Only facts that can be confirmed. Omitted → the page shows an "ask us" note. */
  materials?: string;
  details?: string[];
  /** Shown on the homepage "Selected pieces" row. */
  featured?: boolean;
  /** Placeholder listing from the sample catalogue. */
  sample?: boolean;
};

export type Catalog = { collections: Collection[]; products: Product[] };

/** Editable homepage content (from Sanity's "Site settings", or defaults in lib/site.ts). */
export type SiteContent = {
  announcement: string;
  heroImage: ProductImage;
  instagramImages: ProductImage[];
};
