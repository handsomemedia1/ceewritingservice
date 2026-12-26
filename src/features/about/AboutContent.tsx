import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import TestimonialHighlights from '@/features/testimonials/TestimonialHighlights';
import { GOOGLE_PROFILE_URL, SITE_EMAIL, WHATSAPP_CTA_NOTE } from '@/config/site';
import { TEAM } from '@/config/team';

/*
 * About page. Written in the first person plural ("we"): Cee Writing is presented as a team, not one person.
 * Facts here must stay true; numbers come from the figures the business already publishes.
 */

const GOLD = '#C5A059';
const PAD_X = 'clamp(20px, 5vw, 100px)';
const SECTION_Y = 'clamp(64px, 10vw, 120px)';

const eyebrow: React.CSSProperties = { fontSize: '11px', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: GOLD };
const h2: React.CSSProperties = { fontSize: 'clamp(30px, 4.5vw, 50px)', fontWeight: 700, lineHeight: 1.1, color: '#EAEAEA', margin: '16px 0 0' };
const body: React.CSSProperties = { fontSize: '17px', lineHeight: 1.85, color: '#ABABAB', fontWeight: 300, margin: '0 0 20px' };

const STATS = [
  { num: '500+', label: 'Clients supported' },
  { num: '7 days', label: 'Revisions included' },
  { num: '6+', label: 'Countries served' },
  { num: '2023', label: 'Founded' },
];

const PHD_SUPPORT = [
  { title: 'Proposal and research design', desc: 'Sharpening the research problem, aims and questions, and choosing a design and methodology your committee will accept.' },
  { title: 'Literature review and framework', desc: 'Organising a large body of reading into a critical review, finding the gap, and building the conceptual or theoretical framework.' },
  { title: 'Methodology chapter', desc: 'Sampling, instruments, validity and reliability, ethics and analysis plans, written so you can defend every choice.' },
  { title: 'Advanced data analysis', desc: 'Structural equation modelling (SmartPLS, AMOS), panel and time-series econometrics (Stata, EViews), multilevel models in R, and qualitative analysis in NVivo.' },
  { title: 'Chapter reviews and supervisor corrections', desc: 'Detailed feedback on drafts, correction plans for supervisor comments, and consistency across a 200-page thesis.' },
  { title: 'Editing, formatting and integrity checks', desc: 'Academic editing, referencing, formatting to your university’s rules, and Turnitin similarity and AI reports.' },
  { title: 'Viva and defence preparation', desc: 'Likely examiner questions, a clear summary of your contribution, and mock defence sessions.' },
  { title: 'Publishing from your thesis', desc: 'Turning chapters into journal articles, choosing suitable journals and avoiding predatory ones.' },
];

const WHO = [
  { title: 'PhD researchers', desc: 'Our main focus. Doctoral work is long, technical and often lonely; we support the whole journey from proposal to viva and publication.', href: '/services/phd-thesis-writing-doctoral' },
  { title: 'Master’s students', desc: 'Dissertations, research proposals, data analysis and editing for MSc, MBA, MPH and other master’s programmes.', href: '/services/msc-project-dissertation-writing-postgraduate' },
  { title: 'Final-year undergraduates', desc: 'Project topics, Chapter 4 analysis, supervisor corrections and defence preparation.', href: '/services/bsc-project-writing-undergraduate' },
  { title: 'Scholarship applicants and professionals', desc: 'Statements of purpose, scholarship essays, CVs, LinkedIn profiles, proposals and business documents.', href: '/services' },
];

const PRINCIPLES = [
  { title: 'Your research stays yours', desc: 'We analyse, explain, review, edit and coach. Your ideas, your data and your understanding of the work remain yours, and we make sure you can explain and defend every result.' },
  { title: 'We never invent or alter data', desc: 'Every analysis uses the data you collected. We do not fabricate responses, delete inconvenient cases or change numbers to make a hypothesis significant.' },
  { title: 'Real checks, honestly reported', desc: 'Similarity and AI reports come from genuine tools, and we fix problems with proper paraphrasing, quotation and citation, never with tricks.' },
  { title: 'People, not just software', desc: 'Our work is human-led. We may use software and AI tools for checking and formatting, but the analysis, judgement and writing decisions are made by people.' },
  { title: 'Strict confidentiality', desc: 'We do not share your documents or data with anyone, and we do not publish or reuse your work.' },
  { title: 'Clear prices before we start', desc: 'Every service has a published price range, and your exact price is agreed before any work begins. Revisions within 7 days are included.' },
];

const JOURNEY = [
  { year: '2023', title: 'The beginning', desc: 'We started by helping students with plagiarism checks, CVs and academic documents.' },
  { year: '2024', title: 'Growing trust', desc: 'We passed 200 clients across Nigeria, gained official Turnitin access and expanded into research and data analysis support.' },
  { year: '2025', title: 'Going international', desc: 'We began supporting Nigerian students and professionals in the UK, Canada and the USA, alongside clients at home.' },
  { year: '2026', title: 'A research-support hub', desc: 'With 500+ clients, we now focus on postgraduate research, especially PhD support, and share free guides, tools and a research community.' },
];

const FREE = [
  { title: 'Knowledge Hub', desc: 'Guides on research methods, statistics and academic writing.', href: '/blog' },
  { title: 'Research glossary', desc: 'Plain-English definitions of research and statistics terms.', href: '/research/glossary' },
  { title: 'Free tools', desc: 'A statistical test selector and a GPA converter.', href: '/tools' },
  { title: 'Researchers Hub', desc: 'Free WhatsApp groups for undergraduate, postgraduate and publishing support.', href: '/researchers-hub' },
];

export default function AboutContent() {
  return (
    <main style={{ backgroundColor: '#0A0A0A', color: '#EAEAEA', minHeight: '100vh' }}>
      <Navbar />

      {/* Hero */}
      <section style={{ position: 'relative', overflow: 'hidden', padding: `clamp(130px, 17vw, 190px) ${PAD_X} ${SECTION_Y}` }}>
        <Image src="/images/services/hero.jpg" alt="" fill priority style={{ objectFit: 'cover', opacity: 0.12, filter: 'grayscale(100%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(10,10,10,0.4), #0A0A0A)' }} />
        <div style={{ position: 'relative', maxWidth: '1100px', margin: '0 auto' }}>
          <p className="font-space" style={eyebrow}>About Cee Writing</p>
          <h1 className="font-space" style={{ fontSize: 'clamp(38px, 6.5vw, 76px)', fontWeight: 700, lineHeight: 1.05, margin: '18px 0 0', maxWidth: '980px' }}>
            We help researchers finish strong, <span style={{ color: GOLD }}>especially PhD students.</span>
          </h1>
          <p className="font-inter" style={{ fontSize: 'clamp(17px, 2vw, 21px)', lineHeight: 1.7, color: '#B8B8B8', fontWeight: 300, margin: '26px 0 0', maxWidth: '780px' }}>
            Cee Writing is a Nigerian research-support team. We help PhD, master&apos;s and final-year students with research design, data analysis, editing and the many hard steps between a proposal and a successful defence, and we help professionals and scholarship applicants present their work well.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', marginTop: '36px' }}>
            <WhatsAppButton placement="about_hero" topic="research support" variant="gold" />
            <Link href="/services/phd-thesis-writing-doctoral" className="font-space" style={{ display: 'inline-flex', alignItems: 'center', padding: '16px 26px', fontSize: '13px', fontWeight: 700, letterSpacing: '0.06em', color: '#EAEAEA', border: '1px solid rgba(197,160,89,0.35)', textDecoration: 'none' }}>
              PhD support
            </Link>
          </div>
          <p className="font-inter" style={{ fontSize: '13px', color: '#8A8A8A', marginTop: '16px' }}>{WHATSAPP_CTA_NOTE}</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 150px), 1fr))', gap: '24px', marginTop: 'clamp(48px, 7vw, 80px)', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '36px' }}>
            {STATS.map((s) => (
              <div key={s.label}>
                <p className="font-space" style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 700, color: GOLD, margin: 0, lineHeight: 1 }}>{s.num}</p>
                <p className="font-space" style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#8A8A8A', margin: '10px 0 0' }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who we are */}
      <section style={{ padding: `${SECTION_Y} ${PAD_X}` }}>
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr]" style={{ maxWidth: '1100px', margin: '0 auto', gap: 'clamp(32px, 6vw, 80px)' }}>
          <div className="min-w-0">
            <p className="font-space" style={eyebrow}>Who we are</p>
            <h2 className="font-space" style={h2}>A team built around research, not just writing.</h2>
          </div>
          <div className="min-w-0 font-inter">
            <p style={body}>
              We started in 2023 because we kept meeting students who had paid for help and received poorly written work, fake plagiarism reports or analysis they could not explain to their supervisors. We wanted a service students could trust with work that matters to their future.
            </p>
            <p style={body}>
              Since then we have supported more than 500 clients in Nigeria and in the UK, Canada, the USA and other countries. Our work has shifted steadily towards postgraduate research, and today our biggest focus is PhD researchers: the people with the longest, most technical projects and the least support between supervisor meetings.
            </p>
            <p style={body}>
              We work as a team of researchers, data analysts and editors. Each project is matched to the right person, whether that is structural equation modelling, panel econometrics, qualitative analysis or a careful academic edit, and every piece of work is checked before it is delivered.
            </p>
          </div>
        </div>
      </section>

      {/* People */}
      <section style={{ padding: `0 ${PAD_X} ${SECTION_Y}` }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <p className="font-space" style={eyebrow}>The people</p>
          <h2 className="font-space" style={h2}>Names you can ask for</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '16px', marginTop: '36px' }}>
            {TEAM.map((m) => (
              <article key={m.id} id={m.id} style={{ border: '1px solid rgba(197,160,89,0.25)', backgroundColor: '#111', padding: 'clamp(22px, 3vw, 32px)', scrollMarginTop: '110px' }}>
                {m.photo && <Image src={m.photo} alt={m.name} width={96} height={96} style={{ width: '96px', height: '96px', objectFit: 'cover', borderRadius: '50%', marginBottom: '20px' }} />}
                <h3 className="font-space" style={{ fontSize: '21px', fontWeight: 700, margin: 0 }}>{m.name}</h3>
                <p className="font-space" style={{ fontSize: '13px', fontWeight: 700, color: GOLD, margin: '8px 0 0' }}>{m.role}</p>
                <p className="font-inter" style={{ fontSize: '16px', lineHeight: 1.75, color: '#A8A8A8', margin: '14px 0 0' }}>{m.bio}</p>
              </article>
            ))}
          </div>
          <p className="font-inter" style={{ fontSize: '16px', lineHeight: 1.75, color: '#A8A8A8', margin: '24px 0 0' }}>
            Want to check us first? <a href={GOOGLE_PROFILE_URL} target="_blank" rel="noopener noreferrer" style={{ color: GOLD, textDecoration: 'underline' }}>Read our Google reviews</a>, or <Link href="/writing-services-ibadan" style={{ color: GOLD, textDecoration: 'underline' }}>meet us in Ibadan</Link> by appointment.
          </p>
        </div>
      </section>

      {/* PhD focus */}
      <section style={{ padding: `${SECTION_Y} ${PAD_X}`, backgroundColor: '#0E0E0E', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <p className="font-space" style={eyebrow}>Our main focus</p>
          <h2 className="font-space" style={h2}>How we support PhD researchers</h2>
          <p className="font-inter" style={{ ...body, maxWidth: '780px', marginTop: '20px' }}>
            A doctorate takes years, and the hardest moments are often technical: a methodology the committee questions, a model that will not fit, a chapter returned with dozens of comments, or a viva date approaching. We support each of those stages, and you choose the help you need.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 250px), 1fr))', gap: '1px', backgroundColor: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.06)', marginTop: '40px' }}>
            {PHD_SUPPORT.map((p, i) => (
              <div key={p.title} style={{ backgroundColor: '#0E0E0E', padding: 'clamp(22px, 3vw, 30px)' }}>
                <p className="font-space" style={{ fontSize: '12px', fontWeight: 700, color: 'rgba(197,160,89,0.9)', margin: 0 }}>{String(i + 1).padStart(2, '0')}</p>
                <h3 className="font-space" style={{ fontSize: '18px', fontWeight: 700, margin: '12px 0 0', color: '#EAEAEA' }}>{p.title}</h3>
                <p className="font-inter" style={{ fontSize: '15px', lineHeight: 1.75, color: '#9A9A9A', margin: '10px 0 0' }}>{p.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', marginTop: '36px' }}>
            <WhatsAppButton placement="about_phd" topic="PhD support" label="Talk to us about your PhD" />
            <Link href="/services/phd-thesis-writing-doctoral" className="font-space" style={{ display: 'inline-flex', alignItems: 'center', padding: '16px 26px', fontSize: '13px', fontWeight: 700, letterSpacing: '0.06em', color: GOLD, textDecoration: 'none' }}>
              See PhD support and prices →
            </Link>
          </div>
        </div>
      </section>

      {/* Who we help */}
      <section style={{ padding: `${SECTION_Y} ${PAD_X}` }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <p className="font-space" style={eyebrow}>Who we help</p>
          <h2 className="font-space" style={h2}>From first project to doctorate</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 240px), 1fr))', gap: '16px', marginTop: '40px' }}>
            {WHO.map((w, i) => (
              <Link key={w.title} href={w.href} style={{ display: 'block', textDecoration: 'none', border: i === 0 ? '1px solid rgba(197,160,89,0.45)' : '1px solid rgba(255,255,255,0.08)', backgroundColor: i === 0 ? 'rgba(197,160,89,0.07)' : '#111', padding: 'clamp(22px, 3vw, 30px)' }}>
                <h3 className="font-space" style={{ fontSize: '19px', fontWeight: 700, color: i === 0 ? GOLD : '#EAEAEA', margin: 0 }}>{w.title}</h3>
                <p className="font-inter" style={{ fontSize: '15px', lineHeight: 1.75, color: '#9A9A9A', margin: '12px 0 0' }}>{w.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Principles */}
      <section style={{ padding: `${SECTION_Y} ${PAD_X}`, backgroundColor: '#0E0E0E', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <p className="font-space" style={eyebrow}>How we work</p>
          <h2 className="font-space" style={h2}>The standards we hold ourselves to</h2>
          <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: 'clamp(28px, 4vw, 44px) clamp(32px, 5vw, 64px)', marginTop: '44px' }}>
            {PRINCIPLES.map((p) => (
              <div key={p.title} className="min-w-0" style={{ borderTop: '1px solid rgba(197,160,89,0.25)', paddingTop: '22px' }}>
                <h3 className="font-space" style={{ fontSize: '20px', fontWeight: 700, margin: 0 }}>{p.title}</h3>
                <p className="font-inter" style={{ fontSize: '16px', lineHeight: 1.8, color: '#A0A0A0', margin: '12px 0 0' }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey */}
      <section style={{ padding: `${SECTION_Y} ${PAD_X}` }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <p className="font-space" style={eyebrow}>Our journey</p>
          <h2 className="font-space" style={h2}>How we got here</h2>
          <ol style={{ listStyle: 'none', padding: 0, margin: '44px 0 0', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '28px' }}>
            {JOURNEY.map((j) => (
              <li key={j.year} style={{ borderLeft: '2px solid rgba(197,160,89,0.4)', paddingLeft: '20px' }}>
                <p className="font-space" style={{ fontSize: '28px', fontWeight: 700, color: GOLD, margin: 0 }}>{j.year}</p>
                <h3 className="font-space" style={{ fontSize: '17px', fontWeight: 700, margin: '8px 0 0' }}>{j.title}</h3>
                <p className="font-inter" style={{ fontSize: '15px', lineHeight: 1.75, color: '#9A9A9A', margin: '10px 0 0' }}>{j.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <TestimonialHighlights services={['Thesis or Dissertation', 'Data Analysis', 'Research Proposal']} serviceName="research support" />

      {/* Free resources */}
      <section style={{ padding: `${SECTION_Y} ${PAD_X}` }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <p className="font-space" style={eyebrow}>Beyond paid work</p>
          <h2 className="font-space" style={h2}>What we share for free</h2>
          <p className="font-inter" style={{ ...body, maxWidth: '760px', marginTop: '20px' }}>
            Many students cannot afford support, and everyone benefits from understanding research methods better. So we publish free guides and tools and run a free research community.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 230px), 1fr))', gap: '16px', marginTop: '32px' }}>
            {FREE.map((f) => (
              <Link key={f.title} href={f.href} style={{ display: 'block', textDecoration: 'none', border: '1px solid rgba(255,255,255,0.08)', backgroundColor: '#111', padding: '24px' }}>
                <h3 className="font-space" style={{ fontSize: '18px', fontWeight: 700, color: '#EAEAEA', margin: 0 }}>{f.title} <span style={{ color: GOLD }}>→</span></h3>
                <p className="font-inter" style={{ fontSize: '15px', lineHeight: 1.7, color: '#9A9A9A', margin: '10px 0 0' }}>{f.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: `0 ${PAD_X} ${SECTION_Y}` }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', border: '1px solid rgba(197,160,89,0.3)', background: 'linear-gradient(135deg, rgba(197,160,89,0.12), rgba(197,160,89,0.02))', padding: 'clamp(30px, 5vw, 60px)' }}>
          <h2 className="font-space" style={{ fontSize: 'clamp(26px, 3.5vw, 38px)', fontWeight: 700, margin: 0 }}>Tell us where your research is stuck.</h2>
          <p className="font-inter" style={{ fontSize: '17px', lineHeight: 1.75, color: '#B0B0B0', margin: '14px 0 0', maxWidth: '720px' }}>
            Send us a message with your level, your topic and your deadline. We will tell you honestly what you need, how long it will take and what it costs, before any work starts.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center', marginTop: '28px' }}>
            <WhatsAppButton placement="about_cta" topic="my research" />
            <a href={`mailto:${SITE_EMAIL}`} className="font-inter" style={{ color: GOLD, textDecoration: 'none', fontSize: '15px' }}>or email {SITE_EMAIL}</a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
