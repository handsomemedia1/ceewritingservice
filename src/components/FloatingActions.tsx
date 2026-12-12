'use client';

import React from 'react';
import { trackEvent } from '@/lib/analytics';
import { consultationMessage, whatsappLink } from '@/config/site';
import { WhatsAppIcon, WHATSAPP_GREEN } from '@/components/WhatsAppButton';

export default function FloatingActions() {
  return (
    // Hidden on phones: the navbar keeps a WhatsApp button on screen there, and these would cover
    // the right edge of content (FAQ toggles, card titles).
    <div className="fixed bottom-3 right-3 lg:bottom-8 lg:right-8 z-[998] hidden sm:flex flex-col items-end gap-2 lg:gap-3">
      {/* WhatsApp: the main way to reach us, so it is green, labelled on larger screens, and on top */}
      <a
        href={whatsappLink(consultationMessage())}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        onClick={() => trackEvent('whatsapp_cta_click', { placement: 'floating' })}
        className="flex items-center justify-center gap-2 rounded-full shadow-xl transition-all duration-300 hover:-translate-y-1 w-12 h-12 sm:w-auto sm:h-auto sm:px-5 sm:py-3"
        style={{ backgroundColor: WHATSAPP_GREEN, color: '#0A0A0A', boxShadow: '0 8px 24px rgba(37,211,102,0.3)', textDecoration: 'none' }}
      >
        <WhatsAppIcon size={22} />
        <span className="hidden sm:inline font-space" style={{ fontSize: '13px', fontWeight: 700 }}>Chat with us</span>
      </a>

      {/* Telegram AI bot */}
      <a
        href="https://t.me/Ceewritingbot"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with our AI on Telegram"
        onClick={() => trackEvent('outbound_link_click', { target: 'telegram_bot' })}
        className="w-10 h-10 lg:w-11 lg:h-11 bg-bg-main/95 border border-gold/20 flex items-center justify-center shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-gold group"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-text-muted group-hover:text-gold transition-colors">
          <path d="M12 0C5.372 0 0 5.373 0 12s5.372 12 12 12 12-5.373 12-12S18.628 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.94z" />
        </svg>
      </a>
    </div>
  );
}
