"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { WhatsAppIcon, WHATSAPP_GREEN } from '@/components/WhatsAppButton';
import { MobileNavSection, NavDropdown, type NavDropdownItem } from '@/components/NavDropdown';
import { consultationMessage, whatsappLink } from '@/config/site';
import { trackEvent } from '@/lib/analytics';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

/** Links in the Community dropdown (desktop) and the expandable Community section (mobile). */
const COMMUNITY_LINKS: NavDropdownItem[] = [
  { label: 'Researchers Hub', note: 'Our free WhatsApp research community', href: '/researchers-hub' },
  { label: 'Undergraduate Group', note: 'Final-year projects and dissertations', href: '/researchers-hub#undergraduate' },
  { label: 'Postgraduate Group', note: 'Masters and PhD research support', href: '/researchers-hub#postgraduate' },
  { label: 'Publishing & Co-Authors', note: 'Join a project or find collaborators', href: '/researchers-hub/publishing-collaboration' },
  { label: 'Job & Scholarship Alerts', note: 'Free alerts on Telegram', href: '/job-alerts', divider: true },
];

/** Services dropdown: one line for each kind of work, so visitors go straight to their own page. */
const SERVICES_LINKS: NavDropdownItem[] = [
  { label: 'All Services', note: 'Everything we offer', href: '/services' },
  { label: 'Prices', note: 'In naira, agreed before work starts', href: '/pricing' },
  { label: 'Academic Writing', note: 'BSc, B.Ed, HND, MSc, M.Ed and PhD', href: '/services/academic-writing' },
  { label: 'Data Analysis', note: 'Chapter 4, SPSS, Stata, R and more', href: '/services/data-analysis' },
  { label: 'Plagiarism & AI', note: 'Check it, understand it, fix it properly', href: '/services/plagiarism-and-ai' },
  { label: 'Journal Publication', note: 'Thesis to paper, journals and reviewers', href: '/services/journal-publication' },
  { label: 'Scholarship & Admission', note: 'SOPs, personal statements and essays', href: '/services/scholarship-and-admission' },
  { label: 'CV & Career', note: 'CV, cover letter and LinkedIn', href: '/services/cv-and-career' },
  { label: 'Business Writing', note: 'Plans, proposals, profiles and grants', href: '/services/business-writing' },
  { label: 'Not Sure? Tell Us Where You Are Stuck', note: 'Corrections, defence, Turnitin and more', href: '/help', divider: true },
];

const ABOUT_LINKS: NavDropdownItem[] = [
  { label: 'About Cee Writing', note: 'Who we are and how we work', href: '/about' },
  { label: 'Client Testimonials', note: 'Verified stories from real clients', href: '/testimonials' },
  { label: 'Share Your Testimonial', note: 'Worked with us? Tell others how it went', href: '/testimonials/share' },
  { label: 'FAQ', note: 'Prices, timelines and confidentiality', href: '/faq' },
  { label: 'Contact', note: 'WhatsApp, email and Telegram', href: '/contact', divider: true },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const communityActive = !!pathname && (pathname.startsWith('/researchers-hub') || pathname === '/job-alerts');
  const servicesActive = !!pathname && ['/services', '/help', '/pricing'].some((p) => pathname === p || pathname.startsWith(`${p}/`));
  const aboutActive = !!pathname && ['/about', '/testimonials', '/faq', '/contact'].some((p) => pathname === p || pathname.startsWith(`${p}/`));

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  const allLinks = [
    { label: 'Home', href: '/' },
    { label: 'Research', href: '/research' },
    { label: 'Tools', href: '/tools' },
    { label: 'Services', href: '/services' },
    { label: 'Knowledge Hub', href: '/blog' },
    { label: 'Resources', href: '/resources' },
    { label: 'Scholarship Check', href: '/scholarship-check' },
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
    <MobileNavSection id="mobile-community-menu" label="Community" items={COMMUNITY_LINKS} active={communityActive} menuOpen={menuOpen} onNavigate={() => setMenuOpen(false)} />
  );
  const mobileServices = (
    <MobileNavSection id="mobile-services-menu" label="Services" items={SERVICES_LINKS} active={servicesActive} menuOpen={menuOpen} onNavigate={() => setMenuOpen(false)} />
  );
  const mobileAbout = (
    <MobileNavSection id="mobile-about-menu" label="About" items={ABOUT_LINKS} active={aboutActive} menuOpen={menuOpen} onNavigate={() => setMenuOpen(false)} />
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
          aria-label="Main"
          style={{
            pointerEvents: 'auto',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
            maxWidth: '1440px',
            margin: '0 auto',
            height: scrolled ? '60px' : '88px',
            padding: scrolled ? '0 24px' : '0 clamp(24px, 4vw, 100px)',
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
          <Link href="/" aria-label="Cee Writing home" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', flexShrink: 0 }}>
            <Image
              src="/logo.png" alt=""
              width={36}
              height={36}
              priority
              style={{ borderRadius: '50%', objectFit: 'cover', transition: 'all 0.4s ease', width: scrolled ? 28 : 36, height: scrolled ? 28 : 36 }}
            />
            <span
              className="font-space inline lg:hidden xl:inline"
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
              margin: 0,
              padding: 0,
            }}
            className="hidden lg:flex gap-4 xl:gap-5 2xl:gap-7"
          >
            {desktopLinks.map((link) => {
              if (link.href === '/services') {
                return <NavDropdown key="services" id="services-menu" label="Services" items={SERVICES_LINKS} active={servicesActive} />;
              }
              const isActive = pathname === link.href || (link.href === '/blog' && pathname?.startsWith('/blog'));
              return (
                <li key={link.label} className={link.href === '/' ? 'hidden xl:block' : undefined} style={{ whiteSpace: 'nowrap' }}>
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
            <NavDropdown id="community-menu" label="Community" items={COMMUNITY_LINKS} active={communityActive} />
            <NavDropdown id="about-menu" label="About" items={ABOUT_LINKS} active={aboutActive} />
          </ul>

          {/* Right side: CTA + hamburger */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {/* CTA — desktop only via class, no conflicting inline display */}
            <a
              href={whatsappLink(consultationMessage())}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_cta_click', { placement: 'navbar' })}
              className="hidden lg:inline-flex font-space whitespace-nowrap"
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
              <span><span className="hidden xl:inline">Chat on </span>WhatsApp</span>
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
          // Hidden, not only transparent, so keyboards and screen readers skip a closed menu.
          visibility: menuOpen ? 'visible' : 'hidden',
          transition: 'opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.3s',
          overflowY: 'auto',
        }}
      >
        <nav aria-label="Menu" style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
          {allLinks.map((link, i) => {
            // The Services section opens into the full list, so it replaces the plain link.
            if (link.href === '/services') return <React.Fragment key={link.href}>{mobileServices}{mobileAbout}</React.Fragment>;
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
