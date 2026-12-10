"use client";
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { WhatsAppIcon, WHATSAPP_GREEN } from '@/components/WhatsAppButton';
import { consultationMessage, whatsappLink } from '@/config/site';
import { trackEvent } from '@/lib/analytics';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

/** Links in the Community dropdown (desktop) and the expandable Community section (mobile). */
const COMMUNITY_LINKS = [
  { label: 'Researchers Hub', note: 'Our free WhatsApp research community', href: '/researchers-hub' },
  { label: 'Undergraduate Group', note: 'Final-year projects and dissertations', href: '/researchers-hub#undergraduate' },
  { label: 'Postgraduate Group', note: 'Masters and PhD research support', href: '/researchers-hub#postgraduate' },
  { label: 'Publishing & Co-Authors', note: 'Find collaborators and get published', href: '/researchers-hub/publishing-collaboration' },
  { label: 'Client Testimonials', note: 'Read client stories or share yours', href: '/testimonials' },
  { label: 'Job & Scholarship Alerts', note: 'Free alerts on Telegram', href: '/job-alerts' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [communityOpen, setCommunityOpen] = useState(false);
  const [mobileCommunityOpen, setMobileCommunityOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dropdownRef = useRef<HTMLLIElement>(null);
  const pathname = usePathname();
  const communityActive = !!pathname && (pathname.startsWith('/researchers-hub') || pathname === '/job-alerts' || pathname.startsWith('/testimonials'));

  const openCommunity = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setCommunityOpen(true);
  };
  // A short delay lets the pointer cross the gap between the button and the panel.
  const closeCommunitySoon = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setCommunityOpen(false), 150);
  };

  useEffect(() => {
    if (!communityOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setCommunityOpen(false); };
    const onClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setCommunityOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [communityOpen]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  useEffect(() => { setMenuOpen(false); setCommunityOpen(false); }, [pathname]);

  const allLinks = [
    { label: 'Home', href: '/' },
    { label: 'Research', href: '/research' },
    { label: 'Tools', href: '/tools' },
    { label: 'Services', href: '/services' },
    { label: 'About', href: '/about' },
    { label: 'Knowledge Hub', href: '/blog' },
    { label: 'Resources', href: '/resources' },
    { label: 'Scholarship Check', href: '/scholarship-check' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Contact', href: '/contact' },
  ];

  const desktopLinks = [
    { label: 'Home', href: '/' },
    { label: 'Research', href: '/research' },
    { label: 'Tools', href: '/tools' },
    { label: 'Services', href: '/services' },
    { label: 'Knowledge Hub', href: '/blog' },
    { label: 'Scholarship', href: '/scholarship-check' },
  ];

  const mobileCommunity = (
          <div style={{
            borderBottom: '1px solid rgba(197,160,89,0.08)',
            transform: menuOpen ? 'translateX(0)' : 'translateX(-16px)',
            opacity: menuOpen ? 1 : 0,
            transition: `transform 0.35s cubic-bezier(0.16, 1, 0.3, 1) 0.08s, opacity 0.35s ease 0.08s`,
          }}>
            <button
              type="button"
              aria-expanded={mobileCommunityOpen}
              aria-controls="mobile-community-menu"
              onClick={() => setMobileCommunityOpen((open) => !open)}
              className="font-space"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                width: '100%',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '18px 0',
                fontSize: 'clamp(22px, 6vw, 36px)',
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: communityActive ? '#C5A059' : '#EAEAEA',
                textAlign: 'left',
              }}
            >
              <span>Community</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C5A059" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
                style={{ transition: 'transform 0.2s ease', transform: mobileCommunityOpen ? 'rotate(180deg)' : 'none' }}>
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
            {mobileCommunityOpen && (
              <ul id="mobile-community-menu" style={{ listStyle: 'none', margin: 0, padding: '0 0 16px 16px', borderLeft: '1px solid rgba(197,160,89,0.2)' }}>
                {COMMUNITY_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      style={{ display: 'block', padding: '12px 0', textDecoration: 'none' }}
                    >
                      <span className="font-space" style={{ display: 'block', fontSize: '18px', fontWeight: 700, color: pathname === item.href ? '#C5A059' : '#EAEAEA' }}>
                        {item.label}
                      </span>
                      <span className="font-inter" style={{ display: 'block', fontSize: '13px', color: '#888888', marginTop: '2px' }}>
                        {item.note}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
  );

  return (
    <>
      <div
        style={{
          position: 'fixed',
          top: scrolled ? '16px' : '0px',
          left: 0,
          right: 0,
          zIndex: 200,
          transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
          padding: scrolled ? '0 clamp(24px, 4vw, 60px)' : '0',
          pointerEvents: 'none',
        }}
      >
        <nav
          style={{
            pointerEvents: 'auto',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
            maxWidth: '1440px',
            margin: '0 auto',
            height: scrolled ? '60px' : '88px',
            padding: scrolled ? '0 24px' : '0 clamp(24px, 6vw, 100px)',
            borderRadius: scrolled ? '40px' : '0',
            backgroundColor: scrolled ? 'rgba(10, 10, 10, 0.92)' : 'rgba(10, 10, 10, 0.6)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: scrolled ? '1px solid rgba(197, 160, 89, 0.12)' : '1px solid transparent',
            boxShadow: scrolled ? '0 8px 40px rgba(0,0,0,0.4)' : 'none',
            transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {/* Logo */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', flexShrink: 0 }}>
            <Image
              src="/logo.png" alt="Cee Writing"
              width={36}
              height={36}
              priority
              style={{ borderRadius: '50%', objectFit: 'cover', transition: 'all 0.4s ease', width: scrolled ? 28 : 36, height: scrolled ? 28 : 36 }}
            />
            <span
              className="font-space"
              style={{
                fontSize: scrolled ? '15px' : '18px',
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: '#EAEAEA',
                transition: 'all 0.4s ease',
              }}
            >
              Cee Writing
            </span>
          </Link>

          {/* Desktop Links — hidden on mobile/tablet, shown lg+ */}
          <ul
            style={{
              listStyle: 'none',
              alignItems: 'center',
              gap: '28px',
              margin: 0,
              padding: 0,
            }}
            className="hidden lg:flex"
          >
            {desktopLinks.map((link) => {
              const isActive = pathname === link.href || (link.href === '/blog' && pathname?.startsWith('/blog'));
              return (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="font-space"
                    style={{
                      fontSize: '12px',
                      fontWeight: 700,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      color: isActive ? '#C5A059' : '#888888',
                      textDecoration: 'none',
                      transition: 'color 0.2s ease',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#EAEAEA')}
                    onMouseLeave={e => (e.currentTarget.style.color = isActive ? '#C5A059' : '#888888')}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
            <li
              ref={dropdownRef}
              style={{ position: 'relative' }}
              onMouseEnter={openCommunity}
              onMouseLeave={closeCommunitySoon}
            >
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={communityOpen}
                aria-controls="community-menu"
                onClick={(e) => {
                  // Hovering already opened it, so a mouse or tap click keeps it open.
                  // Keyboard activation (detail === 0) toggles.
                  if (e.detail === 0) setCommunityOpen((open) => !open);
                  else openCommunity();
                }}
                className="font-space"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: 'none',
                  border: 'none',
                  padding: '8px 0',
                  cursor: 'pointer',
                  fontSize: '12px',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  color: communityOpen ? '#EAEAEA' : communityActive ? '#C5A059' : '#888888',
                  transition: 'color 0.2s ease',
                }}
              >
                Community
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
                  style={{ transition: 'transform 0.2s ease', transform: communityOpen ? 'rotate(180deg)' : 'none' }}>
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              <div
                id="community-menu"
                style={{
                  position: 'absolute',
                  top: '100%',
                  right: '-24px',
                  paddingTop: '14px',
                  width: '320px',
                  opacity: communityOpen ? 1 : 0,
                  visibility: communityOpen ? 'visible' : 'hidden',
                  transform: communityOpen ? 'translateY(0)' : 'translateY(-6px)',
                  transition: 'opacity 0.2s ease, transform 0.2s ease, visibility 0.2s',
                }}
              >
                <ul
                  style={{
                    listStyle: 'none',
                    margin: 0,
                    padding: '8px',
                    backgroundColor: 'rgba(14, 14, 14, 0.98)',
                    border: '1px solid rgba(197, 160, 89, 0.2)',
                    borderRadius: '16px',
                    boxShadow: '0 16px 48px rgba(0,0,0,0.5)',
                  }}
                >
                  {COMMUNITY_LINKS.map((item, index) => (
                    <li key={item.href} style={index === COMMUNITY_LINKS.length - 1 ? { borderTop: '1px solid rgba(197,160,89,0.1)', marginTop: '6px', paddingTop: '6px' } : undefined}>
                      <Link
                        href={item.href}
                        onClick={() => setCommunityOpen(false)}
                        className="block rounded-xl px-4 py-3 transition-colors hover:bg-[rgba(197,160,89,0.08)] focus-visible:bg-[rgba(197,160,89,0.08)] focus-visible:outline-none"
                        style={{ textDecoration: 'none' }}
                        tabIndex={communityOpen ? 0 : -1}
                      >
                        <span className="font-space" style={{ display: 'block', fontSize: '14px', fontWeight: 700, color: index === 0 ? '#C5A059' : '#EAEAEA' }}>
                          {item.label}
                        </span>
                        <span className="font-inter" style={{ display: 'block', marginTop: '2px', fontSize: '12px', color: '#888888' }}>
                          {item.note}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          </ul>

          {/* Right side: CTA + hamburger */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {/* CTA — desktop only via class, no conflicting inline display */}
            <a
              href={whatsappLink(consultationMessage())}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_cta_click', { placement: 'navbar' })}
              className="hidden lg:inline-flex font-space"
              style={{
                alignItems: 'center',
                gap: '8px',
                padding: scrolled ? '10px 22px' : '11px 26px',
                backgroundColor: WHATSAPP_GREEN,
                color: '#0A0A0A',
                fontSize: '12px',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                transition: 'all 0.3s ease',
                borderRadius: scrolled ? '20px' : '0',
              }}
            >
              <WhatsAppIcon size={15} />
              Chat on WhatsApp
            </a>

            {/* WhatsApp — phones/tablets, always visible next to the menu */}
            <a
              href={whatsappLink(consultationMessage())}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with us on WhatsApp"
              onClick={() => trackEvent('whatsapp_cta_click', { placement: 'navbar_mobile' })}
              className="lg:hidden inline-flex font-space"
              style={{
                alignItems: 'center', gap: '6px', padding: '9px 12px',
                backgroundColor: WHATSAPP_GREEN, color: '#0A0A0A',
                fontSize: '12px', fontWeight: 700, textDecoration: 'none',
              }}
            >
              <WhatsAppIcon size={16} />
              Chat
            </a>

            {/* Hamburger — mobile/tablet only, hidden lg+ */}
            <button
              className="lg:hidden flex flex-col items-center justify-center"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              style={{
                background: 'none',
                border: '1px solid rgba(197,160,89,0.2)',
                cursor: 'pointer',
                padding: '9px',
                width: '40px',
                height: '40px',
                gap: '5px',
                flexShrink: 0,
              }}
            >
              <span style={{
                display: 'block', width: '18px', height: '1.5px', backgroundColor: '#C5A059',
                transition: 'transform 0.3s ease',
                transform: menuOpen ? 'translateY(6.5px) rotate(45deg)' : 'none',
              }} />
              <span style={{
                display: 'block', width: '18px', height: '1.5px', backgroundColor: '#C5A059',
                transition: 'opacity 0.3s ease',
                opacity: menuOpen ? 0 : 1,
              }} />
              <span style={{
                display: 'block', width: '18px', height: '1.5px', backgroundColor: '#C5A059',
                transition: 'transform 0.3s ease',
                transform: menuOpen ? 'translateY(-6.5px) rotate(-45deg)' : 'none',
              }} />
            </button>
          </div>
        </nav>
      </div>

      {/* Full-screen mobile menu */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 190,
          backgroundColor: '#080808',
          display: 'flex',
          flexDirection: 'column',
          paddingTop: '100px',
          paddingLeft: 'clamp(32px, 8vw, 60px)',
          paddingRight: 'clamp(32px, 8vw, 60px)',
          paddingBottom: '48px',
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? 'auto' : 'none',
          transition: 'opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
          overflowY: 'auto',
        }}
      >
        <nav style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
          {allLinks.map((link, i) => {
            const isActive = pathname === link.href;
            return (
              <React.Fragment key={link.label}>
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-space"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: 'clamp(22px, 6vw, 36px)',
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  color: isActive ? '#C5A059' : '#EAEAEA',
                  textDecoration: 'none',
                  padding: '18px 0',
                  borderBottom: '1px solid rgba(197,160,89,0.08)',
                  transform: menuOpen ? 'translateX(0)' : 'translateX(-16px)',
                  transition: `transform 0.35s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.04}s, opacity 0.35s ease ${i * 0.04}s`,
                  opacity: menuOpen ? 1 : 0,
                }}
              >
                <span>{link.label}</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                  stroke={isActive ? '#C5A059' : 'rgba(197,160,89,0.25)'}
                  strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
              {link.href === '/research' && mobileCommunity}
              </React.Fragment>
            );
          })}
        </nav>

        <div style={{
          marginTop: '32px',
          transform: menuOpen ? 'translateY(0)' : 'translateY(16px)',
          transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1) 0.28s',
          opacity: menuOpen ? 1 : 0,
        }}>
          <a
            href={whatsappLink(consultationMessage())} target="_blank" rel="noopener noreferrer"
            onClick={() => { trackEvent('whatsapp_cta_click', { placement: 'mobile_menu' }); setMenuOpen(false); }}
            className="font-space"
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px',
              padding: '18px',
              backgroundColor: WHATSAPP_GREEN, color: '#0A0A0A',
              fontSize: '13px', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase',
              textDecoration: 'none',
            }}
          >
            <WhatsAppIcon size={18} />
            Chat with us on WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
