import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import { SANITY_TAG } from "@/lib/catalog/sanity";

/**
 * Called by a Sanity webhook whenever content is published, so changes appear on the site
 * straight away instead of within the 5-minute fallback.
 * Webhook URL: https://<your-site>/api/revalidate?secret=<SANITY_REVALIDATE_SECRET>
 */
export async function POST(request: NextRequest) {
  const expected = process.env.SANITY_REVALIDATE_SECRET ?? "";
  const given = request.nextUrl.searchParams.get("secret") ?? "";
  const ok =
    expected.length > 0 &&
    given.length === expected.length &&
    timingSafeEqual(Buffer.from(given), Buffer.from(expected));
  if (!ok) return Response.json({ revalidated: false }, { status: 401 });

  revalidateTag(SANITY_TAG, { expire: 0 });
  return Response.json({ revalidated: true, now: Date.now() });
}
