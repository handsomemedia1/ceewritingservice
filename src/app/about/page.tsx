import type { Metadata } from 'next';
import AboutContent from '@/features/about/AboutContent';
import Breadcrumbs from '@/components/Breadcrumbs';
import { serializeJsonLd } from '@/lib/jsonLd';

export const revalidate = 3600;

const TITLE = 'About Us: Research Support for PhD and Postgraduate Students | Cee Writing';
const DESCRIPTION =
  'Cee Writing is a Nigerian research-support team helping PhD, master\u2019s and final-year students with methodology, data analysis, editing and defence preparation since 2023.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: 'https://ceewriting.com/about' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: 'https://ceewriting.com/about', type: 'website', siteName: 'Cee Writing Service' },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  '@id': 'https://ceewriting.com/about#page',
  url: 'https://ceewriting.com/about',
  name: TITLE,
  description: DESCRIPTION,
  about: { '@id': 'https://ceewriting.com/#organization' },
  mainEntity: { '@id': 'https://ceewriting.com/#organization' },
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
