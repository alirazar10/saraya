/**
 * Turns Persian/Dari text into Arabic "presentation form" characters (the already-joined shape of each
 * letter: isolated, final, initial or medial). The sharing-image renderer (next/og) joins letters itself
 * but measures them unjoined, which leaves gaps and breaks alignment; pre-joined characters are measured
 * and drawn the same. Only used for the product sharing images.
 */

// Letter → [isolated, final, initial, medial]. Two entries = joins only to the letter before it.
const FORMS: Record<string, number[]> = {
  "ء": [0xfe80],
  "آ": [0xfe81, 0xfe82],
  "أ": [0xfe83, 0xfe84],
  "ؤ": [0xfe85, 0xfe86],
  "إ": [0xfe87, 0xfe88],
  "ئ": [0xfe89, 0xfe8a, 0xfe8b, 0xfe8c],
  "ا": [0xfe8d, 0xfe8e],
  "ب": [0xfe8f, 0xfe90, 0xfe91, 0xfe92],
  "ة": [0xfe93, 0xfe94],
  "ت": [0xfe95, 0xfe96, 0xfe97, 0xfe98],
  "ث": [0xfe99, 0xfe9a, 0xfe9b, 0xfe9c],
  "ج": [0xfe9d, 0xfe9e, 0xfe9f, 0xfea0],
  "ح": [0xfea1, 0xfea2, 0xfea3, 0xfea4],
  "خ": [0xfea5, 0xfea6, 0xfea7, 0xfea8],
  "د": [0xfea9, 0xfeaa],
  "ذ": [0xfeab, 0xfeac],
  "ر": [0xfead, 0xfeae],
  "ز": [0xfeaf, 0xfeb0],
  "س": [0xfeb1, 0xfeb2, 0xfeb3, 0xfeb4],
  "ش": [0xfeb5, 0xfeb6, 0xfeb7, 0xfeb8],
  "ص": [0xfeb9, 0xfeba, 0xfebb, 0xfebc],
  "ض": [0xfebd, 0xfebe, 0xfebf, 0xfec0],
  "ط": [0xfec1, 0xfec2, 0xfec3, 0xfec4],
  "ظ": [0xfec5, 0xfec6, 0xfec7, 0xfec8],
  "ع": [0xfec9, 0xfeca, 0xfecb, 0xfecc],
  "غ": [0xfecd, 0xfece, 0xfecf, 0xfed0],
  "ف": [0xfed1, 0xfed2, 0xfed3, 0xfed4],
  "ق": [0xfed5, 0xfed6, 0xfed7, 0xfed8],
  "ك": [0xfed9, 0xfeda, 0xfedb, 0xfedc],
  "ل": [0xfedd, 0xfede, 0xfedf, 0xfee0],
  "م": [0xfee1, 0xfee2, 0xfee3, 0xfee4],
  "ن": [0xfee5, 0xfee6, 0xfee7, 0xfee8],
  "ه": [0xfee9, 0xfeea, 0xfeeb, 0xfeec],
  "و": [0xfeed, 0xfeee],
  "ى": [0xfeef, 0xfef0],
  "ي": [0xfef1, 0xfef2, 0xfef3, 0xfef4],
  "پ": [0xfb56, 0xfb57, 0xfb58, 0xfb59],
  "چ": [0xfb7a, 0xfb7b, 0xfb7c, 0xfb7d],
  "ژ": [0xfb8a, 0xfb8b],
  "ک": [0xfb8e, 0xfb8f, 0xfb90, 0xfb91],
  "گ": [0xfb92, 0xfb93, 0xfb94, 0xfb95],
  "ۀ": [0xfba4, 0xfba5],
  "ی": [0xfbfc, 0xfbfd, 0xfbfe, 0xfbff],
};

// Lam + alef variants → [isolated, final] ligature.
const LAM_ALEF: Record<string, number[]> = {
  "آ": [0xfef5, 0xfef6],
  "أ": [0xfef7, 0xfef8],
  "إ": [0xfef9, 0xfefa],
  "ا": [0xfefb, 0xfefc],
};

const isMark = (ch: string) => /[ً-ٰٟ]/.test(ch);
const joinsBefore = (ch?: string) => !!ch && (FORMS[ch]?.length ?? 0) > 1; // can connect to the letter before it
const joinsAfter = (ch?: string) => !!ch && FORMS[ch]?.length === 4; // can connect to the letter after it

/** One word (no spaces) → presentation forms in visual (left-to-right drawing) order. */
function shapeWord(word: string): string {
  // Numbers (and anything without Persian letters) already read left to right.
  if (![...word].some((ch) => FORMS[ch])) return word;
  // ه + hamza above (as in «گوشوارهٔ») has its own letter, ۀ.
  const chars = [...word.replace(/هٔ/g, "ۀ")];
  const letters = chars.map((ch, i) => ({ ch, i })).filter(({ ch }) => !isMark(ch));
  const out = [...chars];
  for (let k = 0; k < letters.length; k++) {
    const { ch, i } = letters[k];
    const forms = FORMS[ch];
    if (!forms) continue;
    const prev = letters[k - 1]?.ch;
    const next = letters[k + 1]?.ch;
    const fromPrev = joinsAfter(prev) && forms.length > 1;
    // Lam followed by an alef becomes one ligature.
    if (ch === "ل" && next && LAM_ALEF[next]) {
      out[i] = String.fromCodePoint(LAM_ALEF[next][fromPrev ? 1 : 0]);
      out[letters[k + 1].i] = "";
      k++;
      continue;
    }
    const toNext = forms.length === 4 && joinsBefore(next);
    const form = fromPrev ? (toNext ? 3 : 1) : toNext ? 2 : 0;
    out[i] = String.fromCodePoint(forms[form]);
  }
  // The renderer draws characters left to right, so put each letter (with any marks on it) in visual order.
  const clusters: string[] = [];
  for (const c of out) {
    if (!c || c === "‌") continue;
    if (isMark(c) && clusters.length) clusters[clusters.length - 1] += c;
    else clusters.push(c);
  }
  return clusters.reverse().join("");
}

/** Dari text → its words, each pre-joined, in reading order (right to left). */
export function shapeDariWords(text: string): string[] {
  return text.split(/\s+/).filter(Boolean).map(shapeWord);
}
