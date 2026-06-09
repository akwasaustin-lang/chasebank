import { createClient } from "./supabaseClient";

export async function fetchCurrentUserAndProfile() {
  const supabase = createClient();
  const { data: sessionData } = await supabase.auth.getSession();
  const user = sessionData?.session?.user ?? null;

  if (!user) {
    return { user: null, profile: null };
  }

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("id, email, full_name, phone, created_at")
    .eq("id", user.id)
    .single();

  return {
    user,
    profile: error ? null : profile,
  };
}
