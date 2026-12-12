'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/utils/supabase/server';

/** Refreshes the public testimonials page after a moderation change. Admins only. */
export async function refreshPublicTestimonials() {
  const supabase = await createClient();
  const { data: isAdmin } = await supabase.rpc('is_admin');
  if (isAdmin !== true) return { ok: false };
  revalidatePath('/testimonials');
  revalidatePath('/');
  revalidatePath('/services/[slug]', 'page');
  return { ok: true };
}
