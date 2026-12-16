import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { DEFAULT_OG_IMAGE, GOOGLE_PROFILE_URL, MEETING_AREAS, WHATSAPP_CTA_NOTE } from '@/config/site';
import { serializeJsonLd } from '@/lib/jsonLd';

const URL = 'https://ceewriting.com/writing-services-ibadan';
const TITLE = 'Writing Services in Ibadan: CV, Editing, Project Support';
const DESCRIPTION = 'Looking for writing services in Ibadan? Get help with CVs, statements of purpose, thesis editing and data analysis. Meet us by appointment or online.';

/** Shown once the picture has been added to public/images. */
const PHOTO = '/images/writing-services-ibadan-featured.webp';
const hasPhoto = existsSync(join(process.cwd(), 'public', PHOTO));

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { images: [hasPhoto ? PHOTO : DEFAULT_OG_IMAGE], title: TITLE, description: DESCRIPTION, url: URL, type: 'website', siteName: 'Cee Writing Service' },
};

const SERVICES = [
  { label: 'CV and résumé writing', href: '/services/cv-resume-writing', note: 'A clear, honest CV for the job you want, in Nigeria or abroad.' },
  { label: 'Cover letters', href: '/services/cover-letter-writing', note: 'A letter that answers the advert and sounds like you.' },
  { label: 'Statements of purpose', href: '/services/statement-of-purpose', note: 'Your own story, better structured and clearly written.' },
  { label: 'Scholarship essays', href: '/services/scholarship-essay', note: 'Honest feedback on your draft before you submit it.' },
  { label: 'Final year project support', href: '/services/bsc-project-writing-undergraduate', note: 'Topic checks, draft reviews, corrections and defence practice.' },
  { label: 'PhD and master’s thesis support', href: '/services/phd-thesis-writing-doctoral', note: 'Research design, editing, analysis and viva preparation.' },
  { label: 'Data analysis', href: '/services/data-analysis', note: 'SPSS, Stata, R, Python, NVivo, SmartPLS, AMOS and EViews.' },
  { label: 'Questionnaire design and analysis', href: '/help/questionnaire-design-and-analysis', note: 'Bring your printed questionnaires. We can collect them from you.' },
];

const STEPS = [
  'Send us a WhatsApp message. Say what you need and when it is due.',
  'Agree the scope and the price with us before any work starts.',
  'Choose how to talk: WhatsApp, a call, or a meeting at one of the places above.',
  'Bring or send your brief, your draft, your questionnaires or your data file.',
];

const FAQS = [
  { q: 'I searched for writing services near me. Do I have to come to you?', a: 'No. Most clients send everything online and never need to travel. If you are in Ibadan and prefer to talk face to face, message us first and we will agree a day, a time and a place.' },
  { q: 'Where in Ibadan can we meet?', a: `We meet clients by appointment around ${MEETING_AREAS.slice(0, -1).join(', ')} and ${MEETING_AREAS.at(-1)}. Please do not travel before we have confirmed the meeting with you.` },
  { q: 'Can I hand over printed questionnaires?', a: 'Yes. This is one of the main reasons clients meet us. Number the questionnaires before you bring them, and keep your own count, so that both of us can confirm how many you handed over.' },
  { q: 'Do you work with people outside Ibadan?', a: 'Yes. We work online with clients across Nigeria and in other countries. The service is the same, and you receive your files by email or WhatsApp.' },
  { q: 'Will you write my project or thesis for me?', a: 'We support your research. We do not replace you as the author. We review drafts, edit, analyse data, explain results and prepare you for your defence, so you can stand behind the work you submit.' },
  { q: 'How much do your writing services cost?', a: 'It depends on the work, the length and the deadline. Our prices page shows where each service starts, and we confirm your exact price before you pay.' },
];

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Writing services in Ibadan',
    serviceType: 'Writing, editing and research support',
    url: URL,
    description: DESCRIPTION,
    provider: { '@id': 'https://ceewriting.com/#organization' },
    areaServed: { '@type': 'City', name: 'Ibadan', containedInPlace: { '@type': 'State', name: 'Oyo State' } },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://ceewriting.com' },
      { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://ceewriting.com/services' },
      { '@type': 'ListItem', position: 3, name: 'Writing services in Ibadan', item: URL },
    ],
  },
];

export default function WritingServicesIbadanPage() {
  return (
    <main className="min-h-screen bg-bg-main flex flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <Navbar />

      <section className="flex-1 mx-auto w-full max-w-5xl px-5 pt-36 pb-20 sm:px-8 lg:pt-44">
        <p className="font-space text-xs font-bold uppercase tracking-[0.2em] text-gold">Ibadan, Oyo State</p>
        <h1 className="mt-4 font-space text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">
          Writing services in Ibadan, in person or online
        </h1>
        <p className="mt-5 max-w-2xl text-lg font-light leading-relaxed text-text-muted">
          Cee Writing is based in Ibadan. We help with CVs, statements of purpose, editing, data analysis and research support.
          You can meet us by appointment, or do everything on WhatsApp without leaving your house.
        </p>
        <div className="mt-8">
          <WhatsAppButton placement="ibadan_hero" topic="writing services in Ibadan" variant="gold" label="Ask us on WhatsApp" />
          <p className="mt-3 text-sm text-text-muted">{WHATSAPP_CTA_NOTE}</p>
        </div>

        {hasPhoto && (
          <Image src={PHOTO} alt="A client handing printed questionnaires to a Cee Writing consultant at a table in Ibadan" width={1200} height={675} priority sizes="(max-width: 1024px) 100vw, 1024px" className="mt-12 h-auto w-full rounded-2xl" />
        )}

        <h2 className="mt-16 font-space text-2xl font-bold text-text-primary">What can we help you with?</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {SERVICES.map((s) => (
            <Link key={s.href} href={s.href} className="group rounded-xl border border-gold/15 p-5 transition hover:border-gold">
              <h3 className="font-space text-base font-bold text-text-primary group-hover:text-gold">{s.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">{s.note}</p>
            </Link>
          ))}
        </div>
        <p className="mt-5 text-text-muted">
          See <Link href="/services" className="text-gold underline">all services</Link> and{' '}
          <Link href="/pricing" className="text-gold underline">prices</Link>.
        </p>

        <h2 className="mt-16 font-space text-2xl font-bold text-text-primary">Where we meet clients in Ibadan</h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-text-muted">
          We meet by appointment only, so please message us before you travel. These are the areas we use:
        </p>
        <ul className="mt-5 flex flex-wrap gap-3">
          {MEETING_AREAS.map((area) => (
            <li key={area} className="rounded-full border border-gold/25 px-4 py-2 text-sm text-text-primary">{area}</li>
          ))}
        </ul>
        <p className="mt-5 text-text-muted">
          <a href={GOOGLE_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="text-gold underline">See our Google profile and reviews</a>
        </p>

        <h2 className="mt-16 font-space text-2xl font-bold text-text-primary">When is it better to meet, and when is online enough?</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-gold/20 bg-bg-card p-6">
            <h3 className="font-space text-lg font-bold text-text-primary">Meet us when</h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-text-muted marker:text-gold">
              <li>You have printed questionnaires to hand over.</li>
              <li>Your supervisor wrote corrections by hand and you want to go through them.</li>
              <li>You understand better when somebody explains it to you face to face.</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-gold/20 bg-bg-card p-6">
            <h3 className="font-space text-lg font-bold text-text-primary">Online is enough when</h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-text-muted marker:text-gold">
              <li>You need a CV, cover letter or statement of purpose.</li>
              <li>Your draft or your data is already a file on your phone or laptop.</li>
              <li>You want to save the transport money and the time.</li>
            </ul>
          </div>
        </div>

        <h2 className="mt-16 font-space text-2xl font-bold text-text-primary">How it works</h2>
        <ol className="mt-6 space-y-4">
          {STEPS.map((step, i) => (
            <li key={step} className="flex gap-4 text-text-muted">
              <span className="font-space font-bold text-gold">{i + 1}.</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>

        <h2 className="mt-16 font-space text-2xl font-bold text-text-primary">Questions people ask</h2>
        <div className="mt-6 max-w-3xl space-y-8">
          {FAQS.map((f) => (
            <div key={f.q}>
              <h3 className="font-space text-lg font-bold text-text-primary">{f.q}</h3>
              <p className="mt-2 leading-relaxed text-text-muted">{f.a}</p>
            </div>
          ))}
        </div>

        <p className="mt-16 text-text-muted">
          Not sure whom to trust? Read <Link href="/blog/writing-services-near-me" className="text-gold underline">how to choose a writing service near you</Link>. Want other ways to reach us? See the <Link href="/contact" className="text-gold underline">contact page</Link> or read{' '}
          <Link href="/testimonials" className="text-gold underline">what clients say</Link>.
        </p>
      </section>

      <Footer />
    </main>
  );
}
