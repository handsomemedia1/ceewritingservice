import React from 'react';
import { DEFAULT_OG_IMAGE } from '@/config/site';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import KnowledgeHubHero from '@/features/blog/components/KnowledgeHubHero';
import ArticleGrid from '@/features/blog/components/ArticleGrid';
import NewsletterCTA from '@/components/NewsletterCTA';
import { createClient } from '@/utils/supabase/public';
import { LEGACY_LINKS } from '@/config/legacyLinks.mjs';
import { serializeJsonLd } from '@/lib/jsonLd';

const redirected = LEGACY_LINKS as Record<string, string>;

async function blogJsonLd() {
  const { data } = await createClient()
    .from('blog_posts')
    .select('slug, title')
    .eq('status', 'published')
    .order('published_at', { ascending: false });
  const posts = (data ?? []).filter((p) => p.slug && !redirected[`/blog/${p.slug}`]);

  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    url: 'https://ceewriting.com/blog',
    name: 'Cee Writing Knowledge Hub',
    isPartOf: { '@id': 'https://ceewriting.com/#website' },
    publisher: { '@id': 'https://ceewriting.com/#organization' },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: posts.length,
      itemListElement: posts.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `https://ceewriting.com/blog/${p.slug}`,
        name: p.title,
      })),
    },
  };
}

export const metadata: Metadata = {
  title: 'Research, Thesis and Scholarship Guides | Cee Writing',
  description: 'Free guides for Nigerian students: project chapters, thesis writing, SPSS and Python analysis, scholarships, visas and CVs. Clear steps and real examples.',
  alternates: { canonical: 'https://ceewriting.com/blog' },
  openGraph: { images: [DEFAULT_OG_IMAGE],
    title: 'Research, Thesis and Scholarship Guides | Cee Writing',
    description: 'Free guides on project chapters, thesis writing, data analysis, scholarships and CVs.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Research, Thesis and Scholarship Guides | Cee Writing',
    description: 'Free guides on project chapters, thesis writing, data analysis, scholarships and CVs.',
  },
};

export const revalidate = 1800;

export default async function BlogPage() {
  const jsonLd = await blogJsonLd();

  return (
    <main className="bg-bg-main min-h-screen text-text-primary selection:bg-gold/20 selection:text-gold">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <Navbar />
      <KnowledgeHubHero />
      <ArticleGrid
        showViewAll={false}
        limit={500}
      />
      <NewsletterCTA />
      <Footer />
    </main>
  );
}
