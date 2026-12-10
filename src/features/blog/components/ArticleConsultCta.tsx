import React from 'react';
import WhatsAppButton from '@/components/WhatsAppButton';
import { WHATSAPP_CTA_NOTE } from '@/config/site';

const HEADLINES: Record<string, string> = {
  Career: 'Want a second pair of eyes on your CV or application?',
  Scholarships: 'Applying for this? Ask us before you submit.',
};

/** Mid-article prompt to ask a question on WhatsApp, pre-filled with the article title. */
export default function ArticleConsultCta({ title, topic }: { title: string; topic?: string | null }) {
  const headline = (topic && HEADLINES[topic]) || 'Stuck applying this to your own project?';
  return (
    <aside
      aria-label="Free consultation"
      className="not-prose"
      style={{
        margin: 'clamp(36px, 6vw, 56px) 0', padding: 'clamp(22px, 4vw, 32px)',
        border: '1px solid rgba(37,211,102,0.35)', background: 'rgba(37,211,102,0.05)',
        display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '20px',
      }}
    >
      <div style={{ flex: '1 1 280px' }}>
        <p className="font-space" style={{ fontSize: '19px', fontWeight: 700, color: '#EAEAEA', lineHeight: 1.3, margin: 0 }}>{headline}</p>
        <p className="font-inter" style={{ fontSize: '15px', color: '#AAAAAA', lineHeight: 1.6, margin: '8px 0 0' }}>
          Send us your question on WhatsApp and a researcher will reply. {WHATSAPP_CTA_NOTE.split(' · ')[0]}, no obligation.
        </p>
      </div>
      <WhatsAppButton
        placement="article_mid"
        message={`Hi Cee Writing, I just read "${title}" and I'd like a free consultation. My question is: `}
        topic={topic ?? undefined}
      />
    </aside>
  );
}
