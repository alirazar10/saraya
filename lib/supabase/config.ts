// Supabase settings. Orders are only recorded when these are set; without them the bag
// still sends the WhatsApp message, just without an order number.
//
// Supabase's newer "publishable" / "secret" keys and the legacy "anon" / "service_role" keys both work.
export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const supabasePublishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";

/** True when the admin area (login + order list) can work. */
export const supabaseAuthConfigured = Boolean(supabaseUrl && supabasePublishableKey);
