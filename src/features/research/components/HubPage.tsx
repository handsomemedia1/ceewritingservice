import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FAQClient, { type FaqCategory } from '@/components/FAQ';
import { serializeJsonLd } from '@/lib/jsonLd';

export type HubLink = { href: string; title: string; note: string };

type Props = {
  path: string;
  crumb: string;
  heading: string;
  intro: React.ReactNode;
  faqs: FaqCategory[];
  links: HubLink[];
  children: React.ReactNode;
};

/** Shared layout for the research guide pages: heading, guide text, further reading, questions. */
export default function HubPage({ path, crumb, heading, intro, faqs, links, children }: Props) {
  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://ceewriting.com' },
      { '@type': 'ListItem', position: 2, name: 'Research', item: 'https://ceewriting.com/research' },
      { '@type': 'ListItem', position: 3, name: crumb, item: `https://ceewriting.com${path}` },
    ],
  };

  return (
    <main className="min-h-screen bg-bg-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbs) }} />
      <Navbar />

      <div className="mx-auto max-w-3xl px-6 pb-20 pt-36">
        <nav aria-label="Breadcrumb" className="mb-6 font-space text-xs font-bold text-[#9A9A9A]">
          <Link href="/research" className="hover:text-gold">Research</Link> <span aria-hidden="true">/</span> {crumb}
        </nav>
        <h1 className="font-space text-4xl font-bold leading-[1.1] tracking-tight text-text-primary sm:text-5xl">{heading}</h1>
        <div className="mt-6 text-lg leading-relaxed text-text-muted">{intro}</div>
        <div className="hub-guide mt-12">{children}</div>

        <section aria-labelledby="hub-next" className="mt-14">
          <h2 id="hub-next" className="font-space text-2xl font-bold text-text-primary">Read next</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="block h-full border border-border bg-bg-card p-5 hover:border-gold">
                  <span className="block font-space font-bold text-gold">{link.title}</span>
                  <span className="mt-1.5 block text-sm leading-relaxed text-text-muted">{link.note}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <FAQClient faqs={faqs} injectSchema={true} />
      <Footer />
    </main>
  );
}
