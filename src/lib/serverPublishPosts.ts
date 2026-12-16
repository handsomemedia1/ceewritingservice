import 'server-only';

import fs from 'fs';
import path from 'path';
import type { SupabaseClient } from '@supabase/supabase-js';
import postsData from '@/app/dashboard/publish-posts/posts.json';
import {
  ELIJAH_AUTHOR_ID,
  REWRITTEN_ON,
  buildRolloutSchedule,
  extractImageUrls,
  removeDeadLinks,
  watTodayYmd,
  type PublishPostItem,
} from '@/lib/postPublishSchedule';

type LiveRow = { id: string; content: string | null; published_at: string | null };

const posts = postsData as PublishPostItem[];
const scheduledPosts = buildRolloutSchedule(posts);

async function serverImageExists(src: string, origin: string | null): Promise<boolean> {
  if (src.startsWith('/')) {
    const localPath = path.join(process.cwd(), 'public', src.replace(/^\//, ''));
    if (fs.existsSync(localPath)) return true;
  }
  if (!origin) return false;
  try {
    const res = await fetch(`${origin}${src}`, { method: 'HEAD', cache: 'no-store' });
    return res.ok;
  } catch {
    return false;
  }
}

async function readLiveState(supabase: SupabaseClient) {
  const liveDates = new Map<string, string>();
  for (let from = 0; ; from += 1000) {
    const { data: rows, error } = await supabase
      .from('blog_posts')
      .select('slug, published_at')
      .eq('status', 'published')
      .order('slug')
      .range(from, from + 999);
    if (error) throw new Error(error.message);
    for (const r of rows) {
      liveDates.set(r.slug, r.published_at ?? '');
    }
    if (rows.length < 1000) return liveDates;
  }
}

export type AutoPublishSummary = {
  today: string;
  dueCount: number;
  published: string[];
  skipped: string[];
  failed: string[];
  relinked: number;
};

/** Publishes any scheduled rollout posts whose scheduledDate <= today (WAT) that have not been refreshed since REWRITTEN_ON. */
export async function publishDuePosts(supabase: SupabaseClient, origin: string | null): Promise<AutoPublishSummary> {
  const today = watTodayYmd();
  const liveDates = await readLiveState(supabase);

  const due = scheduledPosts.filter((p) => {
    if (p.scheduledDate > today) return false;
    const publishedAt = liveDates.get(p.slug);
    return !publishedAt || publishedAt < REWRITTEN_ON;
  });

  const published: string[] = [];
  const skipped: string[] = [];
  const failed: string[] = [];

  if (due.length === 0) {
    return { today, dueCount: 0, published, skipped, failed, relinked: 0 };
  }

  const ready: PublishPostItem[] = [];
  for (const post of due) {
    const images = extractImageUrls(post);
    const missing: string[] = [];
    for (const src of images) {
      if (!(await serverImageExists(src, origin))) missing.push(src);
    }
    if (missing.length > 0) skipped.push(`${post.slug} (${missing.join(', ')})`);
    else ready.push(post);
  }

  const liveSlugs = new Set(liveDates.keys());
  ready.forEach((p) => liveSlugs.add(p.slug));

  const nowIso = new Date().toISOString();
  for (const post of ready) {
    const { data: existing, error: readError } = await supabase
      .from('blog_posts')
      .select('id, content, published_at')
      .eq('slug', post.slug)
      .maybeSingle<LiveRow>();

    if (readError) {
      failed.push(`${post.slug}: ${readError.message}`);
      continue;
    }

    const keepDate = existing?.published_at && existing.published_at >= REWRITTEN_ON;
    const row = {
      slug: post.slug,
      title: post.title,
      meta_title: post.meta_title,
      meta_description: post.meta_description,
      focus_keyword: post.focus_keyword,
      tags: post.tags,
      featured_image: post.featured_image,
      content: removeDeadLinks(post.content, liveSlugs),
      author_id: ELIJAH_AUTHOR_ID,
      status: 'published',
      seo_score: 'green',
      published_at: keepDate ? existing.published_at : nowIso,
    };

    const { data: saved, error } = existing
      ? await supabase.from('blog_posts').update(row).eq('id', existing.id).select('slug')
      : await supabase.from('blog_posts').insert({ ...row, reads: 0 }).select('slug');

    if (error || !saved?.length) {
      failed.push(`${post.slug}: ${error?.message ?? 'database rejected write'}`);
    } else {
      published.push(post.slug);
    }
  }

  const done = new Set(published);
  const currentDates = await readLiveState(supabase);
  const currentSlugs = new Set(currentDates.keys());
  let relinked = 0;

  for (const post of posts) {
    if (done.has(post.slug) || !currentSlugs.has(post.slug)) continue;
    const { data: row } = await supabase
      .from('blog_posts')
      .select('id, content, published_at')
      .eq('slug', post.slug)
      .maybeSingle<LiveRow>();
    const plain = new Set<string>();
    if (!row || removeDeadLinks(row.content ?? '', plain) !== removeDeadLinks(post.content, plain)) continue;
    const content = removeDeadLinks(post.content, currentSlugs);
    if (content === row.content) continue;
    const { data: saved, error } = await supabase.from('blog_posts').update({ content }).eq('id', row.id).select('slug');
    if (!error && saved?.length) relinked += 1;
  }

  return { today, dueCount: due.length, published, skipped, failed, relinked };
}
