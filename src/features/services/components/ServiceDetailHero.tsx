import React from 'react';
import { ServiceDetail } from '../types';
import FlexibleCTA from './FlexibleCTA';
import { SERVICE_SEO } from '../seo';
import WhatsAppButton from '@/components/WhatsAppButton';
import { WHATSAPP_CTA_LABEL, WHATSAPP_CTA_NOTE, consultationMessage, whatsappLink } from '@/config/site';

interface ServiceDetailHeroProps {
  service: ServiceDetail;
}

export default function ServiceDetailHero({ service }: ServiceDetailHeroProps) {
  return (
    <section className="relative w-full min-h-[70vh] bg-bg-main flex items-end overflow-hidden">

      {/* Background Image / Glow (Cinematic dark theme) */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-bg-main via-bg-main/90 to-bg-main/30" />
        <div className="absolute top-0 right-0 w-[80%] h-[80%] bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-gold/10 via-transparent to-transparent pointer-events-none opacity-50" />
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto px-5 sm:px-8 lg:px-16 pb-24 pt-48">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 border border-gold/20 font-space text-[11px] font-bold uppercase tracking-[0.2em] text-gold mb-8">
            {service.category}
          </div>

          <h1 className="font-space font-bold text-text-primary leading-[1.04] tracking-tight mb-8"
              style={{ fontSize: 'clamp(40px, 5vw, 68px)' }}>
            {(service.slug && SERVICE_SEO[service.slug]?.h1) || service.hero_title || service.name}
          </h1>

          <p className="font-inter text-text-muted text-[17px] leading-[1.9] mb-12 max-w-2xl font-light">
            {(service.slug && SERVICE_SEO[service.slug]?.intro) || service.hero_subtitle || service.desc_text}
          </p>

          {/* Flexible CTA */}
          <div className="flex flex-col sm:flex-row gap-5 items-center">
            <FlexibleCTA
              action={{ type: 'whatsapp', label: WHATSAPP_CTA_LABEL, url: whatsappLink(consultationMessage(service.name)) }}
              className="btn-primary w-full sm:w-auto flex items-center justify-center gap-3 !py-4 px-8"
            />
            <WhatsAppButton
              placement="service_hero_call"
              variant="outline"
              label="Book a free call"
              topic={service.name}
              message={`Hi Cee Writing, I'd like to book a free consultation call about ${service.name}. A good time for me is: `}
              className="w-full sm:w-auto"
              style={{ padding: '16px 32px', textTransform: 'uppercase', letterSpacing: '0.12em' }}
            />
          </div>
          <p className="font-inter text-[13px] text-text-muted mt-4">{WHATSAPP_CTA_NOTE}</p>

          {/* Timeline & Expectations */}
          <div className="mt-16 pt-8 border-t border-gold/10 flex flex-wrap gap-x-10 gap-y-4 font-space text-[12px] font-bold uppercase tracking-widest text-text-muted/60">
            {service.estimated_duration && (
              <div className="flex items-center gap-2">
                <span className="w-1 h-1 bg-gold rounded-full" />
                Est: {service.estimated_duration}
              </div>
            )}
            {service.price_label && (
              <div className="flex items-center gap-2 text-gold">
                <span className="w-1 h-1 bg-gold rounded-full" />
                Price: {service.price_label}
              </div>
            )}
            {!service.price_label && service.starting_price && (
              <div className="flex items-center gap-2">
                <span className="w-1 h-1 bg-gold rounded-full" />
                Starts at {service.starting_price}
              </div>
            )}
            <div className="flex items-center gap-2">
              <span className="w-1 h-1 bg-gold rounded-full" />
              Your files stay private
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
