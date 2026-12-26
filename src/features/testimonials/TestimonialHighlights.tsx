import React from 'react';
import Link from 'next/link';
import { TestimonialCard } from './VerifiedTestimonials';
import { getPublishedTestimonials } from './data';
import { rankTestimonials } from './config';

type Props = {
  /** Only these testimonial services; falls back to the best overall when none match. */
  services?: string[];
  /** Shown when testimonials match `services`, e.g. "Data Analysis". */
  serviceName?: string;
  /** Only stories from clients at these levels, e.g. ['phd']. */
  levels?: string[];
  limit?: number;
  /** Show nothing instead of filling the row with stories about other services. */
  onlyMatching?: boolean;
};

/** The strongest approved testimonials, for the home page and service pages. */
export default async function TestimonialHighlights({ services, serviceName, levels, limit = 3, onlyMatching = false }: Props) {
  const all = rankTestimonials(await getPublishedTestimonials());
  if (all.length === 0) return null;

  const matching = services?.length ? all.filter((t) => services.includes(t.service) && (!levels || levels.includes(t.level ?? ''))) : [];
  const matched = matching.length > 0;
  if (onlyMatching && !matched) return null;
  // Fill up with the best others so a service with one story still shows a full row.
  const picks = (onlyMatching ? matching : [...matching, ...all.filter((t) => !matching.includes(t))]).slice(0, limit);
  const verified = all.filter((t) => t.verified).length;

  return (
    <section
      aria-labelledby="client-stories-heading"
      style={{ backgroundColor: '#0A0A0A', borderTop: '1px solid rgba(197,160,89,0.1)', paddingTop: 'clamp(64px, 10vw, 110px)', paddingBottom: 'clamp(64px, 10vw, 110px)', paddingLeft: 'clamp(20px, 6vw, 100px)', paddingRight: 'clamp(20px, 6vw, 100px)' }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <p className="font-space" style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(197,160,89,0.9)', marginBottom: '16px' }}>
          {verified > 0 ? 'Verified client stories' : 'Client stories'}
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '20px', marginBottom: '40px' }}>
          <h2 id="client-stories-heading" className="font-space" style={{ fontSize: 'clamp(28px, 4vw, 46px)', fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.02em', color: '#EAEAEA', maxWidth: '720px' }}>
            {matched && serviceName ? <>What clients say about our <span style={{ color: '#C5A059' }}>{serviceName}</span></> : <>What our clients say, <span style={{ color: '#C5A059' }}>in their own words</span></>}
          </h2>
          <Link href="/testimonials#client-stories" className="font-space" style={{ color: '#C5A059', fontSize: '12px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', textDecoration: 'none' }}>
            Read all {all.length} stories →
          </Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))', gap: '16px' }}>
          {picks.map((t) => <TestimonialCard key={t.id} t={t} maxChars={320} />)}
        </div>
      </div>
    </section>
  );
}
