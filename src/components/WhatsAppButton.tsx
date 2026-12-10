'use client';

import React from 'react';
import { trackEvent } from '@/lib/analytics';
import { WHATSAPP_CTA_LABEL, consultationMessage, whatsappLink } from '@/config/site';

export const WHATSAPP_GREEN = '#25D366';

export function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

type Variant = 'green' | 'gold' | 'outline';

const VARIANTS: Record<Variant, React.CSSProperties> = {
  green: { backgroundColor: WHATSAPP_GREEN, color: '#0A0A0A', border: `1px solid ${WHATSAPP_GREEN}` },
  gold: { backgroundColor: '#C5A059', color: '#0A0A0A', border: '1px solid #C5A059' },
  outline: { backgroundColor: 'transparent', color: '#EAEAEA', border: '1px solid rgba(197,160,89,0.35)' },
};

type Props = {
  /** Where the button sits, for analytics (e.g. "hero", "article_mid"). */
  placement: string;
  /** What the visitor was looking at; goes into the pre-filled message. */
  topic?: string;
  /** Full pre-filled message, overriding the consultation message. */
  message?: string;
  label?: string;
  variant?: Variant;
  style?: React.CSSProperties;
  className?: string;
  onClick?: () => void;
};

export default function WhatsAppButton({ placement, topic, message, label = WHATSAPP_CTA_LABEL, variant = 'green', style, className = '', onClick }: Props) {
  return (
    <a
      href={whatsappLink(message ?? consultationMessage(topic))}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        trackEvent('whatsapp_cta_click', { placement, ...(topic ? { topic } : {}) });
        onClick?.();
      }}
      className={`font-space ${className}`}
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
        padding: '16px 26px', fontSize: '13px', fontWeight: 700, letterSpacing: '0.06em',
        textDecoration: 'none', transition: 'filter 0.2s ease, transform 0.2s ease',
        ...VARIANTS[variant],
        ...style,
      }}
    >
      <WhatsAppIcon />
      <span>{label}</span>
    </a>
  );
}
