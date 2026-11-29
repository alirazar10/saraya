// Site-wide settings: contact details, announcement, currency, and brand imagery.
// Edit this file to change anything that appears in the header, footer or contact areas.

export const site = {
  name: "SARAYA",
  tagline: "Handcrafted jewellery",
  description:
    "SARAYA is a female-owned handmade jewellery brand. Thoughtfully handcrafted pieces, made to bring a little more beauty to everyday moments.",
  /**
   * The public address, used for canonical URLs, the sitemap, robots.txt, social sharing and the product
   * links inside WhatsApp messages. NEXT_PUBLIC_SITE_URL overrides it (e.g. http://localhost:3000 in .env.local).
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.sarayastudio.com").replace(/\/+$/, ""),
  location: "Kabul, Afghanistan",

  /** Short line shown in the bar above the header. Set to "" to hide the bar. */
  announcement: "Handmade jewellery · Order on WhatsApp or Instagram · Cash on delivery",

  /** How customers pay. Shown in the bag, on product pages, in the footer and in order messages. */
  payment: "Cash on delivery",

  /** ISO 4217 code used to format every price on the site. */
  currency: "AFN",

  whatsapp: {
    number: "93780924906", // digits only, international format, used in wa.me links
    display: "+93 780 924 906",
  },
  instagram: {
    handle: "saraya_jewelry_",
    url: "https://www.instagram.com/saraya_jewelry_/",
  },

  /**
   * The hero photograph on the homepage. Replace with a real jewellery photograph
   * (portrait, roughly 4:5) once one is available.
   */
  heroImage: {
    src: "/images/logo-square.png",
    alt: "The SARAYA wordmark on cream paper in soft natural light",
    width: 1,
    height: 1,
  },

  /**
   * Photographs for the Instagram section on the homepage (square works best).
   * Leave empty and the section shows a simple follow prompt instead of a grid.
   */
  instagramImages: [] as { src: string; alt: string }[],
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/collections", label: "Collections" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
