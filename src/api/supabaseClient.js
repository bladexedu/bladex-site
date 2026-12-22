import { createClient } from '@supabase/supabase-js';
import { SUPABASE_PROXY_PATH } from '@/api/supabaseProxy';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const clientUrl = supabaseUrl && typeof window !== 'undefined'
  ? `${window.location.origin}${SUPABASE_PROXY_PATH}`
  : supabaseUrl;

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(clientUrl, supabaseAnonKey, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    })
  : null;
