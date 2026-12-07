import { createClient as createSupabaseClient } from '@supabase/supabase-js';

/**
 * Cookie-less client for public, read-only content. Reading cookies would force every
 * page to render per request, so public pages use this client and can be cached.
 */
export function createClient(options: { fresh?: boolean } = {}) {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      auth: { persistSession: false, autoRefreshToken: false },
      // fresh: skip Next's data cache, which can keep serving an old query result
      // (the sitemap missed newly published posts for days because of it).
      ...(options.fresh
        ? { global: { fetch: (input: RequestInfo | URL, init?: RequestInit) => fetch(input, { ...init, cache: 'no-store' }) } }
        : {}),
    },
  );
}
