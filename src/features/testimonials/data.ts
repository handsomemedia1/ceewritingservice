import { createClient } from '@/utils/supabase/public';
import type { PublishedTestimonial } from './config';

/** Approved testimonials without private fields. Empty on any error so pages still render. */
export async function getPublishedTestimonials(): Promise<PublishedTestimonial[]> {
  try {
    const { data, error } = await createClient().rpc('published_testimonials');
    if (error) return [];
    return (data ?? []) as PublishedTestimonial[];
  } catch {
    return [];
  }
}
