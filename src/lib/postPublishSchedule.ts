export type PublishPostItem = {
  batch: number;
  batch_name: string;
  slug: string;
  title: string;
  meta_title: string;
  meta_description: string;
  focus_keyword: string;
  tags: string[];
  featured_image: string;
  content: string;
  /** Set for urgent batches: due on this day instead of joining the daily rollout. */
  publish_on?: string;
};

export type ScheduledPost = PublishPostItem & {
  scheduledDate: string;
};

export const ELIJAH_AUTHOR_ID = '25b1768e-eae0-451c-aa76-b62f0dedb70a';

/** Articles published before this day are being replaced, so they receive a fresh date when republished. */
export const REWRITTEN_ON = '2026-12-16';

export const ROLLOUT_END_DATE = '2027-01-11';

/** Returns YYYY-MM-DD in Africa/Lagos (WAT) so daily scheduling matches local calendar dates. */
export function watTodayYmd(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Africa/Lagos',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

/** Keeps the words but removes links to posts that are not live yet, so readers never meet a missing page. */
export function removeDeadLinks(html: string, liveSlugs: Set<string>): string {
  return html.replace(/<a href="\/blog\/([a-z0-9-]+)[^"]*"[^>]*>([\s\S]*?)<\/a>/g, (link, slug, text) =>
    liveSlugs.has(slug) ? link : text,
  );
}

/** Lists featured + inline image paths required by a post before publishing. */
export function extractImageUrls(post: PublishPostItem): string[] {
  return [...new Set([post.featured_image, ...[...post.content.matchAll(/<img[^>]*src="([^"]+)"/g)].map((m) => m[1])])];
}

function addDaysYmd(baseYmd: string, days: number): string {
  const [y, m, d] = baseYmd.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

function daysBetweenYmd(startYmd: string, endYmd: string): number {
  const [sy, sm, sd] = startYmd.split('-').map(Number);
  const [ey, em, ed] = endYmd.split('-').map(Number);
  return Math.round((Date.UTC(ey, em - 1, ed) - Date.UTC(sy, sm - 1, sd)) / 86400000);
}

/**
 * Spreads posts from REWRITTEN_ON (2026-12-16) through ROLLOUT_END_DATE (2027-01-11):
 * 4 posts on Day 0 (inside the 3-5 launch window), then evenly across the remaining days.
 * Posts with publish_on (urgent batches) skip the rollout, are due on that day and are listed first.
 */
export function buildRolloutSchedule(all: PublishPostItem[]): ScheduledPost[] {
  const urgent = all.filter((p) => p.publish_on).map((p) => ({ ...p, scheduledDate: p.publish_on as string }));
  return [...urgent, ...spreadOverRollout(all.filter((p) => !p.publish_on))];
}

function spreadOverRollout(posts: PublishPostItem[]): ScheduledPost[] {
  const totalDays = Math.max(1, daysBetweenYmd(REWRITTEN_ON, ROLLOUT_END_DATE) + 1);
  if (posts.length === 0) return [];

  const dayZeroCount = Math.min(4, posts.length);
  const remainingPosts = posts.length - dayZeroCount;
  const remainingDays = Math.max(1, totalDays - 1);
  const basePerDay = Math.floor(remainingPosts / remainingDays);
  const extraDays = remainingPosts % remainingDays;

  const quotas: number[] = [dayZeroCount];
  for (let i = 0; i < remainingDays; i++) {
    quotas.push(basePerDay + (i < extraDays ? 1 : 0));
  }

  const result: ScheduledPost[] = [];
  let cursor = 0;
  for (let dayIdx = 0; dayIdx < quotas.length && cursor < posts.length; dayIdx++) {
    const dateYmd = addDaysYmd(REWRITTEN_ON, dayIdx);
    for (let k = 0; k < quotas[dayIdx] && cursor < posts.length; k++) {
      result.push({ ...posts[cursor], scheduledDate: dateYmd });
      cursor += 1;
    }
  }
  while (cursor < posts.length) {
    result.push({ ...posts[cursor], scheduledDate: ROLLOUT_END_DATE });
    cursor += 1;
  }
  return result;
}
