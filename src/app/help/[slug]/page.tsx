import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BuyerLandingPage from '@/features/buyer/BuyerLandingPage';
import { PROBLEM_PAGES, findBuyerPage } from '@/features/buyer/content';

export const revalidate = 3600;
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PROBLEM_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = findBuyerPage(slug, 'problem');
  if (!page) return { robots: { index: false } };
  const url = `https://ceewriting.com${page.path}`;
  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: page.metaTitle, description: page.metaDescription, url, type: 'website', siteName: 'Cee Writing Service' },
    twitter: { card: 'summary', title: page.metaTitle, description: page.metaDescription },
  };
}

export default async function HelpPage({ params }: Props) {
  const { slug } = await params;
  const page = findBuyerPage(slug, 'problem');
  if (!page) notFound();
  return <BuyerLandingPage page={page} />;
}
