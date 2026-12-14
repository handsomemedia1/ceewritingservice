/**
 * The services that matter most to the business (highest value, and the work we are best known for).
 * They appear first on /services, get their own spotlight at the top of the page, and carry the
 * highest sitemap priority. Order here is the order shown.
 */
export const PRIORITY_SERVICE_SLUGS = [
  'phd-thesis-writing-doctoral',
  'msc-project-dissertation-writing-postgraduate',
  'data-analysis',
  'bsc-project-writing-undergraduate',
] as const;

type Sortable = { slug?: string | null; price?: number | null; max_price?: number | null };

/** Priority services first (in the order above), then everything else from highest to lowest price. */
export function sortServicesByValue<T extends Sortable>(services: T[]): T[] {
  const rank = (s: T) => {
    const i = PRIORITY_SERVICE_SLUGS.indexOf((s.slug ?? '') as (typeof PRIORITY_SERVICE_SLUGS)[number]);
    return i === -1 ? PRIORITY_SERVICE_SLUGS.length : i;
  };
  const value = (s: T) => Number(s.max_price) || Number(s.price) || 0;
  return [...services].sort((a, b) => rank(a) - rank(b) || value(b) - value(a));
}

export function isPriorityService(slug?: string | null): boolean {
  return PRIORITY_SERVICE_SLUGS.includes((slug ?? '') as (typeof PRIORITY_SERVICE_SLUGS)[number]);
}
