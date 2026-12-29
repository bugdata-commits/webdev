import { createClient } from "@supabase/supabase-js";

const config = typeof window !== "undefined" ? window : {};
const url = import.meta.env.VITE_SUPABASE_URL || config.BUGDATA_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY || config.BUGDATA_SUPABASE_PUBLISHABLE_KEY;
if (!url || !key) throw new Error("Missing public Supabase configuration.");

export const supabase = createClient(url, key, {
  auth: { autoRefreshToken: true, persistSession: true, detectSessionInUrl: true },
});
