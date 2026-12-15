import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGE } from '@/config/site';
import { notFound } from 'next/navigation';
import BuyerLandingPage from '@/features/buyer/BuyerLandingPage';
import { SOFTWARE_PAGES, findBuyerPage } from '@/features/buyer/content';

// Software pages exist only under Data Analysis: /services/data-analysis/spss etc.
export const revalidate = 3600;
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string; tool: string }> };

export function generateStaticParams() {
  return SOFTWARE_PAGES.map((p) => ({ slug: 'data-analysis', tool: p.slug }));
}

function pageFor(slug: string, tool: string) {
  return slug === 'data-analysis' ? findBuyerPage(tool, 'software') : undefined;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, tool } = await params;
  const page = pageFor(slug, tool);
  if (!page) return { robots: { index: false } };
  const url = `https://ceewriting.com${page.path}`;
  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    alternates: { canonical: url },
    openGraph: { images: [DEFAULT_OG_IMAGE], title: page.metaTitle, description: page.metaDescription, url, type: 'website', siteName: 'Cee Writing Service' },
    twitter: { card: 'summary_large_image', title: page.metaTitle, description: page.metaDescription },
  };
}

export default async function SoftwarePage({ params }: Props) {
  const { slug, tool } = await params;
  const page = pageFor(slug, tool);
  if (!page) notFound();
  return <BuyerLandingPage page={page} />;
}
