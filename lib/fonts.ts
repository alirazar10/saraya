import { Cormorant_Garamond, Lato, Vazirmatn } from "next/font/google";

// Brand typefaces. Google Fonts serves Lato only in 100/300/400/700/900 (no Medium),
// so labels and buttons use 700 at small sizes.
export const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});
export const lato = Lato({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-lato" });

// Dari (Persian script): Cormorant and Lato have no Arabic-script letters, so Dari pages use Vazirmatn
// for headings (light weights) and text. globals.css swaps the font tokens under :lang(fa).
export const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-vazirmatn",
});

export const fontVariables = `${cormorant.variable} ${lato.variable} ${vazirmatn.variable}`;
