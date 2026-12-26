import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { DEFAULT_OG_IMAGE, WHATSAPP_CTA_NOTE } from '@/config/site';
import { serializeJsonLd } from '@/lib/jsonLd';
import { priceAnswer, priceOffer } from '@/lib/servicePricing';
import { getPricedServices } from '@/features/buyer/data';
import { PRIORITY_SERVICE_SLUGS } from '@/features/services/priority';

export const revalidate = 1800;

const TITLE = 'Project Writing, Thesis and Data Analysis Prices in Nigeria';
const DESCRIPTION = "See what it costs: PhD, master's and final year project support, data analysis, CVs and statements of purpose. Clear price ranges and a free consultation.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: 'https://ceewriting.com/pricing' },
  openGraph: { images: [DEFAULT_OG_IMAGE], title: TITLE, description: DESCRIPTION, url: 'https://ceewriting.com/pricing', type: 'website', siteName: 'Cee Writing Service' },
};

const GOLD = '#C5A059';
const PAD_X = 'clamp(20px, 5vw, 100px)';

// Groups shown first; any other category follows in alphabetical order.
const CATEGORY_ORDER = ['Academic Writing', 'Academic Support', 'AI Services', 'Career & Professional', 'Business Writing', 'Document and Letter Writing'];

const FAQS = [
  { q: 'Why is the price a range?', a: 'The final price depends on the length of the work, how complex it is and how soon you need it. We confirm the exact amount with you before any work starts, so there are no surprises.' },
  { q: 'Is the consultation free?', a: 'Yes. Send us your requirements on WhatsApp and we tell you what is needed, the timeline and the exact price, with no obligation.' },
  { q: 'Do revisions cost extra?', a: 'Revisions within 7 days of delivery that relate to your original requirements are included.' },
  { q: 'When do I pay?', a: 'We agree the scope, the date and the price first. Payment is then made before work starts, unless we have agreed another arrangement with you. You can pay by bank transfer, or ask us for other methods.' },
  { q: 'Can I get a refund?', a: 'You can ask for a refund within 14 days of delivery. We review each case. Reasons include work delivered after the agreed date without notice, work that is fundamentally different from what you asked for, or a payment made twice. We do not refund work you have already accepted after revisions or submitted. The full rule is in our terms.' },
  { q: 'Do you work with clients outside Nigeria?', a: 'Yes. Prices are listed in naira; if you are paying from abroad, ask us for the amount in your currency during the consultation.' },
];

export default async function PricingPage() {
  // Highest-value services first within each group (PhD before MSc before BSc).
  const rank = (slug: string) => {
    const i = (PRIORITY_SERVICE_SLUGS as readonly string[]).indexOf(slug);
    return i === -1 ? PRIORITY_SERVICE_SLUGS.length : i;
  };
  const services = (await getPricedServices())
    .filter((s) => s.price)
    .sort((a, b) => rank(a.slug) - rank(b.slug) || (b.price!.high ?? b.price!.low) - (a.price!.high ?? a.price!.low));
  const categories = [...new Set(services.map((s) => s.category))].sort((a, b) => {
    const ia = CATEGORY_ORDER.indexOf(a);
    const ib = CATEGORY_ORDER.indexOf(b);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib) || a.localeCompare(b);
  });

  // Answers the price questions people type, always with the live price.
  const PRICE_QUESTIONS: [string, string][] = [
    ['bsc-project-writing-undergraduate', 'How much does final year project support cost in Nigeria?'],
    ['data-analysis', 'How much does data analysis cost in Nigeria?'],
    ['cv-resume-writing', 'How much does CV writing cost in Nigeria?'],
  ];
  const faqs = [
    ...PRICE_QUESTIONS.flatMap(([slug, q]) => {
      const s = services.find((x) => x.slug === slug);
      return s?.price ? [{ q, a: priceAnswer(s.name, s.price) }] : [];
    }),
    ...FAQS,
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'OfferCatalog',
        '@id': 'https://ceewriting.com/pricing#catalog',
        name: 'Cee Writing services and prices',
        url: 'https://ceewriting.com/pricing',
        itemListElement: services.map((s) => ({
          ...priceOffer(s.price!, `https://ceewriting.com/services/${s.slug}`),
          itemOffered: { '@type': 'Service', name: s.name, url: `https://ceewriting.com/services/${s.slug}`, provider: { '@id': 'https://ceewriting.com/#organization' } },
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  };

  return (
    <main style={{ backgroundColor: '#0A0A0A', color: '#EAEAEA', minHeight: '100vh' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <Navbar />
      <section style={{ padding: `clamp(120px, 16vw, 170px) ${PAD_X} clamp(40px, 6vw, 70px)` }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <p className="font-space" style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: GOLD }}>Pricing</p>
          <h1 className="font-space" style={{ fontSize: 'clamp(32px, 5vw, 54px)', fontWeight: 700, lineHeight: 1.1, margin: '18px 0 0' }}>
            Project, thesis, data analysis and CV <span style={{ color: GOLD }}>prices in Nigeria</span>
          </h1>
          <p className="font-inter" style={{ fontSize: 'clamp(17px, 2vw, 20px)', lineHeight: 1.7, color: '#B5B5B5', fontWeight: 300, margin: '22px 0 0', maxWidth: '760px' }}>
            Every service and its price range in one place. Your exact price depends on length, complexity and deadline, and is confirmed with you before any work starts.
          </p>
          <div style={{ marginTop: '32px' }}>
            <WhatsAppButton placement="pricing_hero" topic="a price quote" variant="gold" label="Get your exact price on WhatsApp" />
            <p className="font-inter" style={{ fontSize: '13px', color: '#8A8A8A', marginTop: '14px' }}>{WHATSAPP_CTA_NOTE}</p>
          </div>
        </div>
      </section>

      {categories.map((cat) => (
        <section key={cat} style={{ padding: `clamp(24px, 4vw, 44px) ${PAD_X}` }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <h2 className="font-space" style={{ fontSize: 'clamp(22px, 3vw, 30px)', fontWeight: 700, margin: '0 0 18px' }}>{cat}</h2>
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
              {services.filter((s) => s.category === cat).map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline', gap: '6px 24px', padding: '18px 0', borderBottom: '1px solid rgba(255,255,255,0.08)', textDecoration: 'none' }}
                >
                  <span className="font-space" style={{ fontSize: '17px', fontWeight: 600, color: '#EAEAEA', minWidth: 0 }}>{s.name}</span>
                  <span className="font-space" style={{ fontSize: '16px', fontWeight: 700, color: GOLD, whiteSpace: 'nowrap' }}>{s.price!.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section style={{ padding: `clamp(50px, 8vw, 90px) ${PAD_X}` }}>
        <div style={{ maxWidth: '860px', margin: '0 auto' }}>
          <h2 className="font-space" style={{ fontSize: 'clamp(24px, 3.5vw, 34px)', fontWeight: 700, margin: 0 }}>Questions about pricing</h2>
          <div style={{ marginTop: '28px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
            {faqs.map((f) => (
              <details key={f.q} style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', padding: '22px 0' }}>
                <summary className="font-space" style={{ cursor: 'pointer', fontSize: '18px', fontWeight: 600, lineHeight: 1.45 }}>{f.q}</summary>
                <p className="font-inter" style={{ fontSize: '16px', lineHeight: 1.8, color: '#A8A8A8', margin: '14px 0 0' }}>{f.a}</p>
              </details>
            ))}
          </div>
          <p className="font-inter" style={{ marginTop: '36px', fontSize: '16px', color: '#9A9A9A', lineHeight: 1.8 }}>
            Not sure which service you need? <Link href="/help" style={{ color: GOLD, textDecoration: 'none' }}>Find help by situation or software</Link>. Read our <Link href="/terms" style={{ color: GOLD, textDecoration: 'none' }}>payment, revision and refund terms</Link>.
          </p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
