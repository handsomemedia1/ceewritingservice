import React from 'react';
import Link from 'next/link';
import WhatsAppButton from '@/components/WhatsAppButton';
import type { ClientQuote, ServiceContent } from '../content';

const LABEL = 'font-space text-[11px] font-bold tracking-[0.25em] uppercase text-gold/70 block mb-5';
const H2 = 'font-space font-bold text-text-primary leading-[1.12] tracking-tight';

/** The part of a service page that belongs only to that service: the problem, the prices and an example. */
export function ServiceOverview({ content }: { content: ServiceContent }) {
  return (
    <section className="py-16 lg:py-24 bg-bg-card border-t border-gold/10">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-16">
        <h2 className={H2} style={{ fontSize: 'clamp(28px, 4vw, 44px)', maxWidth: '760px' }}>{content.overviewHeading}</h2>
        <div className="mt-8 max-w-3xl space-y-5">
          {content.overview.map((p) => (
            <p key={p.slice(0, 30)} className="font-inter text-text-muted text-[17px] leading-[1.85]">{p}</p>
          ))}
        </div>

        {content.priceGuide && (
          <div className="mt-14">
            <span className={LABEL}>What it costs</span>
            <div className="grid gap-5 md:grid-cols-2">
              {content.priceGuide.map((g) => (
                <div key={g.name} className="border border-gold/25 bg-bg-main p-6 lg:p-8">
                  <h3 className="font-space text-[18px] font-bold text-text-primary">{g.name}</h3>
                  <p className="font-space text-[22px] font-bold text-gold mt-3">{g.price}</p>
                  <p className="font-inter text-text-muted text-[15px] leading-[1.75] mt-3">{g.note}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {content.example && (
          <div className="mt-14">
            <span className={LABEL}>An illustration, not a real client</span>
            <div className="grid gap-5 md:grid-cols-2">
              {[['Before', content.example.before], ['After', content.example.after]].map(([label, text]) => (
                <div key={label} className="border border-gold/15 bg-bg-main p-6 lg:p-8">
                  <p className="font-space text-[13px] font-bold text-gold">{label}</p>
                  <p className="font-inter text-text-primary text-[16px] leading-[1.75] mt-3">{text}</p>
                </div>
              ))}
            </div>
            <p className="font-inter text-text-muted text-[15px] leading-[1.75] mt-5 max-w-3xl">{content.example.why}</p>
          </div>
        )}
      </div>
    </section>
  );
}

/** What to send first, with the button beside it, so nobody has to guess how to begin. */
export function ServiceStart({ content, serviceName }: { content: ServiceContent; serviceName: string }) {
  return (
    <section className="py-16 lg:py-24 bg-bg-card border-t border-gold/10">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-16 grid gap-12 lg:grid-cols-2">
        <div className="min-w-0">
          <h2 className={H2} style={{ fontSize: 'clamp(26px, 3.4vw, 38px)' }}>What to send us</h2>
          <ul className="mt-7 space-y-4 list-disc pl-5 marker:text-gold">
            {content.sendUs.map((s) => (
              <li key={s} className="font-inter text-text-primary text-[16px] leading-[1.7]">{s}</li>
            ))}
          </ul>
          <p className="font-inter text-text-muted text-[15px] leading-[1.75] mt-6">
            You do not need everything to begin. Send what you have, and we will tell you the next step and the exact price before any work starts.
          </p>
          <WhatsAppButton placement="service_send_us" topic={serviceName} label="Send it on WhatsApp" className="mt-7" />
        </div>
        <nav aria-label="Related pages" className="min-w-0">
          <h2 className={H2} style={{ fontSize: 'clamp(26px, 3.4vw, 38px)' }}>Read before you decide</h2>
          <ul className="mt-7 border-t border-gold/15">
            {content.guides.map((g) => (
              <li key={g.href} className="border-b border-gold/15">
                <Link href={g.href} className="block py-4 font-space text-[16px] font-semibold text-text-primary hover:text-gold transition-colors">
                  {g.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}

export function ClientQuoteCard({ quote }: { quote: ClientQuote }) {
  return (
    <section className="py-16 lg:py-24 bg-bg-main border-t border-gold/10">
      <figure className="max-w-3xl mx-auto px-5 sm:px-8 m-0">
        <blockquote className="font-inter text-text-primary leading-[1.65]" style={{ fontSize: 'clamp(19px, 2.4vw, 25px)' }}>
          &ldquo;{quote.text}&rdquo;
        </blockquote>
        <figcaption className="mt-6 font-inter text-[15px] text-text-muted">
          <span className="font-space font-bold text-gold">{quote.name}</span>, {quote.detail}.{' '}
          <Link href="/testimonials" className="text-gold underline">Read more client feedback</Link>
        </figcaption>
      </figure>
    </section>
  );
}
