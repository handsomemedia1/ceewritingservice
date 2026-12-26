import type { ServiceDetail } from './types';

/**
 * Services kept in code, and corrections to the short descriptions stored in the database.
 * Every public list runs its rows through these, so all pages say the same thing.
 */

/**
 * Descriptions that replace the stored one. Never promise a result we do not control
 * (a job, an admission, a grant, a detector score).
 */
const DESCRIPTIONS: Record<string, string> = {
  'ai-content-humanizing': 'We edit stiff, AI-sounding drafts by hand so they read clearly and carry your own meaning.',
  'grant-proposal': 'Clear proposals for NGOs, startups and researchers, matched to the call you are answering.',
  'recommendation-letter-writing': 'A draft your referee can check, change and approve before signing, built from facts they can confirm.',
  'cv-resume-writing': 'A clear CV that shows what you have done and fits the job you want.',
  'scholarship-essay': 'Feedback and coaching on your own essays for Chevening, Commonwealth, DAAD and more.',
  'statement-of-purpose': 'Your own story, better structured, for master’s and PhD applications.',
  'bsc-project-writing-undergraduate': 'Support for your final year project, from topic and proposal to Chapter 4, corrections and defence.',
  'msc-project-dissertation-writing-postgraduate': 'Support with methodology, literature, analysis, corrections and defence for your dissertation.',
  'phd-thesis-writing-doctoral': 'Support with design, analysis, chapter reviews, corrections and viva for doctoral researchers.',
};

/**
 * Names that replace the stored one, so the price list promises what the service pages promise:
 * support, analysis and editing, not work written for a student to submit.
 */
const NAMES: Record<string, string> = {
  'phd-thesis-writing-doctoral': 'PhD Thesis Support',
  'msc-project-dissertation-writing-postgraduate': 'Master’s Thesis and Dissertation Support',
  'bsc-project-writing-undergraduate': 'Final Year Project Support',
  'ai-content-humanizing': 'Human Editing of AI Drafts',
  'plagiarism-ai-detection': 'Plagiarism and AI Check',
  'recommendation-letter-writing': 'Recommendation Letter Draft',
};

/** Sold but not yet a row in the database. A database row with the same slug wins. */
const CODE_SERVICES = [
  {
    id: 'business-plan',
    slug: 'business-plan',
    name: 'Business Plan',
    desc_text: 'A business plan for a bank, an investor, a grant or yourself, built from your real numbers.',
    price: 50000,
    max_price: 150000,
    currency: 'NGN',
    pricing_type: null,
    pricing_unit: null,
    created_at: '2026-12-21T00:00:00Z',
  },
];
/** The new service joins the same category as this one. */
const BUSINESS_SIBLING = 'business-proposal';

type Row = { slug?: string | null; name?: string | null; desc_text?: string | null };

/** One row of the services table, read with select('*'). The rich columns do not exist yet, so all are optional. */
export type ServiceRow = Partial<ServiceDetail> & Pick<ServiceDetail, 'id' | 'name' | 'slug' | 'desc_text'> & {
  price?: number | null; max_price?: number | null; currency?: string | null;
  pricing_type?: string | null; pricing_unit?: string | null;
  categories?: { title?: string } | null;
};

export function correctService<T extends Row>(service: T): T {
  const text = service.slug ? DESCRIPTIONS[service.slug] : undefined;
  const name = service.slug ? NAMES[service.slug] : undefined;
  return { ...service, ...(text ? { desc_text: text } : {}), ...(name ? { name } : {}) };
}

/** All services for a public list: stored rows with corrected text, plus the ones kept in code. */
export function withSiteServices<T extends Row>(rows: T[]): T[] {
  // An empty list means the query failed or nothing is set up; do not hide that behind one service.
  if (rows.length === 0) return rows;
  const sibling = rows.find((r) => r.slug === BUSINESS_SIBLING) as Record<string, unknown> | undefined;
  const extra = CODE_SERVICES.filter((c) => !rows.some((r) => r.slug === c.slug)).map(
    (c) => ({ ...c, category_id: sibling?.category_id, categories: sibling?.categories }) as unknown as T,
  );
  return [...rows.map(correctService), ...extra];
}

export function codeService(slug: string): ServiceRow | null {
  const service = CODE_SERVICES.find((c) => c.slug === slug);
  return service ? { ...service, categories: { title: 'Business Writing' } } : null;
}
