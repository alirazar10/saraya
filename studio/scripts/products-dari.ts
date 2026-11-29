// One-off: adds Afghan Dari names, descriptions and materials to the products (only the *Fa fields;
// English is untouched). The Dari says only what the English says; no new facts.
// Run: npx sanity exec scripts/products-dari.ts --with-user-token
import { getCliClient } from "sanity/cli";

const client = getCliClient({ apiVersion: "2025-02-19" });

type Dari = { nameFa: string; descriptionFa: string; materialsFa?: string };

const dari: Record<string, Dari> = {
  "product-black-teardrop-necklace": {
    nameFa: "گلوبند نگین اشکی سیاه",
    descriptionFa: "یک نگین سیاه اشکی‌شکل در قاب باریک، روی زنجیر نقش‌دار.",
  },
  "product-butterfly-bracelet": {
    nameFa: "دستبند پروانه",
    descriptionFa: "دستبند زنجیری ظریف با آویزهای کوچک پروانه و گل، در قطی تحفه.",
  },
  "product-classic-band-rings": {
    nameFa: "حلقه‌های ساده",
    descriptionFa: "حلقه‌های صاف و براق. در عکس، یک جفت به رنگ طلایی و نقره‌ای دیده می‌شود.",
  },
  "product-cloud-necklace": {
    nameFa: "گلوبند ابر",
    descriptionFa: "آویز شاد ابر و آفتاب روی زنجیر ظریف.",
  },
  "product-clover-necklace": {
    nameFa: "گلوبند شبدر",
    descriptionFa: "سه شبدر کوچک روی یک زنجیر ظریف.",
  },
  "product-disc-and-clover-rings": {
    nameFa: "انگشترهای دایره و شبدر",
    descriptionFa: "انگشترهای ظریف با یک دایرهٔ کوچک یا شبدر. می‌توانید چند تا را با هم بپوشید یا تنها.",
  },
  "product-flower-pendant-necklace": {
    nameFa: "گلوبند آویز گل",
    descriptionFa: "آویز سادهٔ یک گل باز روی زنجیر ظریف.",
  },
  "product-flower-stud-earrings": {
    nameFa: "گوشوارهٔ گل کوچک",
    descriptionFa: "گوشواره‌های گل که با دست شکل داده شده‌اند و گلبرگ‌های نرم و نقش‌دار دارند.",
  },
  "product-four-leaf-clover-earrings": {
    nameFa: "گوشوارهٔ شبدر چهاربرگ",
    descriptionFa: "گوشوارهٔ آویزان شبدر چهاربرگ با قلاب ساده؛ کمی خوش‌شانسی برای هر روز.",
    materialsFa: "برنج دست‌ساز",
  },
  "product-infinity-initials-necklace": {
    nameFa: "گلوبند بی‌نهایت با حروف نام",
    descriptionFa: "آویزی به شکل بی‌نهایت با دو حرف اول نام. با حروفی که شما انتخاب می‌کنید، فرمایشی ساخته می‌شود.",
  },
  "product-lapis-dream-set": {
    nameFa: "سیت لاجورد خیال",
    descriptionFa: "یک سیت هم‌طرح از گلوبند، انگشتر و گوشواره که هر کدام نگین لاجورد دارد. دست‌ساز، کلاسیک و تک.",
    materialsFa: "لاجورد",
  },
  "product-lapis-pendant-necklace": {
    nameFa: "گلوبند آویز لاجورد",
    descriptionFa: "نگین لاجورد در قاب کنگره‌دار، آویزان از یک زنجیر درشت.",
    materialsFa: "لاجورد، برنج",
  },
  "product-large-flower-earrings": {
    nameFa: "گوشوارهٔ گل بزرگ",
    descriptionFa: "گوشواره‌های گل بزرگ با گلبرگ‌های چندلایه که با دست نقش‌دار شده‌اند.",
  },
  "product-leaf-and-daisy-necklace": {
    nameFa: "گلوبند برگ و گل مینا",
    descriptionFa: "یک شاخهٔ برگ با گل مینای کوچکی که زیر آن آویزان است.",
  },
  "product-oval-stone-ring": {
    nameFa: "انگشتر نگین بیضوی",
    descriptionFa: "یک نگین بزرگ بیضوی در قاب کنگره‌دار، روی حلقه‌ای با نقش بافته.",
  },
  "product-persian-calligraphy-name-necklace": {
    nameFa: "گلوبند نام با خطاطی فارسی",
    descriptionFa: "نامی که به خط خوش فارسی نوشته و با دست به شکل آویز بریده می‌شود. نام را در یادداشت فرمایش بنویسید تا طرح را با هم تأیید کنیم.",
  },
  "product-personalised-name-necklace": {
    nameFa: "گلوبند نام",
    descriptionFa: "گلوبند نام که فرمایشی و با دست ساخته می‌شود؛ نام به خط روان روی زنجیر ظریف. نام دلخواه‌تان را هنگام فرمایش در یادداشت بنویسید. پیش از شروع کار، طرح را با شما تأیید می‌کنیم.",
  },
  "product-red-stone-ring-and-earrings-set": {
    nameFa: "سیت انگشتر و گوشوارهٔ نگین سرخ",
    descriptionFa: "انگشتر و گوشوارهٔ آویزان با نگین‌های سرخ مستطیل که با هم جور هستند، و ستاره‌های کوچک در بالای آن‌ها.",
  },
  "product-silhouette-and-leaves-necklace": {
    nameFa: "گلوبند نیم‌رخ و برگ",
    descriptionFa: "نیم‌رخ یک زن در میان برگ‌ها، که با دست به شکل یک آویز بزرگ و چشم‌گیر بریده شده است.",
  },
  "product-silver-band-ring": {
    nameFa: "حلقهٔ نقره‌ای",
    descriptionFa: "یک حلقهٔ سادهٔ گرد برای هر روز.",
  },
  "product-swan-pendant-necklace": {
    nameFa: "گلوبند آویز قو",
    descriptionFa: "آویز زیبای قو روی زنجیر ظریف.",
  },
  "product-three-leaf-clover-earrings": {
    nameFa: "گوشوارهٔ شبدر سه‌برگ",
    descriptionFa: "گوشوارهٔ آویزان شبدر سه‌برگ با قلاب ساده.",
    materialsFa: "برنج دست‌ساز",
  },
  "product-two-sided-initial-necklace": {
    nameFa: "گلوبند دوطرفهٔ نگین و حرف",
    descriptionFa: "یک آویز با دو رو: نگین آبی بیضوی در پیش‌رو و یک حرف در پشت. حرف دلخواه‌تان را در یادداشت فرمایش بنویسید.",
  },
  "product-yellow-stone-ring": {
    nameFa: "انگشتر نگین زرد",
    descriptionFa: "نگین بیضوی زرد روشن در قاب کلاسیک پنجه‌ای.",
  },
};

const tx = client.transaction();
for (const [id, fields] of Object.entries(dari)) tx.patch(id, (p) => p.set(fields));
const res = await tx.commit();
console.log(`Updated ${res.results.length} products`);
