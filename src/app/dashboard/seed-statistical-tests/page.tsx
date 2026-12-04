'use client';

import { useState } from 'react';
import { createClient } from '@/utils/supabase/client';
import seedData from '../../../../cluster2_statistical_tests_seed.json';

const ELIJAH_AUTHOR_ID = '25b1768e-eae0-451c-aa76-b62f0dedb70a';

export default function SeedStatisticalTests() {
  const supabase = createClient();
  const [status, setStatus] = useState<string>('Ready');

  const insertArticles = async () => {
    setStatus('Checking session...');

    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) {
      setStatus('Error: You must be logged in as an admin or authorised writer.');
      return;
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();

    const authorId = profile?.role === 'admin' ? ELIJAH_AUTHOR_ID : user.id;
    const now = '2026-12-05T00:00:00.000Z';

    setStatus('Upserting 6 Cluster 2 articles in publishing order...');

    const articles = seedData.map((article) => ({
      author_id: authorId,
      title: article.title,
      slug: article.slug,
      content: article.content,
      status: 'published',
      featured_image: article.featured_image,
      meta_title: article.meta_title,
      meta_description: article.meta_description,
      focus_keyword: article.focus_keyword,
      tags: article.tags,
      seo_score: 'green',
      created_at: now,
      published_at: now,
      reads: 0,
    }));

    const { data, error } = await supabase
      .from('blog_posts')
      .upsert(articles, { onConflict: 'slug' })
      .select('slug, title');

    if (error) {
      setStatus(`Error: ${error.message}`);
    } else {
      setStatus(`Success! Published ${data?.length ?? 0} Cluster 2 articles.`);
    }
  };

  return (
    <div style={{ padding: '100px', backgroundColor: '#0A0A0A', minHeight: '100vh', color: '#EAEAEA' }}>
      <h1 style={{ fontSize: '24px', marginBottom: '16px', fontFamily: 'monospace' }}>
        Seed Cluster 2: Statistical Tests Explained ({seedData.length} Articles)
      </h1>
      <p style={{ marginBottom: '24px', color: '#999', maxWidth: '640px', lineHeight: 1.6 }}>
        Upserts all six interconnected Cluster 2 guides (authored by Elijah Adeyeye, reviewed by Ogunwale Mercy) into{' '}
        <code>blog_posts</code> using your active staff session.
      </p>
      <button
        onClick={insertArticles}
        style={{
          padding: '12px 24px',
          backgroundColor: '#C5A059',
          color: '#0A0A0A',
          border: 'none',
          fontWeight: 'bold',
          cursor: 'pointer',
          borderRadius: '4px',
        }}
      >
        Publish Cluster 2 ({seedData.length} Articles)
      </button>
      <p style={{ marginTop: '20px', fontFamily: 'monospace', color: '#C5A059' }}>
        Status: <strong>{status}</strong>
      </p>
    </div>
  );
}
