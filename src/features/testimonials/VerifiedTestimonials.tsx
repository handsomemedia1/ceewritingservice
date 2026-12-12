import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { levelLabel, monthLabel, photoUrl, tidyQuote, type PublishedTestimonial } from './config';

const GOLD = '#C5A059';

function initials(name: string | null) {
  if (!name) return '?';
  return name.split(/\s+/).map((p) => p[0]).slice(0, 2).join('').toUpperCase();
}

/** One testimonial. With maxChars the quote is shortened and links to the full story. */
export function TestimonialCard({ t, maxChars }: { t: PublishedTestimonial; maxChars?: number }) {
  const quote = tidyQuote(t.quote, maxChars);
  const anonymous = t.name_display === 'anonymous' || !t.display_name;
  const name = anonymous ? 'Anonymous client' : t.display_name!;
  const profile = [levelLabel(t.level) && `${levelLabel(t.level)}${t.level === 'professional' || t.level === 'other' ? '' : ' student'}`, t.field_of_study, t.country]
    .filter(Boolean)
    .join(' · ');
  const month = monthLabel(t.service_month);

  return (
    <article
      id={`t-${t.id}`}
      style={{
        scrollMarginTop: '110px',
        background: t.featured ? 'linear-gradient(180deg, rgba(197,160,89,0.07), #111111 40%)' : '#111111',
        border: `1px solid ${t.featured ? 'rgba(197,160,89,0.35)' : 'rgba(197,160,89,0.12)'}`,
        padding: 'clamp(22px, 3vw, 32px)', display: 'flex', flexDirection: 'column', gap: '18px',
      }}
    >
      <header style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
        {t.photo_path && !anonymous ? (
          <Image src={photoUrl(t.photo_path)} alt={`Photo of ${name}`} width={52} height={52} style={{ width: 52, height: 52, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }} />
        ) : (
          <span aria-hidden="true" className="font-space" style={{ width: 52, height: 52, borderRadius: '50%', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(197,160,89,0.1)', color: GOLD, fontWeight: 700, fontSize: '16px' }}>
            {anonymous ? '★' : initials(name)}
          </span>
        )}
        <div style={{ minWidth: 0 }}>
          <p className="font-space" style={{ fontSize: '16px', fontWeight: 700, color: '#EAEAEA', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
            {name}
            {t.linkedin_url && !anonymous && (
              <a href={t.linkedin_url} target="_blank" rel="noopener noreferrer nofollow" aria-label={`${name} on LinkedIn`} style={{ color: '#6FA8DC', fontSize: '12px', fontWeight: 600, textDecoration: 'none' }}>
                LinkedIn ↗
              </a>
            )}
          </p>
          {profile && <p className="font-inter" style={{ fontSize: '13px', color: '#888888', marginTop: '2px' }}>{profile}</p>}
          {t.institution && <p className="font-inter" style={{ fontSize: '13px', color: '#777777', marginTop: '2px' }}>{t.institution}</p>}
        </div>
      </header>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
        <span aria-label={`${t.rating} out of 5 stars`} style={{ color: GOLD, letterSpacing: '2px', fontSize: '15px' }}>
          {'★'.repeat(t.rating)}<span style={{ color: '#333333' }}>{'★'.repeat(5 - t.rating)}</span>
        </span>
        {t.verified && (
          <span
            title="We matched this person to a real order before publishing."
            className="font-space"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '4px 10px', border: '1px solid rgba(111,190,130,0.4)', color: '#7BC98F', fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}
          >
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
            Verified client
          </span>
        )}
      </div>

      {t.headline && <h3 className="font-space" style={{ fontSize: '19px', fontWeight: 700, lineHeight: 1.35, color: '#EAEAEA' }}>{t.headline}</h3>}
      <blockquote className="font-inter" style={{ fontSize: '15px', lineHeight: 1.8, color: '#C8C8C8', fontWeight: 300, whiteSpace: 'pre-line', margin: 0 }}>
        &ldquo;{quote.text}&rdquo;
      </blockquote>
      {maxChars && quote.shortened && (
        <Link href={`/testimonials#t-${t.id}`} className="font-space" style={{ color: GOLD, fontSize: '12px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none' }}>
          Read full story →
        </Link>
      )}
      {t.outcome && (
        <p className="font-inter" style={{ fontSize: '14px', color: '#EAEAEA', borderLeft: `2px solid ${GOLD}`, paddingLeft: '12px' }}>
          <span style={{ color: GOLD, fontWeight: 600 }}>Result: </span>{t.outcome}
        </p>
      )}

      <footer className="font-space" style={{ marginTop: 'auto', paddingTop: '14px', borderTop: '1px solid rgba(197,160,89,0.08)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '8px', fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(197,160,89,0.55)' }}>
        <span>{t.service}</span>
        {month && <span style={{ color: '#555555' }}>Worked with us {month}</span>}
      </footer>
    </article>
  );
}

export default function VerifiedTestimonials({ items }: { items: PublishedTestimonial[] }) {
  if (items.length === 0) return null;
  const verifiedCount = items.filter((t) => t.verified).length;

  return (
    <section id="client-stories" style={{ paddingTop: '80px', paddingBottom: '80px', paddingLeft: 'clamp(20px, 6vw, 100px)', paddingRight: 'clamp(20px, 6vw, 100px)', borderBottom: '1px solid rgba(197,160,89,0.1)' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <p className="font-space" style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(197,160,89,0.6)', marginBottom: '16px' }}>
          Client stories
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '24px', marginBottom: '48px' }}>
          <div style={{ maxWidth: '640px' }}>
            <h2 className="font-space" style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.02em', color: '#EAEAEA', marginBottom: '12px' }}>
              In their own words.
            </h2>
            <p className="font-inter" style={{ fontSize: '16px', lineHeight: 1.7, color: '#888888', fontWeight: 300 }}>
              {verifiedCount > 0 && (verifiedCount === items.length
                ? <>{items.length === 1 ? 'This is from a client' : `All ${items.length} are from clients`} we matched to a real order. </>
                : <>{verifiedCount} of these {verifiedCount === 1 ? 'is' : 'are'} from clients we matched to a real order. </>)}
              Some clients asked to stay anonymous for academic confidentiality; we verify them the same way but never publish their names.
            </p>
          </div>
          <Link href="/testimonials/share" className="font-space" style={{ color: GOLD, fontSize: '12px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', textDecoration: 'none' }}>
            Share yours →
          </Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 340px), 1fr))', gap: '16px' }}>
          {items.map((t) => <TestimonialCard key={t.id} t={t} />)}
        </div>
      </div>
    </section>
  );
}
