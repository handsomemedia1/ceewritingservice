import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DEFAULT_OG_IMAGE } from '@/config/site';
import BuyerLandingPage from '@/features/buyer/BuyerLandingPage';
import { findBuyerPage } from '@/features/buyer/content';

export const revalidate = 3600;

const page = findBuyerPage('scholarship-and-admission', 'section');

export const metadata: Metadata = page
  ? {
      title: { absolute: page.metaTitle },
      description: page.metaDescription,
      alternates: { canonical: `https://ceewriting.com${page.path}` },
      openGraph: { images: [DEFAULT_OG_IMAGE], title: page.metaTitle, description: page.metaDescription, url: `https://ceewriting.com${page.path}`, type: 'website', siteName: 'Cee Writing Service' },
      twitter: { card: 'summary_large_image', title: page.metaTitle, description: page.metaDescription },
    }
  : {};

export default function ScholarshipAndAdmissionPage() {
  if (!page) notFound();
  return <BuyerLandingPage page={page} />;
}
