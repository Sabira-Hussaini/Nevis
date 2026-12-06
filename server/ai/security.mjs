import { createClient } from "@supabase/supabase-js";

const url = process.env.VITE_SUPABASE_URL;
const key = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!url || !key) {
  throw new Error("Missing Supabase configuration.");
}

const supabase = createClient(url, key, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
    detectSessionInUrl: false
  }
});

const limits = new Map();
const WINDOW = 60000;
const MAX_REQUESTS = 10;

export async function authenticate(req) {
  const header = req.headers.authorization;

  if (!header?.startsWith("Bearer ")) {
    return null;
  }

  const token = header.slice(7).trim();

  if (!token || token.length > 8192) {
    return null;
  }

  const { data, error } = await supabase.auth.getUser(token);

  if (error || !data.user) {
    return null;
  }

  return data.user;
}

export function checkRateLimit(userId) {
  const now = Date.now();

  for (const [id, entry] of limits) {
    if (entry.expiresAt <= now) {
      limits.delete(id);
    }
  }

  let entry = limits.get(userId);

  if (!entry) {
    entry = {
      count: 0,
      expiresAt: now + WINDOW
    };

    limits.set(userId, entry);
  }

  if (entry.count >= MAX_REQUESTS) {
    return false;
  }

  entry.count += 1;

  return true;
}