import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import TestimonialHighlights from '@/features/testimonials/TestimonialHighlights';
import SampleAnalysis from '@/features/services/components/SampleAnalysis';
import { ClientQuoteCard } from '@/features/services/components/ServiceSpecifics';
import { WHATSAPP_CTA_NOTE } from '@/config/site';
import { serializeJsonLd } from '@/lib/jsonLd';
import { priceAnswer, priceOffer } from '@/lib/servicePricing';
import { buyerPageBySlug, type BuyerPage } from './content';
import { getPricedServices } from './data';

const BASE = 'https://ceewriting.com';
const GOLD = '#C5A059';
const PAD_X = 'clamp(20px, 5vw, 100px)';
const SECTION_Y = 'clamp(56px, 9vw, 110px)';

const eyebrowStyle: React.CSSProperties = {
  fontSize: '11px', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: GOLD,
};
const h2Style: React.CSSProperties = {
  fontSize: 'clamp(26px, 4vw, 40px)', fontWeight: 700, lineHeight: 1.15, color: '#EAEAEA', margin: '14px 0 0',
};

function Check() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="2.2" aria-hidden="true" style={{ flexShrink: 0, marginTop: '4px' }}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function breadcrumb(page: BuyerPage) {
  return page.kind === 'software'
    ? [
        { name: 'Home', href: '/' },
        { name: 'Services', href: '/services' },
        { name: 'Data Analysis', href: '/services/data-analysis' },
        { name: page.name.replace(/ (data|econometric|qualitative) analysis$| analysis$/i, ''), href: page.path },
      ]
    : [
        { name: 'Home', href: '/' },
        page.kind === 'problem' ? { name: 'Get help', href: '/help' } : { name: 'Services', href: '/services' },
        { name: { hire: page.h1, section: page.crumb ?? page.name, problem: page.name }[page.kind], href: page.path },
      ];
}

export default async function BuyerLandingPage({ page }: { page: BuyerPage }) {
  const services = await getPricedServices();
  const priceService = page.priceService ? services.find((s) => s.slug === page.priceService) : undefined;
  const price = priceService?.price ?? null;
  const priceText = price ? `${price.label}` : page.priceNote;
  const choices = (page.choices ?? []).map((c) => ({ ...c, topic: c.topic ?? (c.service && c.link ? c.link : page.name), link: c.link ? { label: c.link, href: c.href ?? `/services/${c.service}` } : null, row: services.find((s) => s.slug === c.service) }));
  const pricedChoices = choices.filter((c) => c.row?.price);
  const priceReply = price
    ? priceAnswer(priceService!.name, price)
    : pricedChoices.length > 0
      ? `${pricedChoices.map((c) => `${c.row!.name}: ${c.row!.price!.label}`).join('. ')}. The exact price depends on length, complexity and deadline, and is confirmed with you before any work starts.`
      : null;
  const faqs = page.priceQuestion && priceReply ? [{ q: page.priceQuestion, a: priceReply }, ...page.faqs] : page.faqs;
  const url = `${BASE}${page.path}`;
  const crumbs = breadcrumb(page);
  const related = page.related.map(buyerPageBySlug).filter((p): p is BuyerPage => Boolean(p));
  const linkedServices = page.services
    .map((s) => ({ ...s, row: services.find((r) => r.slug === s.slug) }))
    .filter((s) => s.row);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: page.h1,
        description: page.metaDescription,
        url,
        serviceType: page.name,
        provider: { '@id': `${BASE}/#organization` },
        areaServed: [...(page.areas ?? []).filter((a) => a.name !== 'Outside Nigeria').map((a) => ({ '@type': 'City', name: a.name })), 'Nigeria', 'United Kingdom', 'United States', 'Canada'],
        ...(price ? { offers: priceOffer(price, url) } : {}),
        ...(pricedChoices.length > 0
          ? { offers: pricedChoices.map((c) => ({ ...priceOffer(c.row!.price!, `${BASE}/services/${c.service}`), itemOffered: { '@type': 'Service', name: c.row!.name, url: `${BASE}/services/${c.service}` } })) }
          : {}),
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: `${BASE}${c.href === '/' ? '' : c.href}` })),
      },
    ],
  };

  return (
    <main style={{ backgroundColor: '#0A0A0A', color: '#EAEAEA', minHeight: '100vh' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <Navbar />

      {/* Hero */}
      <section style={{ padding: `clamp(120px, 16vw, 170px) ${PAD_X} ${SECTION_Y}`, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <nav aria-label="Breadcrumb" className="font-inter" style={{ fontSize: '13px', color: '#9A9A9A', marginBottom: '28px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {crumbs.map((c, i) => (
              <span key={c.href} style={{ display: 'inline-flex', gap: '8px' }}>
                {i > 0 && <span aria-hidden="true">/</span>}
                {i < crumbs.length - 1 ? (
                  <Link href={c.href} style={{ color: '#999', textDecoration: 'none' }}>{c.name}</Link>
                ) : (
                  <span aria-current="page" style={{ color: '#C9C9C9' }}>{c.name}</span>
                )}
              </span>
            ))}
          </nav>
          <p className="font-space" style={eyebrowStyle}>{page.eyebrow}</p>
          <h1 className="font-space" style={{ fontSize: 'clamp(34px, 6vw, 64px)', fontWeight: 700, lineHeight: 1.08, margin: '18px 0 0', maxWidth: '900px' }}>
            {page.h1}
          </h1>
          <p className="font-inter" style={{ fontSize: 'clamp(17px, 2vw, 20px)', lineHeight: 1.7, color: '#B5B5B5', fontWeight: 300, margin: '24px 0 0', maxWidth: '760px' }}>
            {page.lead}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', marginTop: '36px' }}>
            <WhatsAppButton placement={`buyer_hero_${page.slug}`} topic={page.name} variant="gold" />
            <Link
              href="/pricing"
              className="font-space"
              style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '16px 26px', fontSize: '13px', fontWeight: 700, letterSpacing: '0.06em', color: '#EAEAEA', border: '1px solid rgba(197,160,89,0.35)', textDecoration: 'none' }}
            >
              See all prices
            </Link>
          </div>
          <p className="font-inter" style={{ fontSize: '13px', color: '#8A8A8A', marginTop: '16px' }}>{WHATSAPP_CTA_NOTE}</p>
          {page.facts && (
            <ul className="font-inter" style={{ listStyle: 'none', padding: 0, margin: '32px 0 0', display: 'flex', flexWrap: 'wrap', gap: '10px 26px', fontSize: '15px', color: '#C9C9C9' }}>
              {page.facts.map((f) => (
                <li key={f} style={{ display: 'flex', gap: '10px' }}><Check /><span>{f}</span></li>
              ))}
            </ul>
          )}
          {priceText && (
            <p className="font-space" style={{ marginTop: '28px', fontSize: '13px', fontWeight: 700, letterSpacing: '0.08em', color: GOLD }}>
              {price ? 'PRICE: ' : ''}{priceText.toUpperCase()}
              {price && <span style={{ color: '#8A8A8A', fontWeight: 500, letterSpacing: 0 }}> · confirmed with you before any work starts</span>}
            </p>
          )}
        </div>
      </section>

      {/* Which one are you? */}
      {choices.length > 0 && (
        <section style={{ padding: `${SECTION_Y} ${PAD_X}`, backgroundColor: '#0E0E0E', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <p className="font-space" style={eyebrowStyle}>{page.choicesEyebrow}</p>
            <h2 className="font-space" style={h2Style}>{page.choicesHeading}</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 420px), 1fr))', gap: '16px', marginTop: '40px' }}>
              {choices.map((c) => (
                <div key={c.title} style={{ display: 'flex', flexDirection: 'column', minWidth: 0, border: '1px solid rgba(197,160,89,0.25)', backgroundColor: '#111', padding: 'clamp(22px, 3vw, 34px)' }}>
                  <h3 className="font-space" style={{ fontSize: '24px', fontWeight: 700, color: '#EAEAEA', margin: 0 }}>{c.title}</h3>
                  <p className="font-space" style={{ fontSize: '13px', fontWeight: 700, color: GOLD, margin: '8px 0 0', lineHeight: 1.6 }}>{c.degrees}</p>
                  <p className="font-inter" style={{ fontSize: '16px', lineHeight: 1.65, color: '#DADADA', margin: '18px 0 0' }}>{c.problem}</p>
                  <p className="font-inter" style={{ fontSize: '15px', lineHeight: 1.75, color: '#A8A8A8', margin: '12px 0 0', flex: 1 }}>{c.help}</p>
                  {c.row?.price && <p className="font-space" style={{ fontSize: '18px', fontWeight: 700, color: '#EAEAEA', margin: '20px 0 0' }}>{c.row.price.label}</p>}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '20px' }}>
                    {c.link && <Link href={c.link.href} className="font-space" style={{ display: 'inline-flex', alignItems: 'center', padding: '13px 18px', fontSize: '13px', fontWeight: 700, color: '#EAEAEA', border: '1px solid rgba(197,160,89,0.35)', textDecoration: 'none' }}>{c.link.label}</Link>}
                    <WhatsAppButton placement={`section_${page.slug}_${c.service ?? 'guide'}`} topic={c.topic} label="Ask on WhatsApp" style={{ padding: '13px 18px' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Intro + signs */}
      <section style={{ padding: `${SECTION_Y} ${PAD_X}` }}>
        <div className="grid grid-cols-1 lg:grid-cols-2" style={{ maxWidth: '1100px', margin: '0 auto', gap: 'clamp(36px, 6vw, 80px)', alignItems: 'start' }}>
          <div className="min-w-0">
            {page.intro.map((p) => (
              <p key={p.slice(0, 30)} className="font-inter" style={{ fontSize: '17px', lineHeight: 1.85, color: '#B0B0B0', fontWeight: 300, marginBottom: '20px' }}>{p}</p>
            ))}
          </div>
          <div className="min-w-0" style={{ border: '1px solid rgba(197,160,89,0.25)', backgroundColor: '#111', padding: 'clamp(24px, 4vw, 40px)' }}>
            <p className="font-space" style={eyebrowStyle}>Sound familiar?</p>
            <ul style={{ listStyle: 'none', padding: 0, margin: '20px 0 0', display: 'grid', gap: '16px' }}>
              {page.signs.map((s) => (
                <li key={s} className="font-inter" style={{ display: 'flex', gap: '12px', fontSize: '16px', lineHeight: 1.6, color: '#DADADA' }}>
                  <Check />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
            <div style={{ marginTop: '28px' }}>
              <WhatsAppButton placement={`buyer_signs_${page.slug}`} topic={page.name} label="Tell us where you are stuck" style={{ width: '100%' }} />
            </div>
          </div>
        </div>
      </section>

      {/* What we do */}
      <section style={{ padding: `${SECTION_Y} ${PAD_X}`, backgroundColor: '#0E0E0E', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <p className="font-space" style={eyebrowStyle}>What we do</p>
          <h2 className="font-space" style={h2Style}>{page.workHeading}</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))', gap: '1px', backgroundColor: 'rgba(255,255,255,0.06)', marginTop: '44px', border: '1px solid rgba(255,255,255,0.06)' }}>
            {page.work.map((w) => (
              <div key={w.title} style={{ backgroundColor: '#0E0E0E', padding: 'clamp(24px, 3vw, 34px)' }}>
                <h3 className="font-space" style={{ fontSize: '18px', fontWeight: 700, color: '#EAEAEA', margin: 0 }}>{w.title}</h3>
                <p className="font-inter" style={{ fontSize: '15px', lineHeight: 1.75, color: '#9A9A9A', margin: '12px 0 0' }}>{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {page.showSample && <SampleAnalysis />}

      {page.tables?.map((t) => (
        <section key={t.heading} style={{ padding: `${SECTION_Y} ${PAD_X} 0` }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <p className="font-space" style={eyebrowStyle}>{t.eyebrow}</p>
            <h2 className="font-space" style={h2Style}>{t.heading}</h2>
            <p className="font-inter" style={{ fontSize: '17px', lineHeight: 1.8, color: '#B0B0B0', fontWeight: 300, margin: '18px 0 0', maxWidth: '760px' }}>{t.intro}</p>
            <table className="font-inter" style={{ width: '100%', tableLayout: 'fixed', borderCollapse: 'collapse', marginTop: '32px', border: '1px solid rgba(197,160,89,0.25)', backgroundColor: '#111', fontSize: 'clamp(14px, 1.6vw, 16px)', lineHeight: 1.65, textAlign: 'left', overflowWrap: 'break-word' }}>
              <thead>
                <tr>
                  {t.head.map((h) => (
                    <th key={h} scope="col" className="font-space" style={{ padding: 'clamp(12px, 2vw, 18px)', color: GOLD, fontWeight: 700, borderBottom: '1px solid rgba(197,160,89,0.25)' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {t.rows.map(([a, b]) => (
                  <tr key={a}>
                    <th scope="row" style={{ padding: 'clamp(12px, 2vw, 18px)', verticalAlign: 'top', fontWeight: 600, color: '#EAEAEA', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>{a}</th>
                    <td style={{ padding: 'clamp(12px, 2vw, 18px)', verticalAlign: 'top', color: '#B5B5B5', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {(t.note || t.source) && (
              <p className="font-inter" style={{ fontSize: '14px', lineHeight: 1.75, color: '#9A9A9A', margin: '16px 0 0', maxWidth: '860px' }}>
                {t.note}
                {t.source && <>{' '}<a href={t.source.href} target="_blank" rel="noopener noreferrer" style={{ color: GOLD, textDecoration: 'underline' }}>{t.source.label}</a></>}
              </p>
            )}
          </div>
        </section>
      ))}

      {/* Deliverables + what to send */}
      <section style={{ padding: `${SECTION_Y} ${PAD_X}` }}>
        <div className="grid grid-cols-1 md:grid-cols-2" style={{ maxWidth: '1100px', margin: '0 auto', gap: 'clamp(40px, 6vw, 80px)' }}>
          {[
            { eyebrow: 'What you get', title: 'Delivered to you', items: page.deliverables },
            { eyebrow: 'To get started', title: 'What to send us', items: page.sendUs },
          ].map((col) => (
            <div key={col.title} className="min-w-0">
              <p className="font-space" style={eyebrowStyle}>{col.eyebrow}</p>
              <h2 className="font-space" style={{ ...h2Style, fontSize: 'clamp(24px, 3vw, 32px)' }}>{col.title}</h2>
              <ul style={{ listStyle: 'none', padding: 0, margin: '28px 0 0', display: 'grid', gap: '14px' }}>
                {col.items.map((d) => (
                  <li key={d} className="font-inter" style={{ display: 'flex', gap: '12px', fontSize: '16px', lineHeight: 1.65, color: '#C9C9C9' }}>
                    <Check />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Where we work */}
      {page.areas && (
        <section style={{ padding: `0 ${PAD_X} ${SECTION_Y}` }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <p className="font-space" style={eyebrowStyle}>Where we work</p>
            <h2 className="font-space" style={{ ...h2Style, fontSize: 'clamp(24px, 3vw, 32px)' }}>In person in Ibadan, online everywhere else</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 240px), 1fr))', gap: '16px', marginTop: '28px' }}>
              {page.areas.map((a) => (
                <div key={a.name} style={{ border: '1px solid rgba(255,255,255,0.08)', backgroundColor: '#111', padding: '22px' }}>
                  <h3 className="font-space" style={{ fontSize: '18px', fontWeight: 700, margin: 0 }}>{a.name}</h3>
                  <p className="font-space" style={{ fontSize: '12px', fontWeight: 700, color: GOLD, margin: '8px 0 0' }}>{a.how}</p>
                  <p className="font-inter" style={{ fontSize: '15px', lineHeight: 1.7, color: '#A8A8A8', margin: '10px 0 0' }}>{a.detail}</p>
                </div>
              ))}
            </div>
            <p className="font-inter" style={{ fontSize: '15px', color: '#9A9A9A', margin: '22px 0 0' }}>
              In Ibadan? See <Link href="/writing-services-ibadan" style={{ color: GOLD }}>where we meet clients</Link>.
            </p>
          </div>
        </section>
      )}

      {/* Mid CTA */}
      <section style={{ padding: `0 ${PAD_X} ${SECTION_Y}` }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', border: '1px solid rgba(197,160,89,0.3)', background: 'linear-gradient(135deg, rgba(197,160,89,0.12), rgba(197,160,89,0.02))', padding: 'clamp(28px, 5vw, 56px)', display: 'flex', flexWrap: 'wrap', gap: '24px', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ flex: '1 1 min(100%, 420px)', minWidth: 0 }}>
            <h2 className="font-space" style={{ fontSize: 'clamp(22px, 3vw, 30px)', fontWeight: 700, margin: 0 }}>Send your files on WhatsApp</h2>
            <p className="font-inter" style={{ fontSize: '16px', lineHeight: 1.7, color: '#B0B0B0', margin: '10px 0 0' }}>
              Share what you have and your deadline. We tell you what is needed, how long it will take and the exact price before any work starts.
            </p>
          </div>
          <WhatsAppButton placement={`buyer_mid_${page.slug}`} topic={page.name} />
        </div>
      </section>

      {page.quote && <ClientQuoteCard quote={page.quote} />}
      <TestimonialHighlights services={page.testimonials} levels={page.testimonialLevels} serviceName={page.kind === 'hire' || page.kind === 'section' ? undefined : page.name} onlyMatching={Boolean(page.quote || page.testimonialLevels || page.testimonials.length === 0)} />

      {/* FAQ */}
      <section style={{ padding: `${SECTION_Y} ${PAD_X}` }}>
        <div style={{ maxWidth: '860px', margin: '0 auto' }}>
          <p className="font-space" style={eyebrowStyle}>Questions</p>
          <h2 className="font-space" style={h2Style}>Frequently asked questions</h2>
          <div style={{ marginTop: '36px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
            {faqs.map((f) => (
              <details key={f.q} style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', padding: '22px 0' }}>
                <summary className="font-space" style={{ cursor: 'pointer', fontSize: '18px', fontWeight: 600, color: '#EAEAEA', lineHeight: 1.45 }}>{f.q}</summary>
                <p className="font-inter" style={{ fontSize: '16px', lineHeight: 1.8, color: '#A8A8A8', margin: '14px 0 0' }}>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      <section style={{ padding: `${SECTION_Y} ${PAD_X}`, backgroundColor: '#0E0E0E', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <p className="font-space" style={eyebrowStyle}>Related help</p>
          <h2 className="font-space" style={{ ...h2Style, fontSize: 'clamp(24px, 3vw, 32px)' }}>You might also need</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 240px), 1fr))', gap: '16px', marginTop: '32px' }}>
            {related.map((r) => (
              <Link key={r.slug} href={r.path} style={{ display: 'block', border: '1px solid rgba(255,255,255,0.08)', padding: '22px', textDecoration: 'none', backgroundColor: '#121212' }}>
                <span className="font-space" style={{ ...eyebrowStyle, fontSize: '10px', color: 'rgba(197,160,89,0.9)' }}>{{ software: 'Software', problem: 'Get help', hire: 'Hire us', section: 'Services' }[r.kind]}</span>
                <span className="font-space" style={{ display: 'block', fontSize: '17px', fontWeight: 700, color: '#EAEAEA', marginTop: '10px', lineHeight: 1.35 }}>{r.h1}</span>
              </Link>
            ))}
          </div>
          {linkedServices.length > 0 && (
            <p className="font-inter" style={{ marginTop: '32px', fontSize: '15px', color: '#9A9A9A', lineHeight: 1.8 }}>
              Services:{' '}
              {linkedServices.map((s, i) => (
                <span key={s.slug}>
                  {i > 0 && ' · '}
                  <Link href={`/services/${s.slug}`} style={{ color: GOLD, textDecoration: 'underline' }}>{s.label}</Link>
                  {s.row?.price && <span style={{ color: '#9A9A9A' }}> ({s.row.price.label})</span>}
                </span>
              ))}
              {' · '}
              <Link href="/help" style={{ color: GOLD, textDecoration: 'underline' }}>All help topics</Link>
            </p>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
