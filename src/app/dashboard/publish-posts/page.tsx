'use client';

import { useCallback, useEffect, useState } from 'react';
import { createClient } from '@/utils/supabase/client';
import data from './posts.json';

type Post = {
  batch: number; batch_name: string; slug: string; title: string; meta_title: string; meta_description: string;
  focus_keyword: string; tags: string[]; featured_image: string; content: string;
};
type LiveRow = { id: string; content: string | null; published_at: string | null };

const posts = data as Post[];
const ELIJAH_AUTHOR_ID = '25b1768e-eae0-451c-aa76-b62f0dedb70a';
/** Articles published before this day are being rewritten, so they get a new date. */
const REWRITTEN_ON = '2026-12-16';

/** Waits for the picture to load, because a missing file can still return a page. */
function imageExists(src: string): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new window.Image();
    img.onload = () => resolve(img.naturalWidth > 0);
    img.onerror = () => resolve(false);
    img.src = `${src}?check=${Date.now()}`;
  });
}

/** Keeps the words but removes links to posts that are not live yet, so readers never meet a missing page. */
function removeDeadLinks(html: string, liveSlugs: Set<string>): string {
  return html.replace(/<a href="\/blog\/([a-z0-9-]+)[^"]*"[^>]*>([\s\S]*?)<\/a>/g, (link, slug, text) => (liveSlugs.has(slug) ? link : text));
}

async function readAllLive(supabase: ReturnType<typeof createClient>) {
  const slugs = new Set<string>();
  for (let from = 0; ; from += 1000) {
    const { data: rows, error } = await supabase.from('blog_posts').select('slug').eq('status', 'published').order('slug').range(from, from + 999);
    if (error) throw new Error(error.message);
    rows.forEach((r) => slugs.add(r.slug));
    if (rows.length < 1000) return slugs;
  }
}

export default function PublishPosts() {
  const [lines, setLines] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [chosen, setChosen] = useState<Set<string>>(new Set());
  const [live, setLive] = useState<Set<string> | null>(null);

  const loadLive = useCallback(async () => {
    try {
      setLive(await readAllLive(createClient()));
    } catch (error) {
      setLines([`Could not read the live posts: ${error instanceof Error ? error.message : 'unknown error'}`]);
    }
  }, []);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- state changes only after the database answers
  useEffect(() => { void loadLive(); }, [loadLive]);

  const run = async (selected: Post[]) => {
    setBusy(true);
    const log: string[] = [];
    const say = (line: string) => { log.push(line); setLines([...log]); };

    try {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      const { data: profile } = user
        ? await supabase.from('profiles').select('role').eq('id', user.id).single()
        : { data: null };
      if (profile?.role !== 'admin') { say('Stopped: please log in as an admin first. Nothing was published.'); return; }

      const liveSlugs = await readAllLive(supabase);

      const ready: Post[] = [];
      for (const post of selected) {
        const images = new Set([post.featured_image, ...[...post.content.matchAll(/<img[^>]*src="([^"]+)"/g)].map((m) => m[1])]);
        const missing: string[] = [];
        for (const src of images) if (!(await imageExists(src))) missing.push(src);
        if (missing.length) say(`Skipped ${post.slug}: image not on the site yet (${missing.join(', ')})`);
        else ready.push(post);
      }
      ready.forEach((p) => liveSlugs.add(p.slug));

      const now = new Date().toISOString();
      for (const post of ready) {
        const { data: existing, error: readError } = await supabase.from('blog_posts').select('id, content, published_at').eq('slug', post.slug).maybeSingle<LiveRow>();
        if (readError) { say(`Failed: ${post.slug}: ${readError.message}`); continue; }

        const keepDate = existing?.published_at && existing.published_at >= REWRITTEN_ON;
        const row = {
          slug: post.slug, title: post.title, meta_title: post.meta_title, meta_description: post.meta_description,
          focus_keyword: post.focus_keyword, tags: post.tags, featured_image: post.featured_image,
          content: removeDeadLinks(post.content, liveSlugs), author_id: ELIJAH_AUTHOR_ID, status: 'published', seo_score: 'green',
          published_at: keepDate ? existing.published_at : now,
        };
        // Updating keeps the reads count and the original creation date of the live posts.
        const { data: saved, error } = existing
          ? await supabase.from('blog_posts').update(row).eq('id', existing.id).select('slug')
          : await supabase.from('blog_posts').insert({ ...row, reads: 0 }).select('slug');
        if (error || !saved?.length) say(`Failed: ${post.slug}: ${error?.message ?? 'the database did not accept the change'}`);
        else say(`${existing ? 'Updated' : 'Published'}: /blog/${post.slug}`);
      }

      // Earlier posts may mention the ones that just went live. Switch those links on, and change nothing else.
      const done = new Set(ready.map((p) => p.slug));
      const current = await readAllLive(supabase);
      let linked = 0;
      for (const post of posts) {
        if (done.has(post.slug) || !current.has(post.slug)) continue;
        const { data: row } = await supabase.from('blog_posts').select('id, content, published_at').eq('slug', post.slug).maybeSingle<LiveRow>();
        // Older articles that have not been replaced yet, and posts edited by hand, are left alone.
        const plain = new Set<string>();
        if (!row || removeDeadLinks(row.content ?? '', plain) !== removeDeadLinks(post.content, plain)) continue;
        const content = removeDeadLinks(post.content, current);
        if (content === row.content) continue;
        const { data: saved, error } = await supabase.from('blog_posts').update({ content }).eq('id', row.id).select('slug');
        if (error || !saved?.length) say(`Could not update the links in ${post.slug}`);
        else linked += 1;
      }
      if (linked) say(`Links switched on in ${linked} earlier ${linked === 1 ? 'post' : 'posts'}.`);
      say('Finished. Pages already open on the site can take up to 30 minutes to show the new version.');
      setChosen(new Set());
      setLive(current);
    } catch (error) {
      say(`Stopped: ${error instanceof Error ? error.message : 'unknown error'}`);
    } finally {
      setBusy(false);
    }
  };

  const toggle = (slug: string) => setChosen((old) => {
    const next = new Set(old);
    if (next.has(slug)) next.delete(slug); else next.add(slug);
    return next;
  });

  const batches = [...new Set(posts.map((p) => p.batch))];

  return (
    <div style={{ padding: 'clamp(32px, 8vw, 100px) clamp(16px, 4vw, 24px)', backgroundColor: '#0A0A0A', minHeight: '100vh', color: '#EAEAEA' }}>
      <div style={{ maxWidth: '760px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '24px', marginBottom: '12px' }}>Publish finished posts</h1>
        <p style={{ marginBottom: '24px', color: '#A5A5A5', lineHeight: 1.6 }}>
          Tick two or three posts, then click Publish. Posts with a missing image are skipped. Links between posts switch on by themselves
          when both posts are live.
        </p>
        {batches.map((batch) => (
          <fieldset key={batch} disabled={busy} style={{ border: '1px solid #2A2A2A', padding: '12px 16px', marginBottom: '20px', minWidth: 0 }}>
            <legend style={{ padding: '0 8px', color: '#C5A059', fontWeight: 700 }}>
              Batch {batch}: {posts.find((p) => p.batch === batch)?.batch_name}
            </legend>
            {posts.filter((p) => p.batch === batch).map((p) => (
              <label key={p.slug} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', padding: '10px 0', minHeight: '44px', cursor: 'pointer', lineHeight: 1.5 }}>
                <input type="checkbox" checked={chosen.has(p.slug)} onChange={() => toggle(p.slug)} style={{ marginTop: '4px', width: '18px', height: '18px', flexShrink: 0 }} />
                <span>
                  {p.title}
                  {live?.has(p.slug) && <span style={{ color: '#7FB98A', fontSize: '13px' }}> (address is live)</span>}
                </span>
              </label>
            ))}
          </fieldset>
        ))}
        <button onClick={() => run(posts.filter((p) => chosen.has(p.slug)))} disabled={busy || chosen.size === 0}
          style={{ padding: '14px 24px', backgroundColor: '#C5A059', color: '#0A0A0A', border: 'none', fontWeight: 'bold', cursor: 'pointer', borderRadius: '4px', opacity: busy || chosen.size === 0 ? 0.6 : 1 }}>
          {busy ? 'Working...' : `Publish ${chosen.size || ''} selected`}
        </button>
        <div aria-live="polite" style={{ marginTop: '24px', color: '#C5A059', lineHeight: 1.8, overflowWrap: 'anywhere' }}>
          {lines.map((line, i) => <p key={i}>{line}</p>)}
        </div>
      </div>
    </div>
  );
}
