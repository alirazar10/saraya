// Gives an existing Supabase user access to /admin (adds them to public.admins).
//
//   node --env-file=.env.local scripts/add-admin.mjs owner@example.com
//   node --env-file=.env.local scripts/add-admin.mjs owner@example.com --create   # also create the login
//
// With --create, a user is created (email already confirmed) with a random temporary password,
// which is printed once. Sign in with it, then change it in Supabase → Authentication → Users.
// Uses the secret key, so run it only on a trusted machine. Safe to re-run.
import { randomBytes } from "node:crypto";
import { createClient } from "@supabase/supabase-js";

const [email, flag] = process.argv.slice(2);
if (!email || !email.includes("@")) {
  console.error("Usage: node --env-file=.env.local scripts/add-admin.mjs <email> [--create]");
  process.exit(1);
}
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY;
if (!url || !key) {
  console.error("NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SECRET_KEY must be set (run with --env-file=.env.local).");
  process.exit(1);
}

const supabase = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });

async function findUser(address) {
  const wanted = address.toLowerCase();
  for (let page = 1; ; page++) {
    const { data, error } = await supabase.auth.admin.listUsers({ page, perPage: 200 });
    if (error) throw error;
    const hit = data.users.find((u) => u.email?.toLowerCase() === wanted);
    if (hit || data.users.length < 200) return hit ?? null;
  }
}

let user = await findUser(email);
if (!user && flag === "--create") {
  const password = randomBytes(12).toString("base64url");
  const { data, error } = await supabase.auth.admin.createUser({ email, password, email_confirm: true });
  if (error) throw error;
  user = data.user;
  console.log(`Created login for ${email}. Temporary password (shown once): ${password}`);
}
if (!user) {
  console.error(
    `No Supabase user with email ${email}. Create one in Supabase → Authentication → Users → Add user ` +
      `(tick "Auto confirm"), or re-run with --create.`,
  );
  process.exitCode = 1; // exitCode (not exit()) lets Node close open handles cleanly on Windows
} else {
  const { error } = await supabase.from("admins").upsert({ user_id: user.id }, { onConflict: "user_id" });
  if (error) throw error;
  console.log(`${email} can now sign in at /admin.`);
}
