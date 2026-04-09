import { createClient } from '@supabase/supabase-js';

/**
 * Server-side Supabase client for use in Server Components.
 * Safe to call during SSR — no browser APIs used.
 */
export const createServerClient = () =>
  createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
