import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGE } from '@/config/site';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Icon from '@/components/icons/Icon';
import JoinGroupButton from '@/features/community/components/JoinGroupButton';
import WhatsAppButton from '@/components/WhatsAppButton';
import { ADVERT_ENQUIRY_MESSAGE, ADVERT_FAQ, COMMUNITY_NAME, COMMUNITY_RULES, COMMUNITY_URL, PUBLISHING_PAGE_URL } from '@/config/community';
import { serializeJsonLd } from '@/lib/jsonLd';

const DESCRIPTION =
  'Find co-authors and research collaborators in Nigeria. Post the skill you need, offer your expertise, and learn to choose a journal and avoid predatory ones.';

export const metadata: Metadata = {
  title: 'Find Research Collaborators and Co-Authors | Cee Researchers Hub',
  description: DESCRIPTION,
  alternates: { canonical: PUBLISHING_PAGE_URL },
  openGraph: { images: [DEFAULT_OG_IMAGE],
    title: 'Find research collaborators and co-authors',
    description: 'A free WhatsApp group for researchers who want to publish and need collaborators with specific skills.',
    url: PUBLISHING_PAGE_URL,
    type: 'website',
  },
};

const REQUEST_TEMPLATE = [
  ['Field and topic', 'For example: public health, maternal nutrition in northern Nigeria.'],
  ['Stage', 'Idea, data collected, analysis done, or a draft ready for revision.'],
  ['Skill you need', 'Be specific: regression in R, thematic analysis in NVivo, a systematic literature search, or editing for a Q1 journal.'],
  ['What you offer in return', 'Co-authorship, a named contribution, or your own skills on their project.'],
  ['Target journal and timeline', 'The journal or type of journal you are aiming for, and when you hope to submit.'],
];

const AUTHORSHIP = [
  'Made a substantial contribution to the design of the work, or to collecting, analysing or interpreting the data.',
  'Drafted the paper or revised it critically for important content.',
  'Approved the final version to be published.',
  'Agreed to be accountable for all parts of the work.',
];

const JOURNAL_CHECKS = [
  { title: 'Check where it is indexed', text: 'Look the journal up yourself in Scopus, Web of Science or, for open-access journals, the Directory of Open Access Journals (DOAJ). Do not rely on the indexing logos on its own website.' },
  { title: 'Read its recent papers', text: 'Are they in your field and of the quality you would cite? Do the authors come from real institutions?' },
  { title: 'Be wary of guarantees', text: 'Promises of acceptance, peer review in a few days, or emails inviting you to submit are warning signs.' },
  { title: 'Know the fees before you submit', text: 'Legitimate open-access journals publish their article processing charge openly. A fee that appears only after acceptance is a red flag.' },
];

const ADVERT_TERMS = [
  { title: 'Adverts are paid', text: 'There is no free promotion in any of our groups. Message us for the current price and the available dates.' },
  { title: 'We check you first', text: 'Send your website, fees, indexing and editorial contacts. We turn down guaranteed acceptance, paid authorship and anything we cannot verify.' },
  { title: 'We post it, with a label', text: 'Approved adverts are posted by our admins and marked as adverts. An advert is not a recommendation, so members should still do their own checks.' },
  { title: 'Spam is removed', text: 'Posting an advert without approval, or sending members private sales messages, means immediate removal from all our groups.' },
];

const FAQS = [
  { question: 'How do I find a co-author for my research paper?', answer: 'Be specific about the skill you need and what the collaborator gets in return, then ask in places where researchers in your field gather. In the Cee Researchers Hub Publishing & Co-Authors group, members post short collaboration requests with their field, stage, the skill needed and their target journal.' },
  { question: 'Is the Publishing & Co-Authors group free?', answer: 'Yes. Joining and posting collaboration requests is free.' },
  { question: 'Does joining guarantee a co-author or a publication?', answer: 'No. The group connects you with researchers looking for collaborators, but whether a partnership forms, and whether a paper is accepted, depends on the work and the journal.' },
  { question: 'Who counts as an author on a research paper?', answer: 'Widely used criteria from the International Committee of Medical Journal Editors (ICMJE) say an author should contribute substantially to the work, help draft or revise it, approve the final version and accept accountability for it. Agree authorship and author order in writing before you start.' },
  { question: 'How do I know if a journal is predatory?', answer: 'Check its indexing yourself in Scopus, Web of Science or DOAJ, read its recent papers, and be wary of guaranteed acceptance, very fast review or fees that appear only after acceptance. The Think. Check. Submit. checklist is a good starting point.' },
  ADVERT_FAQ,
];

export default function PublishingCollaborationPage() {
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${PUBLISHING_PAGE_URL}#page`,
      url: PUBLISHING_PAGE_URL,
      name: 'Find research collaborators and co-authors',
      description: DESCRIPTION,
      isPartOf: { '@type': 'WebPage', url: COMMUNITY_URL, name: COMMUNITY_NAME },
      publisher: { '@id': 'https://ceewriting.com/#organization' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQS.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://ceewriting.com' },
        { '@type': 'ListItem', position: 2, name: COMMUNITY_NAME, item: COMMUNITY_URL },
        { '@type': 'ListItem', position: 3, name: 'Publishing & Co-Authors', item: PUBLISHING_PAGE_URL },
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-bg-main flex flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <Navbar />

      <section className="mx-auto w-full max-w-4xl px-5 pt-36 pb-14 sm:px-8 lg:pt-44">
        <nav aria-label="Breadcrumb" className="text-sm text-text-muted">
          <Link href="/researchers-hub" className="text-gold underline">{COMMUNITY_NAME}</Link> / Publishing &amp; Co-Authors
        </nav>
        <h1 className="mt-5 font-space text-4xl font-bold leading-[1.1] tracking-tight text-text-primary sm:text-5xl">
          Find co-authors and research collaborators <span className="text-gold">for your next paper</span>
        </h1>
        <p className="mt-6 text-lg font-light leading-relaxed text-text-muted">
          Need a statistician for your analysis, a qualitative researcher for your interviews, or a co-author who has published
          in your target journal? The Publishing &amp; Co-Authors group is where researchers post what they need, offer what
          they can do, and talk through getting published.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <JoinGroupButton group="publishing" label="Join the group on WhatsApp" placement="publishing_hero" />
          <span className="text-sm text-text-muted">Free. Leave at any time.</span>
        </div>
      </section>

      <section className="mx-auto w-full max-w-4xl px-5 pb-14 sm:px-8" aria-labelledby="request-heading">
        <h2 id="request-heading" className="font-space text-2xl font-bold text-text-primary sm:text-3xl">How to post a collaboration request</h2>
        <p className="mt-3 leading-relaxed text-text-muted">
          Clear requests get serious replies. Copy this outline into the group and fill it in:
        </p>
        <dl className="mt-6 divide-y divide-white/[0.06] rounded-2xl border border-gold/20 bg-bg-card">
          {REQUEST_TEMPLATE.map(([term, detail]) => (
            <div key={term} className="grid gap-1 p-5 sm:grid-cols-[220px_1fr] sm:gap-6">
              <dt className="font-space font-bold text-text-primary">{term}</dt>
              <dd className="leading-relaxed text-text-muted">{detail}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm leading-relaxed text-text-muted">
          Offering a skill instead? Post your field, what you can do, the software you use and how much time you have.
        </p>
      </section>

      <section className="mx-auto w-full max-w-4xl px-5 pb-14 sm:px-8" aria-labelledby="authorship-heading">
        <h2 id="authorship-heading" className="font-space text-2xl font-bold text-text-primary sm:text-3xl">Agree authorship before you start</h2>
        <p className="mt-3 leading-relaxed text-text-muted">
          Most disputes between collaborators are about credit. Widely used criteria from the International Committee of
          Medical Journal Editors (ICMJE) say each author should have:
        </p>
        <ol className="mt-5 space-y-3">
          {AUTHORSHIP.map((item, index) => (
            <li key={item} className="flex gap-4 rounded-xl border border-white/[0.06] bg-bg-card p-5">
              <span className="font-space text-lg font-bold text-gold">{index + 1}</span>
              <span className="leading-relaxed text-text-muted">{item}</span>
            </li>
          ))}
        </ol>
        <p className="mt-5 leading-relaxed text-text-muted">
          Write down who does what, the author order and the target journal before any work begins. Many journals ask for a
          contribution statement using the CRediT roles, such as conceptualisation, formal analysis and writing, so it helps to
          agree these early. Help that does not meet the criteria, such as proofreading, belongs in the acknowledgements.
        </p>
      </section>

      <section className="mx-auto w-full max-w-4xl px-5 pb-14 sm:px-8" aria-labelledby="journal-heading">
        <h2 id="journal-heading" className="font-space text-2xl font-bold text-text-primary sm:text-3xl">Choosing a journal and avoiding predatory ones</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {JOURNAL_CHECKS.map((check) => (
            <div key={check.title} className="rounded-2xl border border-white/[0.06] bg-bg-card p-6">
              <h3 className="font-space text-lg font-bold text-text-primary">{check.title}</h3>
              <p className="mt-2 leading-relaxed text-text-muted">{check.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 leading-relaxed text-text-muted">
          Useful references:{' '}
          <a href="https://thinkchecksubmit.org/" target="_blank" rel="noopener noreferrer" className="text-gold underline">Think. Check. Submit.</a>{' '}
          and the{' '}
          <a href="https://doaj.org/" target="_blank" rel="noopener noreferrer" className="text-gold underline">Directory of Open Access Journals</a>.
          For writing the paper itself, see{' '}
          <Link href="/blog/literature-review-published" className="text-gold underline">how to write a literature review that gets published</Link>{' '}
          and{' '}
          <Link href="/blog/how-to-choose-the-right-statistical-test" className="text-gold underline">how to choose the right statistical test</Link>.
        </p>
      </section>

      <section className="mx-auto w-full max-w-4xl px-5 pb-14 sm:px-8" aria-labelledby="rules-heading">
        <h2 id="rules-heading" className="font-space text-2xl font-bold text-text-primary sm:text-3xl">Group rules</h2>
        <ul className="mt-5 space-y-3">
          {[...COMMUNITY_RULES, 'Never offer or request paid authorship.'].map((rule) => (
            <li key={rule} className="flex gap-3 leading-relaxed text-text-muted">
              <Icon name="checkCircle" size={20} className="mt-0.5 shrink-0 text-gold" />
              <span>{rule}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-gold/20 bg-gold/5 p-5">
          <Icon name="shield" size={22} className="mt-0.5 shrink-0 text-text-primary" />
          <p className="leading-relaxed text-text-muted">
            Members can see each other&apos;s phone numbers in a WhatsApp group. Share data with a collaborator only after you
            have agreed how it will be used, and never share research participants&apos; personal information.
          </p>
        </div>
      </section>

      <section id="advertise" className="mx-auto w-full max-w-4xl scroll-mt-28 px-5 pb-14 sm:px-8" aria-labelledby="advertise-heading">
        <h2 id="advertise-heading" className="font-space text-2xl font-bold text-text-primary sm:text-3xl">For publishers, journals and service providers</h2>
        <p className="mt-3 leading-relaxed text-text-muted">
          These groups exist for researchers, so promotion is limited. We already work with our own publishing partner and are
          not looking for another one at the moment. If you still want to reach our members, you can apply for a paid advert.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {ADVERT_TERMS.map((term) => (
            <div key={term.title} className="rounded-2xl border border-white/[0.06] bg-bg-card p-6">
              <h3 className="font-space text-lg font-bold text-text-primary">{term.title}</h3>
              <p className="mt-2 leading-relaxed text-text-muted">{term.text}</p>
            </div>
          ))}
        </div>
        <WhatsAppButton placement="publishing_advert" message={ADVERT_ENQUIRY_MESSAGE} label="Ask about a paid advert" variant="outline" className="mt-6" />
      </section>

      <section className="mx-auto w-full max-w-4xl px-5 pb-14 sm:px-8" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="font-space text-2xl font-bold text-text-primary sm:text-3xl">Common questions</h2>
        <div className="mt-6 space-y-6">
          {FAQS.map((faq) => (
            <div key={faq.question} className="border-t border-white/[0.08] pt-5">
              <h3 className="font-space text-lg font-bold text-text-primary">{faq.question}</h3>
              <p className="mt-2 leading-relaxed text-text-muted">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mb-20 w-full max-w-4xl px-5 sm:px-8">
        <div className="rounded-2xl border border-gold/25 bg-bg-card p-8 text-center sm:p-12">
          <h2 className="font-space text-2xl font-bold text-text-primary sm:text-3xl">Ready to find a collaborator?</h2>
          <p className="mx-auto mt-3 max-w-xl text-text-muted">
            Join the group, introduce yourself, and post your first request. Still writing your thesis? The{' '}
            <Link href="/researchers-hub#groups" className="text-gold underline">undergraduate and postgraduate groups</Link> are a better fit.
          </p>
          <JoinGroupButton group="publishing" label="Join Publishing & Co-Authors" placement="publishing_footer" className="mt-8" />
        </div>
      </section>

      <Footer />
    </main>
  );
}
