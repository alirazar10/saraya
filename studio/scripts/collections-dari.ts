// One-off: adds Afghan Dari text to the five collections (only the *Fa fields; English is untouched).
// Run: npx sanity exec scripts/collections-dari.ts --with-user-token
import { getCliClient } from "sanity/cli";

const client = getCliClient({ apiVersion: "2025-02-19" });

const dari: Record<string, { nameFa: string; summaryFa: string; descriptionFa: string }> = {
  "collection-necklaces": {
    nameFa: "گلوبندها",
    summaryFa: "آویز و زنجیر",
    descriptionFa: "گلوبندهایی برای پوشیدن هر روزه، یا برای روزهای مهم.",
  },
  "collection-earrings": {
    nameFa: "گوشواره‌ها",
    summaryFa: "آویزان و ساده",
    descriptionFa: "از گوشواره‌های کوچک و ساده تا گوشواره‌های آویزان.",
  },
  "collection-rings": {
    nameFa: "انگشترها",
    summaryFa: "روزمره و خاص",
    descriptionFa: "انگشترهایی که می‌توانید هر روز بپوشید؛ ساده، ولی خاص.",
  },
  "collection-bracelets": {
    nameFa: "دستبندها",
    summaryFa: "چوری و زنجیر",
    descriptionFa: "چوری و دستبندهای زنجیری ظریف که یکی‌یکی با دست ساخته می‌شوند.",
  },
  "collection-sets": {
    nameFa: "سیت‌ها",
    summaryFa: "زیورات هم‌طرح",
    descriptionFa: "گلوبند، انگشتر و گوشواره‌ای که با هم جور هستند و با هم پوشیده می‌شوند.",
  },
};

const tx = client.transaction();
for (const [id, fields] of Object.entries(dari)) tx.patch(id, (p) => p.set(fields));
const res = await tx.commit();
console.log(`Updated ${res.results.length} collections`);
