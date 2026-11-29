"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isOrderStatus } from "@/lib/orders/status";
import { supabaseAuthConfigured } from "@/lib/supabase/config";
import { currentAdmin, userClient } from "@/lib/supabase/server";

export type LoginState = { error?: string };

export async function signIn(_prev: LoginState, formData: FormData): Promise<LoginState> {
  if (!supabaseAuthConfigured) return { error: "Supabase is not set up yet." };
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { error: "Enter your email and password." };

  const supabase = await userClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: "That email and password don't match an account." };

  if (!(await currentAdmin())) {
    await supabase.auth.signOut();
    return { error: "This account doesn't have access to orders." };
  }
  redirect("/admin");
}

export async function signOut() {
  const supabase = await userClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

/** Updates an order's status and private note. Row Level Security also enforces admin-only updates. */
export async function updateOrder(formData: FormData) {
  if (!(await currentAdmin())) redirect("/admin/login");

  const id = String(formData.get("id") ?? "");
  const status = formData.get("status");
  const adminNote = String(formData.get("admin_note") ?? "").slice(0, 2000);
  if (!id || !isOrderStatus(status)) return;

  const supabase = await userClient();
  const { error } = await supabase.from("orders").update({ status, admin_note: adminNote || null }).eq("id", id);
  if (error) console.error("Could not update order", error);
  revalidatePath("/admin");
}
