/**
 * Some Myanmar ISPs block *.supabase.co, so browsers reach Supabase through
 * this path on the site's own domain (vercel.json rewrite, Vite proxy in dev).
 */
export const SUPABASE_PROXY_PATH = '/sb';

const SUPABASE_ORIGIN = /^https:\/\/[a-z0-9]+\.supabase\.co(?=\/)/;

export function viaSiteProxy(url) {
  return url ? url.replace(SUPABASE_ORIGIN, SUPABASE_PROXY_PATH) : url;
}
