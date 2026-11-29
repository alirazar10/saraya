// Site-wide settings: contact details, currency, and brand imagery.
// Edit this file to change anything that appears in the header, footer or contact areas.

export const site = {
  name: "SARAYA",
  // Visible text (description, announcement, payment method, location) is translated, so it lives in
  // messages/en.json and messages/fa.json ("meta" and "site"), not here.
  /**
   * The public address, used for canonical URLs, the sitemap, robots.txt, social sharing and the product
   * links inside WhatsApp messages. NEXT_PUBLIC_SITE_URL overrides it (e.g. http://localhost:3000 in .env.local).
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.sarayastudio.com").replace(/\/+$/, ""),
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

/** Main navigation. `key` is the label's message key in the "nav" namespace (messages/*.json). */
export const nav = [
  { href: "/", key: "home" },
  { href: "/shop", key: "shop" },
  { href: "/collections", key: "collections" },
  { href: "/about", key: "about" },
  { href: "/contact", key: "contact" },
] as const;
