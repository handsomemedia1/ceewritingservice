'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { festiveGreeting, festiveMessageId, isNewYear, type FestiveMessageId } from './season';

// Loaded only during the season, so after 7 January visitors do not download the decorations at all.
const FestiveDecor = dynamic(() => import('./FestiveDecor'), { ssr: false });
const FestiveMessage = dynamic(() => import('./FestiveMessage'), { ssr: false });

const CLOSED_KEY = 'cee-festive-closed';
const SEEN_KEY = 'cee-festive-message-seen';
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

const currentMessage = () => festiveMessageId(Date.now());
const currentNewYear = () => isNewYear(Date.now());

let seen: string | null = null;
function seenMessage(): string | null {
  try { seen = sessionStorage.getItem(SEEN_KEY) ?? seen; } catch { /* storage blocked */ }
  return seen;
}

function markSeen(id: FestiveMessageId) {
  seen = id;
  try { sessionStorage.setItem(SEEN_KEY, id); } catch { /* storage blocked */ }
  window.dispatchEvent(new Event(CHANGED));
}

export default function FestiveGate() {
  const pathname = usePathname();
  const greeting = useSyncExternalStore(subscribe, currentGreeting, () => null);
  const messageId = useSyncExternalStore(subscribe, currentMessage, () => null);
  const newYear = useSyncExternalStore(subscribe, currentNewYear, () => false);
  const seenId = useSyncExternalStore(subscribe, seenMessage, () => null);
  const [reopened, setReopened] = useState(false);
  // The page itself comes first: decorations wait until it has loaded and the browser is free.
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    let timer = 0;
    const wait = () => { timer = window.setTimeout(() => setSettled(true), 2500); };
    if (document.readyState === 'complete') wait();
    else window.addEventListener('load', wait, { once: true });
    return () => { window.clearTimeout(timer); window.removeEventListener('load', wait); };
  }, []);
  if (!settled || WORK_AREAS.test(pathname ?? '')) return null;

  const home = pathname === '/';
  // Opens by itself once per visit, on the home page only: a card over an article would block readers coming from Google.
  const showMessage = messageId !== null && (reopened || (home && seenId !== messageId));
  return (
    <>
      {greeting && (
        <FestiveDecor
          greeting={greeting}
          newYear={newYear}
          home={home}
          onClose={close}
          onReadMessage={messageId ? () => setReopened(true) : undefined}
        />
      )}
      {showMessage && (
        <FestiveMessage key={messageId} id={messageId} onClose={() => { setReopened(false); markSeen(messageId); }} />
      )}
    </>
  );
}
