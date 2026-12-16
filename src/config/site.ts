export const SITE_URL = 'https://ceewriting.com';
export const SITE_NAME = 'Cee Writing';
export const SITE_EMAIL = 'ceewritingservices@gmail.com';
export const SITE_PHONE = '+2349056752549';
export const WHATSAPP_URL = 'https://wa.me/2349056752549';
export const TELEGRAM_CHANNEL_URL = 'https://t.me/ceewritingservice';
/** The business's Google profile: the share link people open, and the permanent ID search engines use. */
export const GOOGLE_PROFILE_URL = 'https://share.google/ZLmQmhB3IZdn6lOEv';
export const GOOGLE_PROFILE_ENTITY_URL = 'https://www.google.com/search?kgmid=/g/11nb6xtvdx';
/** Where we meet clients in person, by appointment. All in Ibadan. */
export const MEETING_AREAS = ['University of Ibadan', 'Gate', 'Bodija', 'Ojoo', 'Iwo Road'];
export const DEFAULT_OG_IMAGE = '/images/og-default.png';

/** Public pages are cached and refreshed on this interval (seconds). */
export const CONTENT_REVALIDATE_SECONDS = 1800;

/** WhatsApp chat link with a pre-filled message, so visitors only have to tap Send. */
export function whatsappLink(message: string): string {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}

/** Opening line for a free-consultation chat. `topic` says what the visitor was looking at. */
export function consultationMessage(topic?: string): string {
  return topic
    ? `Hi Cee Writing, I'd like a free consultation about ${topic}. My question is: `
    : `Hi Cee Writing, I'd like a free consultation. My question is: `;
}

export const WHATSAPP_CTA_LABEL = 'Chat with us on WhatsApp';
export const WHATSAPP_CTA_NOTE = 'Free consultation · Quick reply · No obligation';
