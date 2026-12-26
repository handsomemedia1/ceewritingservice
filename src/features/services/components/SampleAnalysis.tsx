import React from 'react';
import Link from 'next/link';

/**
 * Shows what a client receives. The figures come from our public practice dataset
 * (public/downloads/ceewriting_customer_survey.csv), so anyone can run them again. Keep them equal to that file.
 */
const ROWS = [
  ['Repeat customer', '52', '3.52', '0.59'],
  ['Not a repeat customer', '98', '2.68', '0.76'],
];

export default function SampleAnalysis() {
  return (
    <section className="py-16 lg:py-24 bg-bg-main border-t border-gold/10" aria-labelledby="sample-heading">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-16">
        <h2 id="sample-heading" className="font-space font-bold text-text-primary leading-[1.12] tracking-tight" style={{ fontSize: 'clamp(28px, 4vw, 44px)', maxWidth: '760px' }}>
          What a finished result looks like
        </h2>
        <p className="font-inter text-text-muted text-[17px] leading-[1.85] mt-6 max-w-3xl">
          Question: are repeat customers more satisfied than other customers? This sample uses our own practice survey of 150 made-up respondents, not a client&apos;s data. You can{' '}
          <Link href="/resources/statistical-tests-practice-dataset" className="text-gold underline">download the file</Link> and check every number.
        </p>
        <div className="grid gap-5 lg:grid-cols-2 mt-10 items-start">
          <div className="min-w-0 border border-gold/20 bg-bg-card p-5 sm:p-7 overflow-x-auto">
            <table className="w-full font-inter text-[15px] text-text-primary" style={{ borderCollapse: 'collapse' }}>
              <caption className="text-left font-space font-bold text-[15px] text-gold pb-4">1. The table for your chapter</caption>
              <thead>
                <tr>{['Group', 'n', 'Mean', 'SD'].map((h, i) => <th key={h} scope="col" className={`py-2 border-y border-gold/30 font-semibold ${i ? 'text-right pl-3' : 'text-left'}`}>{h}</th>)}</tr>
              </thead>
              <tbody>
                {ROWS.map((r) => (
                  <tr key={r[0]}>{r.map((c, i) => i === 0
                    ? <th key={c} scope="row" className="py-3 text-left font-normal">{c}</th>
                    : <td key={i} className="py-3 pl-3 text-right" style={{ fontVariantNumeric: 'tabular-nums' }}>{c}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="font-inter text-text-muted text-[14px] leading-[1.7] border-t border-gold/30 pt-3">Satisfaction was scored from 1 to 5. Test: Welch&apos;s independent <em>t</em>-test.</p>
          </div>
          <div className="min-w-0 space-y-5">
            <div className="border border-gold/20 bg-bg-card p-5 sm:p-7">
              <h3 className="font-space font-bold text-[15px] text-gold">2. The sentence for Chapter 4</h3>
              <p className="font-inter text-text-primary text-[16px] leading-[1.75] mt-3">
                Repeat customers reported higher satisfaction (<em>M</em> = 3.52, <em>SD</em> = 0.59) than other customers (<em>M</em> = 2.68, <em>SD</em> = 0.76), <em>t</em>(127.16) = 7.44, <em>p</em> &lt; .001, <em>d</em> = 1.19, 95% CI [0.61, 1.06].
              </p>
            </div>
            <div className="border border-gold/20 bg-bg-card p-5 sm:p-7">
              <h3 className="font-space font-bold text-[15px] text-gold">3. What you say at your defence</h3>
              <p className="font-inter text-text-primary text-[16px] leading-[1.75] mt-3">
                &ldquo;Repeat customers scored about 0.8 points higher out of 5, and that is a large difference. I used Welch&apos;s test because the two groups have different sizes and spreads. The survey shows a link. It does not prove that satisfaction made them return.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
