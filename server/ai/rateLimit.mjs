import { createClient } from "@supabase/supabase-js";

export async function checkPersistentRateLimit(req) {
  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  const authorization = req.headers.authorization;

  if (!url || !key || !authorization?.startsWith("Bearer ")) {
    throw new Error("Missing rate limit configuration.");
  }

  const supabase = createClient(url, key, {
    global: {
      headers: {
        Authorization: authorization
      }
    },
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false
    }
  });

  const { data, error } = await supabase.rpc(
    "check_ai_rate_limit"
  );

  if (error || typeof data !== "boolean") {
    throw new Error("Rate limit service unavailable.");
  }

  return data;
}
