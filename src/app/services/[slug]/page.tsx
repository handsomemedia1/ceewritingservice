import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { createClient } from '@/utils/supabase/public';
import { serializeJsonLd } from '@/lib/jsonLd';
import { getServicePrice, priceAnswer, priceOffer } from '@/lib/servicePricing';

export const revalidate = 1800;

export async function generateStaticParams() {
  return [];
}
import { ServiceDetail } from '@/features/services/types';

import ServiceDetailHero from '@/features/services/components/ServiceDetailHero';
import ServiceTargetAudience from '@/features/services/components/ServiceTargetAudience';
import ServiceDeliverables from '@/features/services/components/ServiceDeliverables';
import ServiceProcess from '@/features/services/components/ServiceProcess';
import ServiceTrust from '@/features/services/components/ServiceTrust';
import ServicePricing from '@/features/services/components/ServicePricing';
import ServiceFAQs from '@/features/services/components/ServiceFAQs';
import TestimonialHighlights from '@/features/testimonials/TestimonialHighlights';
import { SERVICE_PAGE_TESTIMONIALS } from '@/features/testimonials/config';
import SampleAnalysis from '@/features/services/components/SampleAnalysis';
import ServiceHelpLinks from '@/features/buyer/ServiceHelpLinks';
import { SECTION_PAGES } from '@/features/buyer/content';
import { SERVICE_SEO, fillPrice } from '@/features/services/seo';
import { SERVICE_CONTENT } from '@/features/services/content';
import { codeService, correctService, type ServiceRow } from '@/features/services/catalog';
import { ClientQuoteCard, ServiceOverview, ServiceStart } from '@/features/services/components/ServiceSpecifics';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();
  const { data } = await supabase
    .from('services')
    .select('*')
    .eq('slug', slug)
    .maybeSingle();
  const service: ServiceRow | null = data ? correctService(data as ServiceRow) : codeService(slug);

  if (!service) return { title: 'Service Not Found | Cee Writing', robots: { index: false } };

  const seo = SERVICE_SEO[slug];
  const livePrice = getServicePrice(service);
  const title = (seo && fillPrice(seo.title, livePrice)) || service.meta_title || `${service.name} | Cee Writing`;
  const name = String(service.name).trim();
  const base = String((seo && fillPrice(seo.description, livePrice)) || service.meta_description || service.desc_text || '').trim();
  const sentence = base && !/[.!?]$/.test(base) ? `${base}.` : base;
  // Search results show about 155 characters; a one-line tagline wastes most of that space.
  const withName = `${sentence ? sentence + ' ' : ''}${name} by Cee Writing: what is included, our process and prices.`;
  const description = sentence.length >= 110
    ? sentence
    : withName.length <= 158 ? withName : `${sentence} What is included, our process and prices.`;

  return {
    title,
    description: description.length <= 158 ? description : `${description.slice(0, 155).replace(/\s+\S*$/, '')}...`,
    alternates: { canonical: `https://ceewriting.com/services/${slug}` },
    openGraph: {
      title,
      description,
      type: 'website',
      url: `https://ceewriting.com/services/${slug}`,
      siteName: 'Cee Writing Service',
      images: [{ url: '/logo.png', width: 512, height: 512, alt: 'Cee Writing Service' }],
    },
    twitter: {
      card: 'summary',
      title,
      description,
    },
  };
}

const ACADEMIC_DELIVERABLES = ['Comprehensive final document', 'Plagiarism report (Turnitin)', 'Quality assurance review', 'Confidentiality guarantee'];
const GENERAL_DELIVERABLES = ['Your document in an editable file', 'A PDF copy where you need one', 'A check for grammar, clarity and layout', 'Revisions within 7 days of delivery'];
const GENERAL_TRUST = [
  { icon: 'lock', title: 'Private', desc: 'We use your details and documents only for your work.' },
  { icon: 'eye', title: 'Written with a person', desc: 'We ask you questions, and a person writes and checks the document.' },
  { icon: 'check', title: 'Only what is true', desc: 'We do not add facts, titles or results you cannot support.' },
];

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const supabase = await createClient();

  // We select *, even if the DB hasn't been migrated yet, Supabase client will return what it can.
  // We handle potential missing JSON fields gracefully.
  const { data: row } = await supabase
    .from('services')
    .select('*, categories(title)')
    .eq('slug', slug)
    .maybeSingle();
  const rawService: ServiceRow | null = row ? correctService(row as ServiceRow) : codeService(slug);

  if (!rawService) notFound();


  // Normalize data with fallbacks for legacy rows that don't have the new JSON structures yet
  const price = getServicePrice(rawService);
  const serviceName = String(rawService.name).trim();
  const pricingFaq = price ? [{ question: `How much does ${serviceName} cost?`, answer: priceAnswer(serviceName, price) }] : [];

  // Text written for this service. Without it, fall back to short text that fits the type of service.
  const content = SERVICE_CONTENT[slug];
  const categoryTitle: string = rawService.categories?.title || 'Professional Service';
  const isAcademic = /academic|AI services/i.test(categoryTitle);

  const service: ServiceDetail = {
    ...rawService,
    category: categoryTitle,
    price_label: price?.label,
    target_audience: content?.audience || rawService.target_audience || (isAcademic ? ['Undergraduate Students', 'Master\'s Candidates', 'PhD Researchers', 'Professionals'] : []),
    trust_indicators: content?.trust || rawService.trust_indicators || (isAcademic ? undefined : GENERAL_TRUST),
    deliverables: content?.deliverables || rawService.deliverables || (isAcademic ? ACADEMIC_DELIVERABLES : GENERAL_DELIVERABLES),
    process_steps: content?.process || rawService.process_steps || [
      { step: 1, title: 'Discovery & Consultation', desc: 'We discuss your requirements, timeline, and exact specifications.' },
      { step: 2, title: 'Expert Execution', desc: 'Our specialized team works on your project with rigorous attention to detail.' },
      { step: 3, title: 'Quality Assurance', desc: 'Multi-stage review including human checking and plagiarism scanning.' },
      { step: 4, title: 'Delivery & Review', desc: 'Final files delivered securely with an opportunity for feedback and revisions.' }
    ],
    faqs: content ? [...(content.faqs.some((f) => /cost/i.test(f.question)) ? [] : pricingFaq), ...content.faqs] : [...pricingFaq, ...(rawService.faqs || ([
      { question: 'Is my document safe and confidential?', answer: 'Yes. We adhere to strict non-disclosure policies. Your data and documents are never shared with third parties.' },
      { question: isAcademic ? 'Do you use AI to write my paper?' : 'Is the writing done by AI?', answer: 'No. Our services are human-led. We may use AI tools for proofreading or formatting assistance, but the core writing and analysis is done by people.' },
      { question: 'Can I request revisions?', answer: 'Yes, we offer complimentary revisions within 7 days of delivery to ensure the final output meets your initial requirements perfectly.' }
    ]))]
  };

  // Generate JSON-LD — Service entity with stable @id referencing the org
  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `https://ceewriting.com/services/${slug}#service`,
    name: SERVICE_SEO[slug]?.h1 || service.name,
    description: service.desc_text,
    url: `https://ceewriting.com/services/${slug}`,
    provider: {
      '@id': 'https://ceewriting.com/#organization',
    },
    serviceType: service.name,
    areaServed: ['Nigeria', 'United Kingdom', 'United States', 'Canada'],
    ...(price ? { offers: priceOffer(price, `https://ceewriting.com/services/${slug}`) } : {}),
  };

  const inAcademicSection = SECTION_PAGES.some((p) => p.slug === 'academic-writing' && p.services.some((s) => s.slug === slug));

  // Server-rendered BreadcrumbList — crawlable immediately, not dependent on JS hydration
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://ceewriting.com' },
      { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://ceewriting.com/services' },
      ...(inAcademicSection ? [{ '@type': 'ListItem', position: 3, name: 'Academic writing', item: 'https://ceewriting.com/services/academic-writing' }] : []),
      { '@type': 'ListItem', position: inAcademicSection ? 4 : 3, name: service.name, item: `https://ceewriting.com/services/${slug}` },
    ],
  };

  const faqJsonLd = service.faqs && service.faqs.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: service.faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  } : null;

  return (
    <main className="min-h-screen bg-bg-main selection:bg-bg-main/10/30">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }} />
      {faqJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }} />
      )}

      <Navbar />

      <ServiceDetailHero service={service} />
      {content && <ServiceOverview content={content} />}
      {slug === 'data-analysis' && <SampleAnalysis />}
      <ServiceTargetAudience audiences={service.target_audience || []} />
      <ServiceDeliverables deliverables={service.deliverables || []} />
      <ServiceHelpLinks slug={slug} />
      <ServiceProcess steps={service.process_steps || []} />
      <ServiceTrust trustIndicators={service.trust_indicators || []} />
      {content && <ServiceStart content={content} serviceName={service.name} />}
      {content?.quote && <ClientQuoteCard quote={content.quote} />}
      {/* Outside academic services, only show stories about this service: a data analysis review does not help someone buying a CV. */}
      <TestimonialHighlights
        services={SERVICE_PAGE_TESTIMONIALS[slug] ?? []}
        serviceName={SERVICE_PAGE_TESTIMONIALS[slug]?.length === 1 ? service.name : undefined}
        // An undergraduate's review does not help a PhD candidate decide.
        levels={slug === 'phd-thesis-writing-doctoral' ? ['masters', 'phd'] : undefined}
        onlyMatching={!isAcademic || Boolean(content?.quote) || slug === 'phd-thesis-writing-doctoral'}
      />
      {service.pricing_tiers && <ServicePricing tiers={service.pricing_tiers} serviceName={service.name} />}
      <ServiceFAQs faqs={service.faqs || []} />

      <Footer />
    </main>
  );
}
