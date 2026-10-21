export function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = [process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY].map((value) => value?.trim()).find((value) => value);
  if (!url || !key || url.includes("your-project") || key.includes("replace_me")) return null;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" && parsed.hostname.endsWith(".supabase.co") ? { url: parsed.origin, key } : null;
  } catch {
    return null;
  }
}
