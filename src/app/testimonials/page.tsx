import React from 'react';
import { DEFAULT_OG_IMAGE, GOOGLE_PROFILE_URL } from '@/config/site';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import TestimonialsClient from '@/features/testimonials/TestimonialsClient';
import Link from 'next/link';
import VerifiedTestimonials from '@/features/testimonials/VerifiedTestimonials';
import { getPublishedTestimonials } from '@/features/testimonials/data';

export const metadata: Metadata = {
  title: 'Client Testimonials | Cee Writing',
  description: 'Real testimonials from clients in Nigeria, the UK and the diaspora: WhatsApp conversations, CV results, PhD proposals and scholarship wins.',
  alternates: { canonical: 'https://ceewriting.com/testimonials' },
  openGraph: { images: [DEFAULT_OG_IMAGE],
    title: 'Real Client Results | Cee Writing Hub Testimonials',
    description: 'Read what clients say about our data analysis, editing, CV and research support, and see our reviews on Google.',
    type: 'website',
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1 } },
};


// Approving a testimonial in the dashboard refreshes this page at once; this is the fallback.
export const revalidate = 3600;

export default async function TestimonialsPage() {
  const published = await getPublishedTestimonials();
  const rated = published.filter((t) => t.verified && t.rating);
  const average = rated.length ? rated.reduce((sum, t) => sum + t.rating, 0) / rated.length : 0;
  return (
    <main style={{ backgroundColor: '#0A0A0A', minHeight: '100vh' }}>
      <Navbar />

      {/* Hero */}
      <section
        style={{
          paddingTop: '160px',
          paddingBottom: '80px',
          paddingLeft: 'clamp(24px, 6vw, 100px)',
          paddingRight: 'clamp(24px, 6vw, 100px)',
          borderBottom: '1px solid rgba(197,160,89,0.1)',
          maxWidth: '1280px',
          margin: '0 auto',
        }}
      >
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Testimonials', href: '/testimonials' }]} />
        <p className="font-space" style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(197,160,89,0.9)', marginBottom: '28px' }}>
          Client Testimonials
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '40px' }}>
          <div style={{ flex: '1 1 min(100%, 400px)' }}>
            <h1
              className="font-space"
              style={{ fontSize: 'clamp(38px, 6.5vw, 84px)', fontWeight: 700, lineHeight: 1.04, letterSpacing: '-0.02em', color: '#EAEAEA', marginBottom: '28px' }}
            >
              Real clients.<br /><span style={{ color: '#C5A059' }}>Real results.</span>
            </h1>
            <p className="font-inter" style={{ fontSize: '18px', lineHeight: 1.8, color: '#888888', fontWeight: 300, maxWidth: '520px' }}>
              Every screenshot is from an actual WhatsApp conversation. No fabricated reviews, no stock photos — just honest feedback from clients who trusted us with their most important work.
            </p>
          </div>
          {/* Submit CTA */}
          <div style={{ flex: '0 1 auto' }}>
            <Link
              href="/testimonials/share"
              className="font-space"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '12px',
                padding: '18px 32px',
                border: '1px solid rgba(197,160,89,0.3)', color: '#C5A059',
                fontSize: '12px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase',
                textDecoration: 'none', transition: 'all 0.2s ease',
              }}
            >
              Share Your Story
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Stats row */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0',
            marginTop: '64px',
            borderTop: '1px solid rgba(197,160,89,0.1)',
          }}
        >
          {[
            { num: '500+', label: 'Clients since 2023' },
            // Worked out from the verified stories on this page, never typed in.
            ...(rated.length ? [{ num: `${average.toFixed(1)}/5`, label: `Average of ${rated.length} verified stories below` }] : []),
            { num: '7 days', label: 'Of revisions included' },
          ].map((stat, i, all) => (
            <div
              key={stat.label}
              style={{
                flex: '1 1 120px',
                paddingTop: '40px',
                paddingBottom: '24px',
                paddingRight: '40px',
                borderRight: i < all.length - 1 ? '1px solid rgba(197,160,89,0.08)' : 'none',
              }}
            >
              <div className="font-space" style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 700, color: '#C5A059', marginBottom: '8px' }}>{stat.num}</div>
              <div className="font-space" style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#8A8A8A' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      <VerifiedTestimonials items={published} />

      {/* Screenshot gallery + text testimonials */}
      <TestimonialsClient />

      <p className="font-inter" style={{ textAlign: 'center', padding: '0 24px 72px', fontSize: '16px', lineHeight: 1.7, color: '#AAAAAA' }}>
        Want to see reviews we do not control?{' '}
        <a href={GOOGLE_PROFILE_URL} target="_blank" rel="noopener noreferrer" style={{ color: '#C5A059', textDecoration: 'underline' }}>
          Read our reviews on Google
        </a>
      </p>

      {/* Submit testimonial section */}
      <section
        style={{
          backgroundColor: '#111111',
          borderTop: '1px solid rgba(197,160,89,0.1)',
          paddingTop: '100px',
          paddingBottom: '100px',
          paddingLeft: 'clamp(24px, 6vw, 100px)',
          paddingRight: 'clamp(24px, 6vw, 100px)',
        }}
      >
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '48px' }}>
            <div style={{ flex: '1 1 min(100%, 400px)' }}>
              <p className="font-space" style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(197,160,89,0.9)', marginBottom: '24px' }}>
                Your Turn
              </p>
              <h2 className="font-space" style={{ fontSize: 'clamp(28px, 4vw, 52px)', fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.02em', color: '#EAEAEA', marginBottom: '20px' }}>
                Worked with us before?<br />We&apos;d love to hear from you.
              </h2>
              <p className="font-inter" style={{ fontSize: '17px', lineHeight: 1.8, color: '#888888', fontWeight: 300 }}>
                Tell us how it went. You choose whether we show your full name, just your initial, or nothing at all. Your contact details are only used to verify you.
              </p>
            </div>
            <div style={{ flex: '0 1 auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <Link
                href="/testimonials/share"
                className="font-space"
                style={{
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '12px',
                  padding: '20px 40px',
                  backgroundColor: '#C5A059', color: '#0A0A0A',
                  fontSize: '13px', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase',
                  textDecoration: 'none',
                }}
              >
                Share your testimonial
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
              <p className="font-space" style={{ textAlign: 'center', fontSize: '11px', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#9A9A9A' }}>
                About 3 minutes · Anonymous option
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
