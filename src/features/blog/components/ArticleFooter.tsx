import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { createClient } from '@/utils/supabase/public';
import { resolveArticleImage } from '@/lib/articleContent';
import { displayTopic } from '@/config/articleTopics';
import { LEGACY_LINKS } from '@/config/legacyLinks.mjs';
import { memberByName } from '@/config/team';
import WhatsAppButton from '@/components/WhatsAppButton';

interface RelatedPost {
  id: string;
  title: string;
  slug: string;
  featured_image: string | null;
  tags: string[] | null;
  published_at: string | null;
}

interface ArticleFooterProps {
  authorName: string;
  currentPostId: string;
  tags?: string[] | null;
  topicPillar?: string | null;
  referencesText?: string | null;
  prevPost?: { title: string; slug: string } | null;
  nextPost?: { title: string; slug: string } | null;
}

const RELATED_SERVICES: Record<string, { label: string; href: string }[]> = {
  'Research': [
    { label: 'Research Support', href: '/hire/project-research-support-nigeria' },
    { label: 'Data Analysis', href: '/services/data-analysis' },
  ],
  'Scholarships': [
    { label: 'Scholarship Readiness Check', href: '/scholarship-check' },
    { label: 'Statement of Purpose', href: '/services/statement-of-purpose' },
  ],
  'Academic Writing': [
    { label: 'Academic Writing', href: '/services/academic-writing' },
    { label: 'Plagiarism Check', href: '/services/plagiarism-ai-detection' },
  ],
  'Career': [
    { label: 'CV Writing', href: '/services/cv-resume-writing' },
    { label: 'LinkedIn Optimisation', href: '/services/linkedin-optimization' },
  ],
  'Data Analysis': [
    { label: 'Data Analysis', href: '/services/data-analysis' },
    { label: 'Hire a Data Analyst', href: '/hire/data-analyst-nigeria' },
  ],
};

async function getRelatedPosts(currentId: string, tags: string[]): Promise<RelatedPost[]> {
  const supabase = createClient();
  // Tags are the only topic data on published posts; the most specific tag is matched first.
  const { data } = await supabase
    .from('blog_posts')
    .select('id, title, slug, featured_image, tags, published_at')
    .eq('status', 'published')
    .neq('id', currentId)
    .overlaps('tags', tags.slice(0, 3))
    .limit(12);

  const redirected = LEGACY_LINKS as Record<string, string>;
  const related = ((data as RelatedPost[]) || []).filter((post) => !redirected[`/blog/${post.slug}`]);
  const specific = tags[1];
  return [...related].sort((a, b) => Number(b.tags?.includes(specific)) - Number(a.tags?.includes(specific))).slice(0, 3);
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default async function ArticleFooter({
  authorName, currentPostId, tags, topicPillar, referencesText, prevPost, nextPost,
}: ArticleFooterProps) {
  const author = memberByName(authorName);
  const relatedPosts = tags && tags.length > 0
    ? await getRelatedPosts(currentPostId, tags)
    : [];

  const relatedServices = topicPillar ? (RELATED_SERVICES[topicPillar] || RELATED_SERVICES['Research']) : [];

  return (
    <footer
      style={{
        marginTop: '120px',
        borderTop: '2px solid rgba(197,160,89,0.2)',
        paddingTop: '80px',
      }}
    >
      {/* Author bio — editorial typographic strip */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: '32px',
          paddingBottom: '80px',
          borderBottom: '1px solid rgba(197,160,89,0.1)',
          marginBottom: '80px',
        }}
      >
        <div
          style={{
            width: '60px',
            height: '60px',
            backgroundColor: '#C5A059',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <span className="font-space" style={{ fontSize: '22px', fontWeight: 700, color: '#0A0A0A' }}>
            {authorName[0]}
          </span>
        </div>
        <div>
          <p
            className="font-space"
            style={{
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'rgba(197,160,89,0.9)',
              marginBottom: '8px',
            }}
          >
            Written by
          </p>
          <p className="font-space" style={{ fontSize: '20px', fontWeight: 700, color: '#EAEAEA', marginBottom: '12px' }}>
            {author ? <Link href={`/about#${author.id}`} style={{ color: 'inherit' }}>{authorName}</Link> : authorName}
          </p>
          <p className="font-inter" style={{ fontSize: '15px', lineHeight: 1.7, color: '#888888', fontWeight: 300 }}>
            {author?.bio ?? 'Writes for the Cee Writing Knowledge Hub.'}
          </p>
        </div>
      </div>

      {/* References — no card */}
      {referencesText && (
        <div style={{ marginBottom: '80px', borderBottom: '1px solid rgba(197,160,89,0.1)', paddingBottom: '80px' }}>
          <h3
            className="font-space"
            style={{
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'rgba(197,160,89,0.9)',
              marginBottom: '32px',
            }}
          >
            References &amp; Further Reading
          </h3>
          <div
            className="font-inter"
            style={{
              fontSize: '14px',
              lineHeight: 1.8,
              color: '#888888',
              whiteSpace: 'pre-line',
            }}
          >
            {referencesText}
          </div>
        </div>
      )}

      {/* Related services — editorial link list */}
      {relatedServices.length > 0 && (
        <div style={{ marginBottom: '80px', borderBottom: '1px solid rgba(197,160,89,0.1)', paddingBottom: '80px' }}>
          <h3
            className="font-space"
            style={{
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'rgba(197,160,89,0.9)',
              marginBottom: '32px',
            }}
          >
            Related Services
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '32px' }}>
            {relatedServices.map((svc) => (
              <Link
                key={svc.label}
                href={svc.href}
                className="font-space"
                style={{
                  fontSize: '12px',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: '#888888',
                  textDecoration: 'none',
                  borderBottom: '1px solid rgba(197,160,89,0.3)',
                  paddingBottom: '4px',
                  transition: 'color 0.2s ease, border-color 0.2s ease',
                }}
              >
                {svc.label} →
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Related articles — editorial row list */}
      {relatedPosts.length > 0 && (
        <div style={{ marginBottom: '80px', borderBottom: '1px solid rgba(197,160,89,0.1)', paddingBottom: '80px' }}>
          <h3
            className="font-space"
            style={{
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'rgba(197,160,89,0.9)',
              marginBottom: '40px',
            }}
          >
            Continue Reading
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {relatedPosts.map((post, i) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '32px',
                  paddingTop: '32px',
                  paddingBottom: '32px',
                  borderTop: i === 0 ? 'none' : '1px solid rgba(197,160,89,0.08)',
                  textDecoration: 'none',
                }}
              >
                {(
                  <div style={{ flex: '0 0 96px', height: '64px', overflow: 'hidden', flexShrink: 0 }}>
                    <Image
                      src={resolveArticleImage(post.featured_image, post.slug)}
                      alt={post.title}
                      width={96}
                      height={64}
                      style={{ objectFit: 'cover', width: '100%', height: '100%', filter: 'grayscale(30%)' }}
                    />
                  </div>
                )}
                <div style={{ flex: 1 }}>
                  {post.tags && (
                    <span
                      className="font-space"
                      style={{
                        fontSize: '11px',
                        fontWeight: 700,
                        letterSpacing: '0.15em',
                        textTransform: 'uppercase',
                        color: 'rgba(197,160,89,0.9)',
                        display: 'block',
                        marginBottom: '8px',
                      }}
                    >
                      {displayTopic(post.tags)}
                    </span>
                  )}
                  <h4
                    className="font-space text-[#EAEAEA] group-hover:text-[#C5A059]"
                    style={{
                      fontSize: '18px',
                      fontWeight: 700,
                      lineHeight: 1.3,
                      transition: 'color 0.3s ease',
                    }}
                  >
                    {post.title}
                  </h4>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Prev / Next navigation */}
      {(prevPost || nextPost) && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: 'clamp(20px, 5vw, 40px)',
            overflowWrap: 'anywhere',
            marginBottom: '80px',
          }}
        >
          {prevPost ? (
            <Link
              href={`/blog/${prevPost.slug}`}
              style={{ textDecoration: 'none' }}
            >
              <span
                className="font-space"
                style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#9A9A9A', display: 'block', marginBottom: '12px' }}
              >
                ← Previous
              </span>
              <span
                className="font-space"
                style={{ fontSize: '16px', fontWeight: 700, color: '#EAEAEA', lineHeight: 1.3 }}
              >
                {prevPost.title}
              </span>
            </Link>
          ) : <div />}
          {nextPost && (
            <Link
              href={`/blog/${nextPost.slug}`}
              style={{ textDecoration: 'none', textAlign: 'right' }}
            >
              <span
                className="font-space"
                style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#9A9A9A', display: 'block', marginBottom: '12px' }}
              >
                Next →
              </span>
              <span
                className="font-space"
                style={{ fontSize: '16px', fontWeight: 700, color: '#EAEAEA', lineHeight: 1.3 }}
              >
                {nextPost.title}
              </span>
            </Link>
          )}
        </div>
      )}

      {/* Final CTA */}
      <div
        style={{
          padding: '80px 0',
          borderTop: '1px solid rgba(197,160,89,0.2)',
          textAlign: 'center',
        }}
      >
        <p
          className="font-space"
          style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(197,160,89,0.9)', marginBottom: '32px' }}
        >
          Need Expert Help?
        </p>
        <h3
          className="font-space"
          style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 700, color: '#EAEAEA', lineHeight: 1.1, marginBottom: '32px', letterSpacing: '-0.02em' }}
        >
          Let us handle it<br />
          <span style={{ color: '#C5A059' }}>professionally.</span>
        </h3>
        <p
          className="font-inter"
          style={{ fontSize: '17px', lineHeight: 1.8, color: '#888888', marginBottom: '48px', maxWidth: '480px', margin: '0 auto 48px auto' }}
        >
          From research and data analysis to CV writing and scholarship applications — our experts deliver results in 24 hours.
        </p>
        <WhatsAppButton placement="article_end" topic={topicPillar ? `${topicPillar.toLowerCase()} support` : undefined} style={{ padding: '20px 40px' }} />
      </div>
    </footer>
  );
}
