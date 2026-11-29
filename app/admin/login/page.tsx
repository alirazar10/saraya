import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { supabaseAuthConfigured } from "@/lib/supabase/config";
import { currentAdmin } from "@/lib/supabase/server";
import LoginForm from "./LoginForm";

// Always render on request: this page depends on who is signed in.
export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage() {
  if (supabaseAuthConfigured && (await currentAdmin())) redirect("/admin");

  return (
    <div className="mx-auto grid max-w-[400px] gap-6 py-16">
      <h1 className="h2">Sign in</h1>
      {supabaseAuthConfigured ? (
        <LoginForm />
      ) : (
        <p className="text-espresso-soft">
          Orders aren&apos;t connected yet. Add the Supabase settings (see CLAUDE.md → Setup) and redeploy.
        </p>
      )}
    </div>
  );
}
