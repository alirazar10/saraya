import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import { isRtl, type Locale } from "@/i18n/routing";
import { getProduct } from "@/lib/catalog";
import type { ProductImage } from "@/lib/catalog/types";
import { availabilityLabel } from "@/lib/catalog/utils";
import { formatPrice } from "@/lib/format";
import { shapeDariWords } from "@/lib/og/shape-dari";

/**
 * The picture shown when a product link is shared (WhatsApp, Instagram DMs, Facebook…): the product photo
 * beside its name and price on the brand's ivory, with the wordmark. 1200×630, the size these apps expect.
 * Built with each product page at build time; new products get theirs on first share.
 */

const size = { width: 1200, height: 630 };
const PHOTO_W = 504; // 4:5 portrait at full height, matching how the photos are shot

const c = { ivory: "#F7F0E5", beige: "#E5D5BF", gold: "#B88635", espresso: "#493021", soft: "#5e4636" };

type Params = { locale: Locale; slug: string };

export async function generateImageMetadata({ params }: { params: Params }) {
  const p = await getProduct(params.slug, params.locale);
  return [{ id: "card", size, contentType: "image/png", alt: p ? `${p.name} · SARAYA` : "SARAYA" }];
}

const asset = (file: string) => readFile(join(process.cwd(), "assets/og", file));

/** The photo cropped to the 4:5 panel on Sanity's CDN, centred on the editor's hotspot, as JPEG (PNG/JPEG only here). */
function photoUrl(img: ProductImage) {
  const url = new URL(img.src);
  url.searchParams.set("w", String(PHOTO_W * 2));
  url.searchParams.set("h", String(size.height * 2));
  url.searchParams.set("fit", "crop");
  url.searchParams.set("fm", "jpg");
  const [x, y] = (img.position ?? "").match(/[\d.]+/g)?.map((n) => Number(n) / 100) ?? [];
  if (x != null && y != null) {
    url.searchParams.set("crop", "focalpoint");
    url.searchParams.set("fp-x", x.toFixed(3));
    url.searchParams.set("fp-y", y.toFixed(3));
  }
  return url.toString();
}

const arabicScript = /[؀-ۿ]/;

/**
 * Text for the card. The image renderer joins Persian letters correctly but always lays words out
 * left to right, so Dari text is split into words and placed right to left here (wrapping included).
 */
function Words({ text, rtl, style }: { text: string; rtl: boolean; style: React.CSSProperties }) {
  // A word space, at roughly the width Vazirmatn's own space has.
  const space = Math.round(Number(style.fontSize ?? 24) * 0.26);
  if (!rtl || !arabicScript.test(text)) return <div style={{ display: "flex", ...style }}>{text}</div>;
  return (
    <div style={{ display: "flex", flexDirection: "row-reverse", flexWrap: "wrap", width: "100%", ...style }}>
      {shapeDariWords(text).map((w, i) => (
        // The gap sits on the left of each word, so a wrapped line still starts flush right.
        <span key={i} style={{ marginLeft: space }}>
          {w}
        </span>
      ))}
    </div>
  );
}

export default async function Image({ params }: { params: Promise<Params> }) {
  const { locale, slug } = await params;
  const product = await getProduct(slug, locale);
  const rtl = isRtl(locale);
  const t = await getTranslations({ locale, namespace: "site" });

  const [logo, display, body, bodyBold, dari, dariBold] = await Promise.all([
    asset("logo-wordmark.png"),
    asset("cormorant-400.ttf"),
    asset("lato-400.ttf"),
    asset("lato-700.ttf"),
    asset("vazirmatn-400.ttf"),
    asset("vazirmatn-700.ttf"),
  ]);

  const photo = product?.images[0];
  const name = product?.name ?? "SARAYA";
  const price = product ? formatPrice(product.price, locale) : "";
  const note = product ? availabilityLabel(product, locale) : t("location");
  const head = rtl ? "Vazirmatn" : "Cormorant";
  const text = rtl ? "Vazirmatn" : "Lato";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: rtl ? "row-reverse" : "row",
          background: c.ivory,
          color: c.espresso,
          fontFamily: text,
        }}
      >
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element -- rendered to PNG, not a web page
          <img src={photoUrl(photo)} width={PHOTO_W} height={size.height} style={{ objectFit: "cover" }} alt="" />
        ) : (
          <div style={{ width: PHOTO_W, height: "100%", background: c.beige }} />
        )}

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: rtl ? "flex-end" : "flex-start",
            padding: "64px 72px",
            borderLeft: rtl ? "none" : `1px solid ${c.gold}`,
            borderRight: rtl ? `1px solid ${c.gold}` : "none",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`data:image/png;base64,${logo.toString("base64")}`} width={214} height={58} alt="" />

          <div style={{ flex: 1, width: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: rtl ? "flex-end" : "flex-start" }}>
            {product?.collectionName && (
              <Words
                text={product.collectionName}
                rtl={rtl}
                style={{
                  fontSize: rtl ? 26 : 18,
                  fontWeight: 700,
                  letterSpacing: rtl ? 0 : 5,
                  textTransform: rtl ? "none" : "uppercase",
                  color: c.soft,
                  marginBottom: 18,
                }}
              />
            )}
            <Words
              text={name}
              rtl={rtl}
              style={{
                fontFamily: head,
                fontSize: rtl ? 54 : 70,
                lineHeight: rtl ? 1.5 : 1.05,
                maxWidth: 560,
                
              }}
            />
            <div style={{ width: 64, height: 1, background: c.gold, margin: "30px 0" }} />
            {price && <Words text={price} rtl={rtl} style={{ fontSize: rtl ? 32 : 30, fontWeight: 700 }} />}
            {note && <Words text={note} rtl={rtl} style={{ fontSize: rtl ? 24 : 22, color: c.soft, marginTop: 8 }} />}
          </div>

          <div style={{ fontSize: 20, color: c.soft, letterSpacing: 1, fontFamily: "Lato" }}>sarayastudio.com</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Cormorant", data: display, weight: 400, style: "normal" },
        { name: "Lato", data: body, weight: 400, style: "normal" },
        { name: "Lato", data: bodyBold, weight: 700, style: "normal" },
        { name: "Vazirmatn", data: dari, weight: 400, style: "normal" },
        { name: "Vazirmatn", data: dariBold, weight: 700, style: "normal" },
      ],
    },
  );
}
