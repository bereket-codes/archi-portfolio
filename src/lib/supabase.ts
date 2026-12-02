import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

/**
 * The browser client. The anon key is meant to be public: every table has row
 * level security, so a visitor can only read what is published and write what
 * they own. The service_role key must never appear in this app.
 */
export const supabase = createClient(url || "http://localhost:54321", anonKey || "unconfigured", {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

export const isSupabaseConfigured = Boolean(url && anonKey);

export const CONFIG_ERROR =
  "Database not connected. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY — in .env.local locally, or in your host's environment variables (Vercel → Settings → Environment Variables) followed by a redeploy.";
