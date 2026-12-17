'use client';

import { useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { festiveGreeting } from './season';

// Loaded only during the season, so after 2 January visitors do not download the decorations at all.
const FestiveDecor = dynamic(() => import('./FestiveDecor'), { ssr: false });

const CLOSED_KEY = 'cee-festive-closed';
const CHANGED = 'cee-festive-change';
const WORK_AREAS = /^\/(dashboard|admin|login|auth|writers)(\/|$)/;

// Checked in the browser every half minute: pages are cached, and some visitors leave a page open past midnight.
function subscribe(onChange: () => void) {
  const timer = window.setInterval(onChange, 30_000);
  window.addEventListener(CHANGED, onChange);
  return () => { window.clearInterval(timer); window.removeEventListener(CHANGED, onChange); };
}

let closed = false;
function currentGreeting(): string | null {
  try { closed = closed || sessionStorage.getItem(CLOSED_KEY) === '1'; } catch { /* storage blocked */ }
  return closed ? null : festiveGreeting(Date.now());
}

function close() {
  closed = true;
  try { sessionStorage.setItem(CLOSED_KEY, '1'); } catch { /* storage blocked */ }
  window.dispatchEvent(new Event(CHANGED));
}

export default function FestiveGate() {
  const pathname = usePathname();
  const greeting = useSyncExternalStore(subscribe, currentGreeting, () => null);
  if (!greeting || WORK_AREAS.test(pathname ?? '')) return null;
  return <FestiveDecor greeting={greeting} home={pathname === '/'} onClose={close} />;
}
