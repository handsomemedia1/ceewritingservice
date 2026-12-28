import React from 'react';
import Link from 'next/link';
import WhatsAppButton from '@/components/WhatsAppButton';
import { getServicePrice } from '@/lib/servicePricing';
import { PRIORITY_SERVICE_SLUGS } from '../priority';

type Row = { slug?: string | null; name: string; desc_text?: string | null; price?: number | null; max_price?: number | null; currency?: string | null; pricing_type?: string | null; pricing_unit?: string | null };

const BLURB: Record<string, string> = {
  'phd-thesis-writing-doctoral': 'Methodology, analysis, chapter reviews, corrections and viva preparation, from proposal to final submission.',
  'msc-project-dissertation-writing-postgraduate': 'Research design, literature review, data analysis and editing for master’s dissertations.',
  'data-analysis': 'SPSS, Stata, R, Python, NVivo, SmartPLS, AMOS and EViews, with every result explained.',
  'bsc-project-writing-undergraduate': 'Topic, proposal, Chapter 4 analysis, corrections and defence preparation for final-year projects.',
};

/** Spotlight at the top of /services for the services we most want people to find. */
export default function TopServices({ services }: { services: Row[] }) {
  const top = PRIORITY_SERVICE_SLUGS.map((slug) => services.find((s) => s.slug === slug)).filter((s): s is Row => Boolean(s));
  if (top.length === 0) return null;
  return (
    <section style={{ padding: 'clamp(40px, 6vw, 70px) clamp(20px, 6vw, 100px) clamp(56px, 8vw, 90px)' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <p className="font-space" style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#C5A059' }}>Most requested</p>
        <h2 className="font-space" style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 700, color: '#EAEAEA', margin: '14px 0 0', lineHeight: 1.15 }}>
          Research support for <span style={{ color: '#C5A059' }}>PhD, master&apos;s and final-year</span> students
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 260px), 1fr))', gap: '16px', marginTop: '36px' }}>
          {top.map((s) => {
            const price = getServicePrice(s);
            return (
              <div key={s.slug} style={{ display: 'flex', flexDirection: 'column', border: '1px solid rgba(197,160,89,0.25)', backgroundColor: '#111', padding: 'clamp(22px, 3vw, 30px)' }}>
                <Link href={`/services/${s.slug}`} className="font-space" style={{ fontSize: '20px', fontWeight: 700, color: '#EAEAEA', textDecoration: 'none', lineHeight: 1.3 }}>
                  {String(s.name).trim()}
                </Link>
                <p className="font-inter" style={{ fontSize: '15px', lineHeight: 1.7, color: '#9A9A9A', margin: '12px 0 0', flex: 1 }}>{BLURB[s.slug!] ?? s.desc_text}</p>
                {price && <p className="font-space" style={{ fontSize: '15px', fontWeight: 700, color: '#C5A059', margin: '18px 0 0' }}>{price.label}</p>}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '18px' }}>
                  <Link href={`/services/${s.slug}`} className="font-space" style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.08em', color: '#EAEAEA', border: '1px solid rgba(255,255,255,0.15)', padding: '11px 16px', textDecoration: 'none' }}>DETAILS</Link>
                  <WhatsAppButton placement={`services_top_${s.slug}`} topic={String(s.name).trim()} label="Ask on WhatsApp" style={{ padding: '11px 16px', fontSize: '12px' }} />
                </div>
              </div>
            );
          })}
        </div>
        <p className="font-inter" style={{ fontSize: '16px', lineHeight: 1.7, color: '#B5B5B5', margin: '28px 0 0' }}>
          Not sure which one fits your degree? See our <Link href="/services/academic-writing" style={{ color: '#C5A059', textDecoration: 'underline' }}>academic writing services for BSc, MSc and PhD students</Link>.
        </p>
      </div>
    </section>
  );
}
