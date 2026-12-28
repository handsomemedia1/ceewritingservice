'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export type NavDropdownItem = { label: string; note: string; href: string; divider?: boolean };

/** Desktop navbar dropdown: opens on hover or click, closes on Escape, outside click or navigation. */
export function NavDropdown({ id, label, items, active }: { id: string; label: string; items: NavDropdownItem[]; active: boolean }) {
  const [open, setOpen] = useState(false);
  // A long list in one column falls off the bottom of a small laptop screen.
  const wide = items.length > 6;
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const ref = useRef<HTMLLIElement>(null);
  const pathname = usePathname();

  const openNow = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(true);
  };
  // A short delay lets the pointer cross the gap between the button and the panel.
  const closeSoon = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(false), 150);
  };

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    const onClick = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [open]);

  return (
    <li ref={ref} style={{ position: 'relative' }} onMouseEnter={openNow} onMouseLeave={closeSoon}>
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={id}
        onClick={(e) => {
          // Hovering already opened it, so a mouse or tap click keeps it open.
          // Keyboard activation (detail === 0) toggles.
          if (e.detail === 0) setOpen((o) => !o);
          else openNow();
        }}
        className="font-space"
        style={{
          display: 'flex', alignItems: 'center', gap: '6px', background: 'none', border: 'none', padding: '8px 0', cursor: 'pointer',
          fontSize: '12px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase',
          color: open ? '#EAEAEA' : active ? '#C5A059' : '#888888', transition: 'color 0.2s ease',
        }}
      >
        {label}
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
          style={{ transition: 'transform 0.2s ease', transform: open ? 'rotate(180deg)' : 'none' }}>
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      <div
        id={id}
        style={{
          position: 'absolute', top: '100%', ...(wide ? { left: '-120px', width: '600px' } : { right: '-24px', width: '320px' }), paddingTop: '14px',
          opacity: open ? 1 : 0, visibility: open ? 'visible' : 'hidden',
          transform: open ? 'translateY(0)' : 'translateY(-6px)',
          transition: 'opacity 0.2s ease, transform 0.2s ease, visibility 0.2s',
        }}
      >
        <ul style={{ ...(wide ? { display: 'grid', gridTemplateColumns: '1fr 1fr' } : {}), listStyle: 'none', margin: 0, padding: '8px', backgroundColor: 'rgba(14, 14, 14, 0.98)', border: '1px solid rgba(197, 160, 89, 0.2)', borderRadius: '16px', boxShadow: '0 16px 48px rgba(0,0,0,0.5)' }}>
          {items.map((item, index) => (
            <li key={item.href} style={item.divider ? { gridColumn: '1 / -1', borderTop: '1px solid rgba(197,160,89,0.1)', marginTop: '6px', paddingTop: '6px' } : undefined}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 transition-colors hover:bg-[rgba(197,160,89,0.08)] focus-visible:bg-[rgba(197,160,89,0.08)] focus-visible:outline-none"
                style={{ textDecoration: 'none' }}
                tabIndex={open ? 0 : -1}
              >
                <span className="font-space" style={{ display: 'block', fontSize: '14px', fontWeight: 700, color: index === 0 ? '#C5A059' : '#EAEAEA' }}>{item.label}</span>
                <span className="font-inter" style={{ display: 'block', marginTop: '2px', fontSize: '12px', color: '#888888' }}>{item.note}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

/** Collapsible section in the full-screen mobile menu. */
export function MobileNavSection({ id, label, items, active, menuOpen, onNavigate }: {
  id: string; label: string; items: NavDropdownItem[]; active: boolean; menuOpen: boolean; onNavigate: () => void;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return (
    <div style={{
      borderBottom: '1px solid rgba(197,160,89,0.08)',
      transform: menuOpen ? 'translateX(0)' : 'translateX(-16px)',
      opacity: menuOpen ? 1 : 0,
      transition: 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1) 0.08s, opacity 0.35s ease 0.08s',
    }}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="font-space"
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', background: 'none', border: 'none', cursor: 'pointer',
          padding: '18px 0', fontSize: 'clamp(22px, 6vw, 36px)', fontWeight: 700, letterSpacing: '-0.02em',
          color: active ? '#C5A059' : '#EAEAEA', textAlign: 'left',
        }}
      >
        <span>{label}</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C5A059" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
          style={{ transition: 'transform 0.2s ease', transform: open ? 'rotate(180deg)' : 'none' }}>
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      {open && (
        <ul id={id} style={{ listStyle: 'none', margin: 0, padding: '0 0 16px 16px', borderLeft: '1px solid rgba(197,160,89,0.2)' }}>
          {items.map((item) => (
            <li key={item.href}>
              <Link href={item.href} onClick={onNavigate} style={{ display: 'block', padding: '12px 0', textDecoration: 'none' }}>
                <span className="font-space" style={{ display: 'block', fontSize: '18px', fontWeight: 700, color: pathname === item.href ? '#C5A059' : '#EAEAEA' }}>{item.label}</span>
                <span className="font-inter" style={{ display: 'block', fontSize: '13px', color: '#888888', marginTop: '2px' }}>{item.note}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
