"use client";
import React from 'react';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { BLOG_TOPICS, topicPath } from '@/config/articleTopics';



export default function KnowledgeHubHero({ topic }: { topic?: string }) {
  return (
    <section
      style={{
        backgroundColor: '#0A0A0A',
        borderBottom: '1px solid rgba(197,160,89,0.1)',
        paddingTop: '160px',
        paddingBottom: '80px',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '1280px',
          margin: '0 auto',
          paddingLeft: 'clamp(24px, 6vw, 100px)',
          paddingRight: 'clamp(24px, 6vw, 100px)',
        }}
      >
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Knowledge Hub', href: '/blog' }]} />
        <div style={{ maxWidth: '800px', marginBottom: '80px' }}>
          
          <p
            className="font-space"
            style={{
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              color: 'rgba(197,160,89,0.9)',
              marginBottom: '32px',
            }}
          >
            The Knowledge Hub
          </p>

          <h1
            className="font-space"
            style={{
              fontSize: 'clamp(38px, 6vw, 72px)',
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              color: '#EAEAEA',
              marginBottom: '40px',
            }}
          >
            {topic ? <>{topic} <span style={{ color: '#C5A059' }}>articles</span></> : <>Research, thesis and <span style={{ color: '#C5A059' }}>scholarship guides</span></>}
          </h1>

          <p
            className="font-inter"
            style={{
              fontSize: '20px',
              lineHeight: 1.8,
              color: '#999999',
              fontWeight: 300,
              maxWidth: '640px',
            }}
          >
            Free guides for Nigerian students and researchers. Write your project chapters, analyse your data, apply for scholarships and fix your CV, one clear step at a time.
          </p>

        </div>

        {/* Topic filter shortcuts - redesigned for luxury typographic menu */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '32px',
            borderTop: '1px solid rgba(197,160,89,0.1)',
            paddingTop: '32px',
          }}
        >
          {BLOG_TOPICS.map((label) => (
            <Link
              key={label}
              href={topicPath(label)}
              aria-current={label === topic ? 'page' : undefined}
              className="font-space group"
              style={{
                fontSize: '12px',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#888888',
                textDecoration: 'none',
                paddingBottom: '8px',
                borderBottom: '1px solid transparent',
                transition: 'color 0.3s ease, border-color 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#C5A059';
                e.currentTarget.style.borderColor = '#C5A059';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#888888';
                e.currentTarget.style.borderColor = 'transparent';
              }}
            >
              {label}
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
