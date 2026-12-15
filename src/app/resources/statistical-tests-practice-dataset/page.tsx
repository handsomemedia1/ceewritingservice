import React from 'react';
import { DEFAULT_OG_IMAGE } from '@/config/site';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { serializeJsonLd } from '@/lib/jsonLd';
import { Download, BarChart3, BookOpen, ArrowRight } from '@/components/icons';

export const metadata: Metadata = {
  title: 'Statistical Tests Practice Dataset (CSV, n = 150) | Cee Writing',
  description:
    'Download the free simulated customer-satisfaction survey CSV (n = 150) used across Cee Writing’s statistical tests guides for Python (Google Colab) and SPSS.',
  alternates: {
    canonical: 'https://ceewriting.com/resources/statistical-tests-practice-dataset',
  },
  openGraph: { images: [DEFAULT_OG_IMAGE],
    title: 'Statistical Tests Practice Dataset (CSV, n = 150) | Cee Writing',
    description:
      'Free simulated Likert and numeric survey dataset (n = 150) for practising correlation, Welch t-tests, chi-square, and linear regression in Python and SPSS.',
    url: 'https://ceewriting.com/resources/statistical-tests-practice-dataset',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Statistical Tests Practice Dataset (CSV, n = 150) | Cee Writing',
    description:
      'Practice correlation, Welch t-tests, chi-square and regression with our free n = 150 survey CSV.',
  },
};

const COLUMNS = [
  { name: 'respondent_id', type: 'ID', desc: 'Unique respondent number (1–150)' },
  { name: 'age', type: 'Numeric (Ratio)', desc: 'Respondent age in years (18–55, M = 31.77, SD = 7.74)' },
  { name: 'gender', type: 'Categorical (Nominal)', desc: 'Female (77), Male (73)' },
  { name: 'branch', type: 'Categorical (Nominal)', desc: 'Lagos branch: Ikeja (52), Lekki (59), Yaba (39)' },
  { name: 'sq1–sq5', type: 'Likert 1–5 (Ordinal)', desc: 'Five service quality items (Cronbach’s alpha = .88)' },
  { name: 'pf1–pf3', type: 'Likert 1–5 (Ordinal)', desc: 'Three price fairness items (Cronbach’s alpha = .78)' },
  { name: 'sat1–sat4', type: 'Likert 1–5 (Ordinal)', desc: 'Four satisfaction items (Cronbach’s alpha = .83)' },
  { name: 'wait_time_min', type: 'Numeric (Ratio)', desc: 'Waiting time in minutes (right-skewed, 0.7–70.0, median 15.6)' },
  { name: 'service_quality', type: 'Composite (Interval)', desc: 'Mean of sq1–sq5 (M = 3.39, SD = 0.81)' },
  { name: 'price_fairness', type: 'Composite (Interval)', desc: 'Mean of pf1–pf3 (M = 3.16, SD = 0.81)' },
  { name: 'satisfaction', type: 'Composite (Interval)', desc: 'Mean of sat1–sat4 (M = 2.97, SD = 0.81)' },
  { name: 'repeat_customer', type: 'Categorical (Nominal)', desc: 'Yes (52), No (98)' },
  { name: 'would_recommend', type: 'Categorical (Nominal)', desc: 'Yes (59), No (91)' },
  { name: 'satisfaction_level', type: 'Ordinal Tier', desc: 'Low <= 2.5 (51), Moderate 2.5–3.5 (66), High > 3.5 (33)' },
];

const TESTS_SUMMARY = [
  {
    question: 'Is service quality related to satisfaction?',
    test: 'Pearson r (and Spearman rho)',
    result: 'r(148) = .61, 95% CI [.50, .70], p < .001 (rho = .59)',
  },
  {
    question: 'Is waiting time related to satisfaction?',
    test: 'Spearman rho (right-skewed)',
    result: 'rs(148) = −.39, p < .001 (Pearson r = −.46)',
  },
  {
    question: 'Do repeat customers score higher on satisfaction?',
    test: "Welch's independent t-test",
    result: 't(127.16) = 7.44, p < .001, d = 1.19, 95% CI [0.61, 1.06]',
  },
  {
    question: 'Is branch associated with satisfaction tier?',
    test: 'Chi-square test of independence',
    result: 'χ²(4, N = 150) = 5.48, p = .24, Cramér’s V = .14',
  },
  {
    question: 'Are repeat customers more likely to recommend?',
    test: '2×2 Chi-square / Fisher’s exact',
    result: 'χ²(1, N = 150) = 13.72, p < .001, φ = .30 (OR = 3.69)',
  },
  {
    question: 'Do service quality, price fairness & wait time predict satisfaction?',
    test: 'Multiple linear regression',
    result: 'R² = .45, adj. R² = .44, F(3, 146) = 40.01, p < .001',
  },
];

export default function StatisticalTestsPracticeDatasetPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Dataset',
        '@id': 'https://ceewriting.com/resources/statistical-tests-practice-dataset/#dataset',
        name: 'Cee Writing Customer Satisfaction Practice Survey (n = 150)',
        description:
          'A simulated customer-satisfaction survey dataset (n = 150, 23 columns) designed for teaching and practising statistical tests in Python (Google Colab) and SPSS.',
        url: 'https://ceewriting.com/resources/statistical-tests-practice-dataset',
        isAccessibleForFree: true,
        license: 'https://creativecommons.org/licenses/by/4.0/',
        creator: {
          '@type': 'Organization',
          name: 'Cee Writing',
          url: 'https://ceewriting.com',
        },
        distribution: [
          {
            '@type': 'DataDownload',
            encodingFormat: 'text/csv',
            contentUrl: 'https://ceewriting.com/downloads/ceewriting_customer_survey.csv',
          },
        ],
        variableMeasured: COLUMNS.map((c) => c.name),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://ceewriting.com/resources/statistical-tests-practice-dataset/#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://ceewriting.com/' },
          { '@type': 'ListItem', position: 2, name: 'Free Resources', item: 'https://ceewriting.com/resources' },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Statistical Tests Practice Dataset',
            item: 'https://ceewriting.com/resources/statistical-tests-practice-dataset',
          },
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-[#EAEAEA] selection:bg-[#C5A059] selection:text-[#0A0A0A]">
      <Navbar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      {/* Hero */}
      <header className="relative border-b border-[rgba(197,160,89,0.14)] pt-32 pb-16 sm:pt-36 lg:pt-40">
        <div className="mx-auto max-w-6xl px-6 lg:px-12">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-[#777777] font-space"
          >
            <Link href="/" className="hover:text-[#C5A059] transition-colors">Home</Link>
            <span style={{ color: 'rgba(197,160,89,0.3)' }}>—</span>
            <Link href="/resources" className="hover:text-[#C5A059] transition-colors">Resources</Link>
            <span style={{ color: 'rgba(197,160,89,0.3)' }}>—</span>
            <span className="text-[#C5A059]">Practice Dataset</span>
          </nav>

          <p className="font-space text-[11px] font-bold uppercase tracking-[0.25em] text-[#C5A059]/80 mb-4">
            Free Teaching Dataset · CSV · n = 150
          </p>
          <h1 className="font-space text-3xl sm:text-5xl font-bold tracking-tight text-[#EAEAEA] max-w-4xl mb-6 leading-tight">
            Statistical Tests Practice Dataset (<code className="text-[#C5A059]">ceewriting_customer_survey.csv</code>)
          </h1>
          <p className="font-inter text-base sm:text-lg text-[#999999] font-light leading-relaxed max-w-3xl mb-8">
            Practice correlation, Welch’s independent <em>t</em>-test, chi-square, Fisher’s exact test and linear regression
            in Google Colab or SPSS using one clean, simulated customer-satisfaction survey (150 rows, 23 columns).
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="/downloads/ceewriting_customer_survey.csv"
              download="ceewriting_customer_survey.csv"
              className="inline-flex items-center gap-3 px-6 py-3.5 bg-[#C5A059] text-[#0A0A0A] font-space text-xs font-bold uppercase tracking-[0.12em] hover:bg-[#d4b06b] transition-colors"
            >
              <Download size={16} strokeWidth={2} />
              Download Practice CSV (11 KB)
            </a>
            <Link
              href="/tools/statistical-test-selector"
              className="inline-flex items-center gap-2 px-6 py-3.5 border border-[rgba(197,160,89,0.3)] text-[#EAEAEA] font-space text-xs font-bold uppercase tracking-[0.12em] hover:border-[#C5A059] hover:text-[#C5A059] transition-colors"
            >
              <BarChart3 size={16} strokeWidth={1.75} />
              Open Statistical Test Selector
            </Link>
          </div>
          <p className="font-inter text-xs text-[#777777] mt-4">
            Note: This dataset is simulated for teaching purposes so students can reproduce every code block and SPSS table safely.
          </p>
        </div>
      </header>

      {/* Quickstart + Codebook */}
      <section className="py-16 border-b border-[rgba(197,160,89,0.1)]">
        <div className="mx-auto max-w-6xl px-6 lg:px-12 grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2 min-w-0">
            <h2 className="font-space text-2xl font-bold text-[#EAEAEA] mb-4">
              Dataset Codebook (23 Variables)
            </h2>
            <p className="font-inter text-sm text-[#999999] mb-6">
              Likert scales were verified for internal consistency prior to computing composite averages: service quality (α = .88), price fairness (α = .78), and satisfaction (α = .83).
            </p>
            <div className="overflow-x-auto border border-[rgba(197,160,89,0.16)]">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[rgba(197,160,89,0.16)] bg-[rgba(197,160,89,0.06)]">
                    <th className="py-3 px-4 font-space text-xs uppercase tracking-wider text-[#C5A059]">Column</th>
                    <th className="py-3 px-4 font-space text-xs uppercase tracking-wider text-[#C5A059]">Type</th>
                    <th className="py-3 px-4 font-space text-xs uppercase tracking-wider text-[#C5A059]">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[rgba(255,255,255,0.06)] font-inter text-[#CCCCCC]">
                  {COLUMNS.map((col) => (
                    <tr key={col.name}>
                      <td className="py-2.5 px-4 font-mono text-xs text-[#EAEAEA]">{col.name}</td>
                      <td className="py-2.5 px-4 text-xs text-[#999999]">{col.type}</td>
                      <td className="py-2.5 px-4 text-xs">{col.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <aside className="space-y-6 min-w-0">
            <div className="border border-[rgba(197,160,89,0.2)] bg-[#111111] p-6">
              <h3 className="font-space text-lg font-bold text-[#EAEAEA] mb-3">Load in Google Colab</h3>
              <p className="font-inter text-xs text-[#999999] mb-4 leading-relaxed">
                Upload the CSV to your Colab session (or read it directly after uploading) and run:
              </p>
              <pre className="bg-[#070707] border border-[rgba(255,255,255,0.08)] p-4 text-xs font-mono text-[#EAEAEA] overflow-x-auto">
{`import pandas as pd
df = pd.read_csv("ceewriting_customer_survey.csv")
print(df.shape)`}
              </pre>
            </div>

            <div className="border border-[rgba(197,160,89,0.2)] bg-[#111111] p-6">
              <h3 className="font-space text-lg font-bold text-[#EAEAEA] mb-3">Need Chapter 4 Support?</h3>
              <p className="font-inter text-sm text-[#999999] mb-5 leading-relaxed">
                Our team runs and interprets SPSS, AMOS, SmartPLS, R and Python analyses for undergraduate, MSc and PhD research.
              </p>
              <Link
                href="/services/data-analysis"
                className="inline-flex items-center gap-2 font-space text-xs font-bold uppercase tracking-[0.12em] text-[#C5A059] hover:underline"
              >
                Explore Data Analysis Service
                <ArrowRight size={14} />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Benchmark results */}
      <section className="py-16 border-b border-[rgba(197,160,89,0.1)]">
        <div className="mx-auto max-w-6xl px-6 lg:px-12">
          <h2 className="font-space text-2xl font-bold text-[#EAEAEA] mb-3">
            Verified Benchmark Results to Check Your Output
          </h2>
          <p className="font-inter text-sm text-[#999999] mb-8 max-w-2xl">
            Run these analyses in Python or SPSS and compare your numbers against the verified outputs below.
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            {TESTS_SUMMARY.map((item) => (
              <div key={item.question} className="border border-[rgba(197,160,89,0.14)] bg-[#111111] p-5">
                <p className="font-space text-xs uppercase tracking-wider text-[#C5A059] mb-1">{item.test}</p>
                <h3 className="font-space text-base font-bold text-[#EAEAEA] mb-2">{item.question}</h3>
                <p className="font-mono text-xs text-[#CCCCCC]">{item.result}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related links */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-space text-[11px] font-bold uppercase tracking-[0.2em] text-[#C5A059]/70 mb-2">
              Continue Exploring
            </p>
            <h2 className="font-space text-2xl font-bold text-[#EAEAEA]">
              Related Research &amp; Data Analysis Guides
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/research/data-analysis"
              className="inline-flex items-center gap-2 px-5 py-3 border border-[rgba(197,160,89,0.25)] font-space text-xs font-bold uppercase tracking-wider text-[#EAEAEA] hover:border-[#C5A059] hover:text-[#C5A059]"
            >
              <BookOpen size={14} />
              Data Analysis Hub
            </Link>
            <Link
              href="/blog/analyse-survey-data-python-likert-scale"
              className="inline-flex items-center gap-2 px-5 py-3 border border-[rgba(197,160,89,0.25)] font-space text-xs font-bold uppercase tracking-wider text-[#EAEAEA] hover:border-[#C5A059] hover:text-[#C5A059]"
            >
              Likert Survey Analysis in Python
            </Link>
            <Link
              href="/resources"
              className="inline-flex items-center gap-2 px-5 py-3 border border-[rgba(197,160,89,0.25)] font-space text-xs font-bold uppercase tracking-wider text-[#EAEAEA] hover:border-[#C5A059] hover:text-[#C5A059]"
            >
              All Free Resources
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
