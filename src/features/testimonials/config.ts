export const TESTIMONIAL_SERVICES = [
  'Thesis or Dissertation',
  'Research Proposal',
  'Data Analysis',
  'Editing and Proofreading',
  'Plagiarism and AI Check',
  'Journal Publication',
  'CV or Cover Letter',
  'SOP and Scholarship Application',
  'Assignment or Term Paper',
  'Other',
] as const;

export const TESTIMONIAL_LEVELS = [
  { value: 'undergraduate', label: 'Undergraduate' },
  { value: 'masters', label: 'Masters' },
  { value: 'phd', label: 'PhD' },
  { value: 'professional', label: 'Professional' },
  { value: 'other', label: 'Other' },
] as const;

export type NameDisplay = 'full' | 'initial' | 'anonymous';

export const NAME_DISPLAY_OPTIONS: { value: NameDisplay; label: string; note: string }[] = [
  { value: 'full', label: 'Show my full name', note: 'Your name, plus a photo and LinkedIn if you add them.' },
  { value: 'initial', label: 'First name and initial only', note: 'For example, "Amaka O."' },
  { value: 'anonymous', label: 'Keep me anonymous', note: 'Shown as an anonymous client with your level, field and country. No name, photo, institution or LinkedIn.' },
];

export type PublishedTestimonial = {
  id: string;
  display_name: string | null;
  name_display: NameDisplay;
  level: string | null;
  field_of_study: string | null;
  country: string | null;
  institution: string | null;
  service: string;
  rating: number;
  headline: string | null;
  quote: string;
  outcome: string | null;
  photo_path: string | null;
  linkedin_url: string | null;
  verified: boolean;
  featured: boolean;
  service_month: string | null;
  approved_at: string | null;
};

export const PHOTO_BUCKET = 'testimonial-photos';

export function levelLabel(level: string | null) {
  return TESTIMONIAL_LEVELS.find((l) => l.value === level)?.label ?? null;
}

/** Mirrors the display-name rule in published_testimonials(). */
export function previewName(fullName: string, mode: NameDisplay) {
  const name = fullName.trim().replace(/\s+/g, ' ');
  if (mode === 'anonymous' || !name) return 'Anonymous client';
  if (mode === 'full') return name;
  const parts = name.split(' ');
  return parts.length > 1 ? `${parts[0]} ${parts[parts.length - 1][0].toUpperCase()}.` : parts[0];
}

export function photoUrl(path: string) {
  return `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${PHOTO_BUCKET}/${path}`;
}

/**
 * Ends a quote at its last full sentence when it stops mid-sentence (long pasted
 * testimonials hit the length limit). With maxChars, also shortens it for previews.
 */
export function tidyQuote(quote: string, maxChars?: number): { text: string; shortened: boolean } {
  let text = quote.trim();
  let shortened = false;
  if (maxChars && text.length > maxChars) {
    text = text.slice(0, maxChars);
    shortened = true;
  }
  if (!/[.!?…"”')]$/.test(text)) {
    const lastEnd = Math.max(text.lastIndexOf('. '), text.lastIndexOf('! '), text.lastIndexOf('? '), text.lastIndexOf('.\n'));
    if (lastEnd > text.length * 0.4) {
      text = text.slice(0, lastEnd + 1);
      shortened = true;
    } else if (shortened) {
      text = text.replace(/\s+\S*$/, '') + '…';
    }
  }
  return { text, shortened };
}

/** Best first: featured, verified, with a photo, named, with a result. */
export function rankTestimonials(items: PublishedTestimonial[]) {
  const score = (t: PublishedTestimonial) =>
    (t.featured ? 16 : 0) + (t.verified ? 8 : 0) + (t.photo_path ? 4 : 0) +
    (t.name_display !== 'anonymous' ? 2 : 0) + (t.outcome ? 1 : 0);
  return [...items].sort((a, b) => score(b) - score(a));
}

/** Which testimonial services belong on each service page. */
export const SERVICE_PAGE_TESTIMONIALS: Record<string, string[]> = {
  'data-analysis': ['Data Analysis'],
  'bsc-project-writing-undergraduate': ['Thesis or Dissertation', 'Data Analysis', 'Research Proposal', 'Editing and Proofreading'],
  'msc-project-dissertation-writing-postgraduate': ['Thesis or Dissertation', 'Data Analysis', 'Research Proposal', 'Editing and Proofreading'],
  'phd-thesis-writing-doctoral': ['Thesis or Dissertation', 'Data Analysis', 'Research Proposal', 'Editing and Proofreading'],
  'grant-proposal': ['Research Proposal'],
  'plagiarism-ai-detection': ['Plagiarism and AI Check'],
  'ai-content-humanizing': ['Plagiarism and AI Check'],
  'paraphrasing-rewriting': ['Editing and Proofreading', 'Plagiarism and AI Check'],
  'cv-resume-writing': ['CV or Cover Letter'],
  'cover-letter-writing': ['CV or Cover Letter'],
  'linkedin-optimization': ['CV or Cover Letter'],
  'statement-of-purpose': ['SOP and Scholarship Application'],
  'scholarship-essay': ['SOP and Scholarship Application'],
  'personal-statement': ['SOP and Scholarship Application'],
  'recommendation-letter-writing': ['SOP and Scholarship Application'],
};

export function monthLabel(month: string | null) {
  if (!month || !/^\d{4}-\d{2}$/.test(month)) return null;
  const [y, m] = month.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });
}
