import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { supabaseUrl } from "./config";

/**
 * Server-only client with the secret key. It bypasses Row Level Security, so it is used for
 * exactly one job: inserting orders that the server has already validated and priced.
 * Never import this from a client component.
 */
const secretKey = process.env.SUPABASE_SECRET_KEY ?? "";

export const ordersConfigured = Boolean(supabaseUrl && secretKey);

let client: SupabaseClient | null = null;

export function serviceClient(): SupabaseClient {
  if (!ordersConfigured) throw new Error("Supabase is not configured");
  client ??= createClient(supabaseUrl, secretKey, { auth: { persistSession: false, autoRefreshToken: false } });
  return client;
}
