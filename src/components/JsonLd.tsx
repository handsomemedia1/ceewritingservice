import { GOOGLE_PROFILE_ENTITY_URL, GOOGLE_PROFILE_URL } from '@/config/site';

/**
 * Global JSON-LD structured data — single authoritative organization entity.
 *
 * This is the canonical definition of Cee Writing Service for the entity graph.
 * All other schemas on individual pages reference this via @id.
 *
 * Intentionally excludes:
 *   - aggregateRating: not substantiated by visible on-page reviews
 *   - FAQPage: scoped only to /faq page (which has its own rich FAQ schema)
 */
export default function JsonLd() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': 'https://ceewriting.com/#organization',
    'name': 'Cee Writing Service',
    'alternateName': ['Cee Writing', 'Cee Writing Hub'],
    'url': 'https://ceewriting.com',
    'logo': {
      '@type': 'ImageObject',
      'url': 'https://ceewriting.com/logo.png',
      'width': 512,
      'height': 512,
    },
    'description': 'Nigerian research-support team founded in 2023. We help PhD, master\'s and final-year students with research design, data analysis (SPSS, Stata, R, Python, NVivo, SmartPLS, AMOS, EViews), supervisor corrections, editing and defence preparation, and help applicants with CVs, statements of purpose and scholarship applications.',
    'foundingDate': '2023',
    'telephone': '+2349056752549',
    'email': 'ceewritingservices@gmail.com',
    'address': {
      '@type': 'PostalAddress',
      'addressLocality': 'Ibadan',
      'addressRegion': 'Oyo State',
      'addressCountry': 'NG',
    },
    'hasMap': GOOGLE_PROFILE_URL,
    'areaServed': [
      'Ibadan',
      'United States',
      'United Kingdom',
      'Canada',
      'United Arab Emirates',
      'Kuwait',
      'Nigeria',
    ],
    'sameAs': [
      GOOGLE_PROFILE_ENTITY_URL,
      'https://www.linkedin.com/company/cee-writing-service/',
      'https://t.me/ceewritingservice',
    ],
    'knowsAbout': [
      'Academic Writing',
      'Research Methodology',
      'Quantitative Research',
      'Qualitative Research',
      'Data Analysis',
      'SPSS',
      'R Programming',
      'Python for Data Analysis',
      'Stata',
      'Plagiarism Detection',
      'Turnitin',
      'CV Writing',
      'Statement of Purpose',
      'Scholarship Applications',
      'Literature Review',
      'Thesis Writing',
      'Dissertation Support',
      'APA 7th Edition',
    ],
    'openingHours': 'Mo-Su 08:00-22:00',
    'contactPoint': [
      {
        '@type': 'ContactPoint',
        'contactType': 'customer service',
        'telephone': '+2349056752549',
        'email': 'ceewritingservices@gmail.com',
        'url': 'https://ceewriting.com/contact',
        'availableLanguage': ['English'],
      },
    ],
    'hasOfferCatalog': {
      '@type': 'OfferCatalog',
      'name': 'Research Support and Professional Writing Services',
      'itemListElement': [
        {
          '@type': 'Offer',
          'itemOffered': {
            '@type': 'Service',
            'name': 'PhD Thesis Support',
            'description': 'Research design, advanced analysis, chapter reviews, supervisor corrections and viva preparation for doctoral researchers',
            'url': 'https://ceewriting.com/services/phd-thesis-writing-doctoral',
          },
        },
        {
          '@type': 'Offer',
          'itemOffered': {
            '@type': 'Service',
            'name': 'Master\'s Dissertation Support',
            'description': 'Methodology, data analysis, editing, corrections and defence preparation for postgraduate students',
            'url': 'https://ceewriting.com/services/msc-project-dissertation-writing-postgraduate',
          },
        },
        {
          '@type': 'Offer',
          'itemOffered': {
            '@type': 'Service',
            'name': 'Data Analysis for Research',
            'description': 'Analysis in SPSS, Stata, R, Python, NVivo, SmartPLS, AMOS and EViews, with every result explained',
            'url': 'https://ceewriting.com/services/data-analysis',
          },
        },
        {
          '@type': 'Offer',
          'itemOffered': {
            '@type': 'Service',
            'name': 'Final Year Project Support',
            'description': 'Topic, proposal, Chapter 4 analysis, corrections and defence preparation for undergraduates',
            'url': 'https://ceewriting.com/services/bsc-project-writing-undergraduate',
          },
        },
        {
          '@type': 'Offer',
          'itemOffered': {
            '@type': 'Service',
            'name': 'Statement of Purpose Support',
            'description': 'Structure, editing and coaching for postgraduate admission and scholarship applicants',
            'url': 'https://ceewriting.com/services/statement-of-purpose',
          },
        },
        {
          '@type': 'Offer',
          'itemOffered': {
            '@type': 'Service',
            'name': 'CV and LinkedIn Profile Writing',
            'description': 'Clear, honest CVs and profiles for graduates, professionals and remote job seekers',
            'url': 'https://ceewriting.com/services/cv-resume-writing',
          },
        },
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
    />
  );
}
