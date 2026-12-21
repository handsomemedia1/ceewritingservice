import type { FAQ, ProcessStep, TrustIndicator } from './types';

/**
 * What makes each service page different from the others. A page without an entry here shows only
 * the short shared text, so write an entry before promoting a service.
 *
 * Rules: facts and prices must be real; examples are labelled as illustrations; we support, analyse,
 * edit and coach academic work and never offer to write it for the student.
 */
export type ClientQuote = { text: string; name: string; detail: string };

export type ServiceContent = {
  overviewHeading: string;
  overview: string[];
  /** Price guide by type of job. Only for services whose range needs explaining. */
  priceGuide?: { name: string; price: string; note: string }[];
  /** A short before and after. Always shown with a label saying it is an illustration. */
  example?: { before: string; after: string; why: string };
  audience: string[];
  deliverables: string[];
  process: ProcessStep[];
  sendUs: string[];
  trust: TrustIndicator[];
  faqs: FAQ[];
  /** A published client quote for this exact service. */
  quote?: ClientQuote;
  guides: { href: string; label: string }[];
};

export const steps = (...items: [string, string][]): ProcessStep[] => items.map(([title, desc], i) => ({ step: i + 1, title, desc }));

export const PRIVATE: TrustIndicator = { icon: 'lock', title: 'Your files stay private', desc: 'We use your documents only for your work, and you can ask us to delete them afterwards.' };
export const REVISIONS: TrustIndicator = { icon: 'check', title: '7 days of revisions', desc: 'If something does not match what we agreed, tell us within 7 days of delivery and we correct it at no extra cost.' };
