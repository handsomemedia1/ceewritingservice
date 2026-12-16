import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { DEFAULT_OG_IMAGE, WHATSAPP_CTA_NOTE } from '@/config/site';
import { serializeJsonLd } from '@/lib/jsonLd';
import { HIRE_PAGES, PROBLEM_PAGES, SOFTWARE_PAGES, type BuyerPage } from '@/features/buyer/content';

const TITLE = 'Project, Thesis and Data Analysis Help | Cee Writing';
const DESCRIPTION = 'Stuck on Chapter 4, corrections, a high similarity score or your defence? Choose your situation or your software and see how we help and what it costs.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: 'https://ceewriting.com/help' },
  openGraph: { images: [DEFAULT_OG_IMAGE], title: TITLE, description: DESCRIPTION, url: 'https://ceewriting.com/help', type: 'website', siteName: 'Cee Writing Service' },
};

const GOLD = '#C5A059';
const PAD_X = 'clamp(20px, 5vw, 100px)';

function Card({ page }: { page: BuyerPage }) {
  return (
    <Link href={page.path} style={{ display: 'flex', flexDirection: 'column', border: '1px solid rgba(255,255,255,0.08)', backgroundColor: '#111', padding: 'clamp(22px, 3vw, 30px)', textDecoration: 'none', height: '100%' }}>
      <span className="font-space" style={{ fontSize: '19px', fontWeight: 700, color: '#EAEAEA', lineHeight: 1.3 }}>{page.h1}</span>
      <span className="font-inter" style={{ fontSize: '15px', lineHeight: 1.7, color: '#9A9A9A', marginTop: '12px', flex: 1 }}>{page.signs[0]}.</span>
      <span className="font-space" style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.1em', color: GOLD, marginTop: '18px' }}>SEE HOW WE HELP →</span>
    </Link>
  );
}

export default function HelpIndexPage() {
  const all = [...PROBLEM_PAGES, ...SOFTWARE_PAGES, ...HIRE_PAGES];
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Get help',
    url: 'https://ceewriting.com/help',
    description: DESCRIPTION,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: all.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.h1, url: `https://ceewriting.com${p.path}` })),
    },
  };

  return (
    <main style={{ backgroundColor: '#0A0A0A', color: '#EAEAEA', minHeight: '100vh' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <Navbar />
      <section style={{ padding: `clamp(120px, 16vw, 170px) ${PAD_X} clamp(40px, 6vw, 70px)` }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <p className="font-space" style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: GOLD }}>Get help</p>
          <h1 className="font-space" style={{ fontSize: 'clamp(34px, 6vw, 60px)', fontWeight: 700, lineHeight: 1.1, margin: '18px 0 0', maxWidth: '850px' }}>
            Where are you stuck? <span style={{ color: GOLD }}>Start there.</span>
          </h1>
          <p className="font-inter" style={{ fontSize: 'clamp(17px, 2vw, 20px)', lineHeight: 1.7, color: '#B5B5B5', fontWeight: 300, margin: '22px 0 0', maxWidth: '760px' }}>
            Pick the situation that sounds like yours, or the software your department uses. Each page explains what we do, what you receive, what to send and the price.
          </p>
          <div style={{ marginTop: '32px' }}>
            <WhatsAppButton placement="help_index_hero" topic="my project" variant="gold" label="Not sure? Ask us on WhatsApp" />
            <p className="font-inter" style={{ fontSize: '13px', color: '#8A8A8A', marginTop: '14px' }}>{WHATSAPP_CTA_NOTE}</p>
          </div>
        </div>
      </section>

      {[
        { title: 'By situation', pages: PROBLEM_PAGES },
        { title: 'By software', pages: SOFTWARE_PAGES },
        { title: 'Looking for someone to hire?', pages: HIRE_PAGES },
      ].map((group) => (
        <section key={group.title} style={{ padding: `clamp(30px, 5vw, 60px) ${PAD_X}` }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <h2 className="font-space" style={{ fontSize: 'clamp(24px, 3.5vw, 34px)', fontWeight: 700, margin: '0 0 28px' }}>{group.title}</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))', gap: '16px' }}>
              {group.pages.map((p) => <Card key={p.slug} page={p} />)}
            </div>
          </div>
        </section>
      ))}

      <section style={{ padding: `clamp(40px, 6vw, 80px) ${PAD_X} clamp(70px, 10vw, 120px)` }}>
        <p className="font-inter" style={{ maxWidth: '1100px', margin: '0 auto', fontSize: '16px', color: '#9A9A9A', lineHeight: 1.8 }}>
          Looking for something else? See <Link href="/services" style={{ color: GOLD, textDecoration: 'none' }}>all services</Link> or{' '}
          <Link href="/pricing" style={{ color: GOLD, textDecoration: 'none' }}>all prices</Link>.
        </p>
      </section>
      <Footer />
    </main>
  );
}
