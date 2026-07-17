import Constants from "expo-constants";
import { createClient } from "@supabase/supabase-js";

const config = Constants.expoConfig?.extra ?? Constants.manifest?.extra ?? {};
const SUPABASE_URL = config.SUPABASE_URL ?? "https://xjgxshylewwfksblvukk.supabase.co";
const SUPABASE_ANON_KEY = config.SUPABASE_ANON_KEY ?? "<REPLACE_WITH_SUPABASE_ANON_KEY>";

if (!config.SUPABASE_URL || !config.SUPABASE_ANON_KEY) {
  console.warn(
    "Supabase is not fully configured. Set SUPABASE_URL and SUPABASE_ANON_KEY in app.json extra."
  );
}

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
export const isSupabaseConfigured = Boolean(config.SUPABASE_URL && config.SUPABASE_ANON_KEY);
