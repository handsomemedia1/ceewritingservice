import React from 'react';
import Link from 'next/link';
import { ALL_BUYER_PAGES } from './content';

/** On a service page: links to the help pages (software and situations) that belong to that service. */
export default function ServiceHelpLinks({ slug }: { slug: string }) {
  const pages = ALL_BUYER_PAGES.filter((p) => p.services.some((s) => s.slug === slug));
  if (pages.length === 0) return null;
  const software = pages.filter((p) => p.kind === 'software');
  const problems = pages.filter((p) => p.kind === 'problem');

  const hire = pages.filter((p) => p.kind === 'hire');
  const section = pages.filter((p) => p.kind === 'section');

  const group = (title: string, items: typeof pages) =>
    items.length > 0 && (
      <div style={{ marginTop: '36px' }}>
        <h3 className="font-space" style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(197,160,89,0.9)', margin: '0 0 16px' }}>{title}</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 230px), 1fr))', gap: '12px' }}>
          {items.map((p) => (
            <Link key={p.slug} href={p.path} className="font-space" style={{ display: 'block', border: '1px solid rgba(255,255,255,0.08)', backgroundColor: '#121212', padding: '18px 20px', textDecoration: 'none', color: '#EAEAEA', fontSize: '16px', fontWeight: 600, lineHeight: 1.4 }}>
              {p.h1} <span style={{ color: '#C5A059' }}>→</span>
            </Link>
          ))}
        </div>
      </div>
    );

  return (
    <section id="software" style={{ padding: 'clamp(56px, 9vw, 100px) clamp(20px, 5vw, 100px)', borderTop: '1px solid rgba(255,255,255,0.05)', scrollMarginTop: '100px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <p className="font-space" style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#C5A059' }}>Find your exact situation</p>
        <h2 className="font-space" style={{ fontSize: 'clamp(26px, 4vw, 38px)', fontWeight: 700, color: '#EAEAEA', margin: '14px 0 0' }}>
          {software.length ? 'Help by software and situation' : 'Help with a specific problem'}
        </h2>
        {group('By software', software)}
        {group('By situation', problems)}
        {group('Looking for someone to hire?', hire)}
        {group('Not sure which one you need?', section)}
      </div>
    </section>
  );
}
