'use server';

import { createClient } from '@/utils/supabase/public';
import { PHOTO_BUCKET, TESTIMONIAL_LEVELS, TESTIMONIAL_SERVICES, type NameDisplay } from '@/features/testimonials/config';

export type ShareState = { ok: boolean; error?: string; fieldErrors?: Record<string, string> };

const MAX_PHOTO_BYTES = 900 * 1024; // The form shrinks photos in the browser first.
const PHOTO_TYPES: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };

function text(form: FormData, key: string, max: number) {
  const value = form.get(key);
  if (typeof value !== 'string') return null;
  const trimmed = value.trim().replace(/\s+\n/g, '\n');
  return trimmed ? trimmed.slice(0, max) : null;
}

export async function submitTestimonial(_prev: ShareState, form: FormData): Promise<ShareState> {
  // Bots fill every field; people never see this one.
  if (text(form, 'website', 200)) return { ok: true };

  const fieldErrors: Record<string, string> = {};

  const nameDisplay = text(form, 'name_display', 20) as NameDisplay | null;
  const fullName = text(form, 'full_name', 120);
  const email = text(form, 'email', 200)?.toLowerCase() ?? null;
  const whatsapp = text(form, 'whatsapp', 25);
  const service = text(form, 'service', 80);
  const ratingRaw = Number(form.get('rating'));
  const quote = text(form, 'quote', 1500);
  const level = text(form, 'level', 20);
  const serviceMonth = text(form, 'service_month', 7);
  let linkedin = text(form, 'linkedin_url', 200);

  if (!nameDisplay || !['full', 'initial', 'anonymous'].includes(nameDisplay)) fieldErrors.name_display = 'Choose how your name should appear.';
  if (!fullName || fullName.length < 2) fieldErrors.full_name = 'Enter your full name. It is only used to verify you.';
  if (!email && !whatsapp) fieldErrors.email = 'Add an email or a WhatsApp number so we can confirm it was you.';
  if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) fieldErrors.email = 'That email address does not look right.';
  if (whatsapp && !/^\+?[0-9 ()-]{7,25}$/.test(whatsapp)) fieldErrors.whatsapp = 'Use digits only, with your country code.';
  if (!service || !(TESTIMONIAL_SERVICES as readonly string[]).includes(service)) fieldErrors.service = 'Choose the service you used.';
  if (!Number.isInteger(ratingRaw) || ratingRaw < 1 || ratingRaw > 5) fieldErrors.rating = 'Choose a rating from 1 to 5.';
  if (!quote || quote.length < 30) fieldErrors.quote = 'Please write at least 30 characters about your experience.';
  if (level && !TESTIMONIAL_LEVELS.some((l) => l.value === level)) fieldErrors.level = 'Choose your level.';
  if (serviceMonth && !/^\d{4}-\d{2}$/.test(serviceMonth)) fieldErrors.service_month = 'Choose a month.';
  if (form.get('consent') !== 'on') fieldErrors.consent = 'Please confirm we may publish your testimonial.';

  if (linkedin && nameDisplay !== 'anonymous') {
    if (!/^https?:\/\//i.test(linkedin)) linkedin = `https://${linkedin}`;
    linkedin = linkedin.replace(/^http:\/\//i, 'https://');
    if (!/^https:\/\/([a-z]{2,3}\.)?linkedin\.com\//i.test(linkedin)) fieldErrors.linkedin_url = 'Use a linkedin.com profile link.';
  } else {
    linkedin = null;
  }

  const photo = form.get('photo');
  const hasPhoto = nameDisplay !== 'anonymous' && photo instanceof File && photo.size > 0;
  if (hasPhoto) {
    if (!PHOTO_TYPES[photo.type]) fieldErrors.photo = 'Use a JPG, PNG or WebP photo.';
    else if (photo.size > MAX_PHOTO_BYTES) fieldErrors.photo = 'That photo is too large. Try a smaller one.';
  }

  if (Object.keys(fieldErrors).length) {
    return { ok: false, error: 'Please check the highlighted fields.', fieldErrors };
  }

  const supabase = createClient({ fresh: true });

  let photoPath: string | null = null;
  if (hasPhoto) {
    const file = photo as File;
    photoPath = `pending/${crypto.randomUUID()}.${PHOTO_TYPES[file.type]}`;
    const { error } = await supabase.storage.from(PHOTO_BUCKET).upload(photoPath, file, { contentType: file.type, upsert: false });
    if (error) {
      console.error('Testimonial photo upload failed:', error.message);
      return { ok: false, error: 'We could not upload your photo. Try again without it, or use a smaller image.' };
    }
  }

  const showInstitution = form.get('show_institution') === 'on';
  const { error } = await supabase.from('testimonials').insert({
    full_name: fullName,
    email,
    whatsapp,
    order_ref: text(form, 'order_ref', 80),
    service_month: serviceMonth,
    name_display: nameDisplay,
    level,
    field_of_study: text(form, 'field_of_study', 100),
    country: text(form, 'country', 60),
    institution: text(form, 'institution', 150),
    show_institution: nameDisplay !== 'anonymous' && showInstitution,
    service,
    rating: ratingRaw,
    headline: text(form, 'headline', 120),
    quote,
    outcome: text(form, 'outcome', 160),
    photo_path: photoPath,
    linkedin_url: linkedin,
    consent_publish: true,
  });

  if (error) {
    console.error('Testimonial insert failed:', error.message);
    if (photoPath) await supabase.storage.from(PHOTO_BUCKET).remove([photoPath]).catch(() => {});
    return { ok: false, error: 'Something went wrong saving your testimonial. Please try again in a moment.' };
  }

  return { ok: true };
}
