import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGE } from '@/config/site';
import { TEAM, personJsonLd } from '@/config/team';
import AboutContent from '@/features/about/AboutContent';
import Breadcrumbs from '@/components/Breadcrumbs';
import { serializeJsonLd } from '@/lib/jsonLd';

export const revalidate = 3600;

const TITLE = 'About Us: PhD and Research Support Team | Cee Writing';
const DESCRIPTION = "Cee Writing is a Nigerian research-support team founded in 2023. We help PhD, master's and final-year students with design, analysis, editing and defence.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: 'https://ceewriting.com/about' },
  openGraph: { images: [DEFAULT_OG_IMAGE], title: TITLE, description: DESCRIPTION, url: 'https://ceewriting.com/about', type: 'website', siteName: 'Cee Writing Service' },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'AboutPage',
      '@id': 'https://ceewriting.com/about#page',
      url: 'https://ceewriting.com/about',
      name: TITLE,
      description: DESCRIPTION,
      about: { '@id': 'https://ceewriting.com/#organization' },
      mainEntity: { '@id': 'https://ceewriting.com/#organization' },
    },
    ...TEAM.map(personJsonLd),
  ],
};

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About', href: '/about' }]} />
      <AboutContent />
    </>
  );
}
