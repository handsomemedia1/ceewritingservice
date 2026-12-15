import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGE } from '@/config/site';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Icon, { IconTile, type IconName } from '@/components/icons/Icon';
import JoinGroupButton from '@/features/community/components/JoinGroupButton';
import { ADVERT_FAQ, COMMUNITY_GROUPS, COMMUNITY_NAME, COMMUNITY_RULES, COMMUNITY_URL, PUBLISHING_PAGE_URL } from '@/config/community';
import { serializeJsonLd } from '@/lib/jsonLd';
import { createClient } from '@/utils/supabase/public';

export const revalidate = 1800;

const DESCRIPTION =
  'Free WhatsApp research community for Nigerian students: groups for undergraduates, Masters and PhD students, and researchers seeking co-authors.';

export const metadata: Metadata = {
  title: 'Cee Researchers Hub: Free Research Support Community on WhatsApp',
  description: DESCRIPTION,
  alternates: { canonical: COMMUNITY_URL },
  openGraph: { images: [DEFAULT_OG_IMAGE],
    title: 'Cee Researchers Hub: a free research support community',
    description: 'Undergraduate, postgraduate and publishing groups for Nigerian students and researchers on WhatsApp.',
    url: COMMUNITY_URL,
    type: 'website',
  },
};

const GROUP_ICONS: Record<string, IconName> = { undergraduate: 'book', postgraduate: 'thesis', publishing: 'network' };

const STEPS = [
  'Pick the group that matches your stage: undergraduate, postgraduate, or publishing and co-authors.',
  'Tap Join. WhatsApp opens and asks you to confirm. It is free, and you can leave at any time.',
  'Introduce yourself with your field and what you are working on, then ask your first question.',
];

const FAQS = [
  { question: 'Is there a WhatsApp group for Nigerian students doing research?', answer: `Yes. ${COMMUNITY_NAME} is a free WhatsApp community with separate groups for undergraduates working on final-year projects, Masters and PhD students, and researchers who want to publish or find co-authors.` },
  { question: 'Which group should I join?', answer: 'Join the Undergraduate group if you are writing a final-year project or dissertation, the Postgraduate group if you are on a Masters or PhD programme, and the Publishing & Co-Authors group if you want to publish a paper or find a collaborator with a particular skill. You can join more than one.' },
  { question: 'Is it free?', answer: 'Yes. Joining and taking part in any of the groups is free.' },
  { question: 'Will someone do my project for me?', answer: 'No. The groups are for questions, feedback and collaboration, not for handing work to others. If you want paid professional support, such as editing or data analysis, you can contact Cee Writing directly.' },
  { question: 'Can I find a co-author or research collaborator here?', answer: 'The Publishing & Co-Authors group is where researchers post collaboration requests and offer their skills. Joining does not guarantee a co-author, a publication or journal acceptance, but it puts you in front of people looking for the same thing.' },
  { question: 'Can other members see my phone number?', answer: 'Yes. In a WhatsApp group, members can see each other\'s phone numbers. Only join if you are comfortable with that, and do not share other personal details in the group.' },
  ADVERT_FAQ,
];

async function getGuides(tags: string[]) {
  const { data } = await createClient()
    .from('blog_posts')
    .select('title, slug')
    .eq('status', 'published')
    .overlaps('tags', tags)
    .order('published_at', { ascending: false })
    .limit(4);
  return data ?? [];
}

export default async function ResearchersHubPage() {
  const [undergradGuides, postgradGuides] = await Promise.all([
    getGuides(['Undergraduate', 'Dissertation', 'Beginner Research']),
    getGuides(["Master's Thesis", 'Thesis Defense', 'Theoretical Framework']),
  ]);

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${COMMUNITY_URL}#page`,
      url: COMMUNITY_URL,
      name: `${COMMUNITY_NAME}: free research support community`,
      description: DESCRIPTION,
      about: { '@id': 'https://ceewriting.com/#organization' },
      publisher: { '@id': 'https://ceewriting.com/#organization' },
      hasPart: [{ '@type': 'WebPage', url: PUBLISHING_PAGE_URL, name: 'Find research collaborators and co-authors' }],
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
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-bg-main flex flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <Navbar />

      <section className="mx-auto w-full max-w-5xl px-5 pt-36 pb-14 sm:px-8 lg:pt-44">
        <p className="font-space text-xs font-bold uppercase tracking-[0.2em] text-gold">Free community on WhatsApp</p>
        <h1 className="mt-4 max-w-3xl font-space text-4xl font-bold leading-[1.08] tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
          {COMMUNITY_NAME}: <span className="text-gold">research support from people at your stage</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg font-light leading-relaxed text-text-muted">
          A free community for Nigerian students and researchers. Ask the questions your project raises, get feedback on your
          work, prepare for your defence, and find collaborators when you are ready to publish. Choose the group that fits you.
        </p>
        <a href="#groups" className="mt-8 inline-flex items-center gap-2 font-space text-sm font-bold uppercase tracking-wider text-gold">
          See the three groups <Icon name="chevronDown" size={18} />
        </a>
      </section>

      <section id="groups" className="mx-auto w-full max-w-5xl scroll-mt-28 px-5 pb-16 sm:px-8" aria-labelledby="groups-heading">
        <h2 id="groups-heading" className="font-space text-2xl font-bold text-text-primary sm:text-3xl">Choose your group</h2>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {COMMUNITY_GROUPS.map((group) => (
            <article key={group.id} id={group.id} className="flex scroll-mt-28 flex-col rounded-2xl border border-gold/20 bg-bg-card p-6">
              <IconTile name={GROUP_ICONS[group.id]} size={48} />
              <h3 className="mt-5 font-space text-xl font-bold text-text-primary">{group.name}</h3>
              <p className="mt-2 text-sm font-medium text-gold">{group.audience}</p>
              <p className="mt-3 leading-relaxed text-text-muted">{group.summary}</p>
              <ul className="mt-5 flex-1 space-y-2">
                {group.canDo.map((item) => (
                  <li key={item} className="flex gap-2 text-sm leading-relaxed text-text-muted">
                    <Icon name="check" size={16} className="mt-1 shrink-0 text-gold" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <JoinGroupButton group={group.id} label={`Join ${group.shortName}`} placement="hub_card" className="mt-6 w-full" />
              {group.id === 'publishing' && (
                <Link href="/researchers-hub/publishing-collaboration" className="mt-3 text-center text-sm text-gold underline">
                  How collaboration requests work
                </Link>
              )}
            </article>
          ))}
        </div>
        <p className="mt-5 text-sm text-text-muted">Free to join. You can belong to more than one group and leave whenever you like.</p>
      </section>

      <section className="mx-auto w-full max-w-5xl px-5 pb-16 sm:px-8" aria-labelledby="how-heading">
        <h2 id="how-heading" className="font-space text-2xl font-bold text-text-primary sm:text-3xl">How to join</h2>
        <ol className="mt-6 space-y-4">
          {STEPS.map((step, index) => (
            <li key={step} className="flex gap-4 rounded-xl border border-white/[0.06] bg-bg-card p-5">
              <span className="font-space text-lg font-bold text-gold">{index + 1}</span>
              <span className="leading-relaxed text-text-muted">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto w-full max-w-5xl px-5 pb-16 sm:px-8" aria-labelledby="rules-heading">
        <h2 id="rules-heading" className="font-space text-2xl font-bold text-text-primary sm:text-3xl">Community rules</h2>
        <p className="mt-2 text-text-muted">They keep the groups useful for everyone. Spam leads to immediate removal, and so do repeated breaches of the other rules.</p>
        <ul className="mt-6 grid gap-3 md:grid-cols-2">
          {COMMUNITY_RULES.map((rule) => (
            <li key={rule} className="flex gap-3 rounded-xl border border-white/[0.06] bg-bg-card p-5 leading-relaxed text-text-muted">
              <Icon name="checkCircle" size={20} className="mt-0.5 shrink-0 text-gold" />
              <span>{rule}</span>
            </li>
          ))}
        </ul>
        <p className="mt-5 leading-relaxed text-text-muted">
          Run a journal, publishing company or research service?{' '}
          <Link href="/researchers-hub/publishing-collaboration#advertise" className="text-gold underline">See how paid adverts work</Link>{' '}
          before you post.
        </p>
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-gold/20 bg-gold/5 p-5">
          <Icon name="shield" size={22} className="mt-0.5 shrink-0 text-text-primary" />
          <p className="leading-relaxed text-text-muted">
            <strong className="text-text-primary">Your privacy:</strong> in WhatsApp groups, members can see each other&apos;s
            phone numbers. Join only if you are comfortable with that, and never post personal data, such as other
            people&apos;s contact details or research participants&apos; information. See our{' '}
            <Link href="/privacy" className="text-gold underline">Privacy Policy</Link>.
          </p>
        </div>
      </section>

      {(undergradGuides.length > 0 || postgradGuides.length > 0) && (
        <section className="mx-auto w-full max-w-5xl px-5 pb-16 sm:px-8" aria-labelledby="guides-heading">
          <h2 id="guides-heading" className="font-space text-2xl font-bold text-text-primary sm:text-3xl">Free guides to start with</h2>
          <p className="mt-2 text-text-muted">Step-by-step reading that pairs well with the discussions in each group.</p>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {[
              { title: 'Undergraduate projects', path: '/research/path/undergrad-dissertation', pathLabel: 'Undergraduate dissertation roadmap', guides: undergradGuides },
              { title: 'Masters and PhD research', path: '/research/path/masters-thesis', pathLabel: "Master's thesis roadmap", guides: postgradGuides },
            ].map((block) => (
              <div key={block.title}>
                <h3 className="font-space text-lg font-bold text-text-primary">{block.title}</h3>
                <ul className="mt-4 space-y-3">
                  <li>
                    <Link href={block.path} className="flex items-center justify-between gap-4 rounded-xl border border-gold/25 bg-bg-card p-4 font-medium text-gold transition hover:border-gold">
                      {block.pathLabel} <Icon name="arrowRight" size={18} />
                    </Link>
                  </li>
                  {block.guides.map((guide) => (
                    <li key={guide.slug}>
                      <Link href={`/blog/${guide.slug}`} className="flex items-center justify-between gap-4 rounded-xl border border-white/[0.06] bg-bg-card p-4 text-text-primary transition hover:border-gold/40">
                        <span className="leading-snug">{guide.title}</span>
                        <Icon name="arrowRight" size={18} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="mx-auto w-full max-w-5xl px-5 pb-16 sm:px-8" aria-labelledby="faq-heading">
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

      <section className="mx-auto mb-20 w-full max-w-5xl px-5 sm:px-8">
        <div className="rounded-2xl border border-gold/25 bg-bg-card p-8 sm:p-12">
          <h2 className="font-space text-2xl font-bold text-text-primary sm:text-3xl">Need hands-on professional support?</h2>
          <p className="mt-3 max-w-2xl text-text-muted">
            The community is peer support. For editing, data analysis or one-to-one guidance on your project, our team can help.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href="/services" className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-gold/35 px-6 py-3 font-space text-sm font-bold uppercase tracking-wider text-gold transition hover:border-gold">
              See our services
            </Link>
            <Link href="/tools" className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-white/10 px-6 py-3 font-space text-sm font-bold uppercase tracking-wider text-text-primary transition hover:border-gold/40">
              Free research tools
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
