import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/** Browser Supabase client. Returns null when env keys are missing —
 *  the app then falls back to the local demo-data layer and never crashes. */
let browserClient: SupabaseClient | null | undefined;

export function getSupabaseBrowser(): SupabaseClient | null {
  if (browserClient !== undefined) return browserClient;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anon) {
    browserClient = null;
    return null;
  }
  browserClient = createClient(url, anon);
  return browserClient;
}

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}
