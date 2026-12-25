'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import FestiveSnow, { dispatchFestiveBurst } from './FestiveSnow';
import { playBellNote, playCrackerPop, playGiftChime } from './festiveAudio';
import { CRACKER_FORTUNES, NEW_YEAR_FORTUNES, rankForGifts } from './season';
import './festive.css';

type LightMode = 'gold' | 'merry' | 'chase';
type DroppingGift = { id: number; leftPct: number; delayMs: number; fortuneIdx: number };

const SWAGS = Array.from({ length: 16 }, (_, i) => i);
const BULBS = [
  [18, 12],
  [50, 23],
  [82, 28],
  [114, 28],
  [146, 23],
  [178, 12],
];

const LIGHT_LABELS: Record<LightMode, string> = {
  gold: 'Gold',
  merry: 'Merry',
  chase: 'Chase',
};

const MERRY_COLORS = ['#E05248', '#38A169', '#FFCB6B', '#FFF1CE', '#E05248', '#FFCB6B'];
const SCORE_KEY = 'cee-festive-gifts';

function readSavedScore(): number {
  try {
    const raw = Number(sessionStorage.getItem(SCORE_KEY));
    return Number.isFinite(raw) && raw > 0 ? Math.floor(raw) : 0;
  } catch {
    return 0;
  }
}

function saveScore(value: number) {
  try {
    sessionStorage.setItem(SCORE_KEY, String(value));
  } catch {
    // storage blocked
  }
}

/** One interactive hanging bauble on a thread. */
function Bauble({
  id,
  label,
  light,
  mid,
  dark,
  size,
  thread,
  left,
  jiggleTick,
  onTap,
}: {
  id: string;
  label: string;
  light: string;
  mid: string;
  dark: string;
  size: number;
  thread: number;
  left: string;
  jiggleTick: number;
  onTap: (e: React.MouseEvent<HTMLButtonElement>) => void;
}) {
  return (
    <button
      type="button"
      onClick={onTap}
      aria-label={label}
      className={`festive-hang festive-bauble-btn${jiggleTick > 0 ? ' is-jiggling' : ''}`}
      key={`${id}-${jiggleTick}`}
      style={{ left, animationDelay: jiggleTick > 0 ? '0s' : `-${thread % 5}s` }}
    >
      <span className="festive-thread" style={{ height: thread }} />
      <svg width={size} height={size * 1.14} viewBox="0 0 100 114" style={{ display: 'block' }}>
        <defs>
          <radialGradient id={id} cx="34%" cy="30%" r="78%">
            <stop offset="0" stopColor={light} />
            <stop offset="0.42" stopColor={mid} />
            <stop offset="1" stopColor={dark} />
          </radialGradient>
        </defs>
        <circle cx="50" cy="5" r="4" fill="none" stroke="#E7CB8E" strokeWidth="2" />
        <rect x="40" y="9" width="20" height="10" rx="2" fill="#C5A059" />
        <circle cx="50" cy="65" r="47" fill={`url(#${id})`} />
        <path d="M5 58Q50 78 95 58M4 70Q50 90 96 70" fill="none" stroke="#F3DDAA" strokeOpacity="0.55" strokeWidth="1.6" />
        <ellipse cx="33" cy="42" rx="11" ry="7" fill="#fff" opacity="0.5" transform="rotate(-32 33 42)" />
      </svg>
    </button>
  );
}

type Props = {
  greeting: string;
  /** From 1 January: no Santa, and the wording moves on from Christmas. */
  newYear: boolean;
  home: boolean;
  onClose: () => void;
  /** Present only on days that have a greeting card. */
  onReadMessage?: () => void;
};

export default function FestiveDecor({ greeting, newYear, home, onClose, onReadMessage }: Props) {
  const fortunes = newYear ? NEW_YEAR_FORTUNES : CRACKER_FORTUNES;
  const [panelOpen, setPanelOpen] = useState(false);
  const [muted, setMuted] = useState(false);
  const [lightMode, setLightMode] = useState<LightMode>('gold');
  const [giftsCaught, setGiftsCaught] = useState<number>(() => readSavedScore());
  const [fortuneIdx, setFortuneIdx] = useState<number | null>(null);
  const [crackerSnaps, setCrackerSnaps] = useState(0);
  const [blizzardUntil, setBlizzardUntil] = useState(0);
  const [inBlizzard, setInBlizzard] = useState(false);
  const [sleighRunId, setSleighRunId] = useState(0);
  const [gifts, setGifts] = useState<DroppingGift[]>([]);
  const [jiggles, setJiggles] = useState<[number, number, number]>([0, 0, 0]);
  const noteStepRef = useRef(0);
  const nextGiftIdRef = useRef(1);

  const launchSleigh = useCallback(() => {
    setSleighRunId((prev) => prev + 1);
    const firstId = nextGiftIdRef.current++;
    const secondId = nextGiftIdRef.current++;
    const newGifts: DroppingGift[] = [
      { id: firstId, leftPct: 22 + Math.floor(Math.random() * 24), delayMs: 900, fortuneIdx: Math.floor(Math.random() * CRACKER_FORTUNES.length) },
      { id: secondId, leftPct: 58 + Math.floor(Math.random() * 24), delayMs: 2100, fortuneIdx: Math.floor(Math.random() * CRACKER_FORTUNES.length) },
    ];
    setGifts((prev) => [...prev.slice(-2), ...newGifts]);
    window.setTimeout(() => {
      setGifts((prev) => prev.filter((g) => g.id !== firstId && g.id !== secondId));
    }, 9500);
  }, []);

  // Occasional surprise sleigh flyby on Home if reduced-motion is off
  useEffect(() => {
    if (!home || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const firstFlight = window.setTimeout(() => {
      if (!document.hidden) launchSleigh();
    }, 12000);
    const repeatFlight = window.setInterval(() => {
      if (!document.hidden) launchSleigh();
    }, 48000);
    return () => {
      window.clearTimeout(firstFlight);
      window.clearInterval(repeatFlight);
    };
  }, [home, launchSleigh]);

  // Clear blizzard badge smoothly after duration
  useEffect(() => {
    if (!inBlizzard) return;
    const t = window.setTimeout(() => {
      setInBlizzard(false);
      setBlizzardUntil(0);
    }, 4580);
    return () => window.clearTimeout(t);
  }, [inBlizzard, blizzardUntil]);

  const bumpBell = () => {
    playBellNote(noteStepRef.current, muted);
    noteStepRef.current += 1;
  };

  const handleGarlandClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    dispatchFestiveBurst(e.clientX, e.clientY, 18, 'festive');
    bumpBell();
    setLightMode((prev) => (prev === 'gold' ? 'merry' : prev === 'merry' ? 'chase' : 'gold'));
  };

  const handleBaubleTap = (idx: 0 | 1 | 2, e: React.MouseEvent<HTMLButtonElement>) => {
    dispatchFestiveBurst(e.clientX, e.clientY, 24, idx === 0 ? 'gold' : 'festive');
    bumpBell();
    setJiggles((prev) => {
      const next: [number, number, number] = [...prev];
      next[idx] += 1;
      return next;
    });
  };

  const catchGift = (gift: DroppingGift | null, e: React.MouseEvent<HTMLButtonElement>) => {
    dispatchFestiveBurst(e.clientX, e.clientY, 28, 'festive');
    playGiftChime(muted);
    const nextScore = giftsCaught + 1;
    setGiftsCaught(nextScore);
    saveScore(nextScore);
    if (gift) {
      setGifts((prev) => prev.filter((item) => item.id !== gift.id));
      setFortuneIdx(gift.fortuneIdx);
    } else {
      setFortuneIdx((prev) => ((prev ?? -1) + 1) % CRACKER_FORTUNES.length);
    }
    setPanelOpen(true);
  };

  const snapCracker = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    dispatchFestiveBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 32, 'festive');
    playCrackerPop(muted);
    setCrackerSnaps((c) => c + 1);
    setFortuneIdx((prev) => {
      const next = prev === null ? Math.floor(Math.random() * CRACKER_FORTUNES.length) : (prev + 1) % CRACKER_FORTUNES.length;
      return next;
    });
  };

  const triggerBlizzard = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    dispatchFestiveBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 20, 'gold');
    bumpBell();
    setBlizzardUntil(Date.now() + 4500);
    setInBlizzard(true);
  };

  const triggerSantaNow = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    dispatchFestiveBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 20, 'gold');
    bumpBell();
    launchSleigh();
  };

  return (
    <div className={`festive festive-mode-${lightMode}${home ? ' festive-home' : ''}`}>
      <FestiveSnow home={home} blizzardUntil={blizzardUntil} />

      {/* Clickable top fairy lights garland */}
      <button
        type="button"
        onClick={handleGarlandClick}
        className="festive-garland festive-garland-btn"
        title="Click fairy lights to change their style"
        aria-label={`Switch fairy lights style (currently ${LIGHT_LABELS[lightMode]})`}
      >
        {SWAGS.map((s) => (
          <svg key={s} viewBox="0 0 196 44" aria-hidden="true">
            <path d="M0 2Q98 52 196 2" fill="none" stroke="#6B5630" strokeWidth="1.4" />
            {BULBS.map(([x, y], i) => {
              const fill =
                lightMode === 'gold'
                  ? i % 3 === 1
                    ? '#FFF1CE'
                    : '#FFCB6B'
                  : MERRY_COLORS[i % MERRY_COLORS.length];
              return (
                <g key={x} className="festive-bulb" style={{ animationDelay: `${((s * 6 + i) % 5) * -0.85}s` }}>
                  <circle cx={x} cy={y + 4} r="10" fill={fill} opacity="0.22" />
                  <circle cx={x} cy={y + 4} r="3.6" fill={fill} />
                </g>
              );
            })}
          </svg>
        ))}
      </button>

      {/* Gold Santa Sleigh flyby */}
      {sleighRunId > 0 && !newYear && (
        <button
          key={`sleigh-${sleighRunId}`}
          type="button"
          onClick={(e) => catchGift(null, e)}
          className="festive-sleigh"
          aria-label="Catch Santa's sleigh for a bonus Christmas gift"
          title="Click Santa's sleigh!"
        >
          <svg width="112" height="36" viewBox="0 0 112 36" aria-hidden="true">
            <path d="M10 26h28c4 0 7-3 8-7l2-7h-6l-2 6H18l-3-7h-5v11c-2 0-4 2-4 4h4z" fill="#C5A059" />
            <path d="M6 31c12 3 28 3 38-2" fill="none" stroke="#FFEBB8" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="24" cy="11" r="4.5" fill="#D94A3E" />
            <circle cx="24" cy="7" r="2.2" fill="#FFFFFF" />
            <path d="M46 21c14-1 28-4 42-6" fill="none" stroke="#C5A059" strokeWidth="1" strokeDasharray="3 3" />
            {/* Reindeer silhouette */}
            <path d="M84 22l5-6 4 2 4-4v5l4 1-3 3-1 6h-3l1-4h-6l-2 4h-3l2-5-2-2z" fill="#E7CB8E" />
            <circle cx="101" cy="19" r="2" fill="#E05248" />
          </svg>
        </button>
      )}

      {/* Parachuting clickable Christmas gifts */}
      {gifts.map((gift) => (
        <button
          key={gift.id}
          type="button"
          onClick={(e) => catchGift(gift, e)}
          className="festive-gift"
          style={{ left: `${gift.leftPct}%`, animationDelay: `${gift.delayMs}ms` }}
          aria-label="Catch falling present"
          title="Tap to unwrap gift!"
        >
          <svg width="36" height="44" viewBox="0 0 36 44" aria-hidden="true">
            <path d="M6 12Q18 0 30 12" fill="#C5A059" fillOpacity="0.28" stroke="#E7CB8E" strokeWidth="1.4" />
            <path d="M8 12l10 10M28 12L18 22" stroke="#999999" strokeWidth="1" />
            <rect x="8" y="21" width="20" height="18" rx="3" fill="#A3231F" stroke="#E7CB8E" strokeWidth="1.3" />
            <rect x="16" y="21" width="4" height="18" fill="#C5A059" />
            <rect x="8" y="28" width="20" height="4" fill="#C5A059" />
            <path d="M18 21c-3-4-7-1-4 0h8c3-1-1-4-4 0z" fill="#FFEBB8" />
          </svg>
        </button>
      ))}

      {/* Clickable swinging baubles (desktop Hero) */}
      {home && (
        <div className="festive-ornaments">
          <Bauble id="fb1" label="Ring gold bauble" light="#FFEBB8" mid="#C5A059" dark="#5E4517" size={58} thread={96} left="0%" jiggleTick={jiggles[0]} onTap={(e) => handleBaubleTap(0, e)} />
          <Bauble id="fb2" label="Ring crimson bauble" light="#F08A80" mid="#A3231F" dark="#3F0909" size={76} thread={188} left="30%" jiggleTick={jiggles[1]} onTap={(e) => handleBaubleTap(1, e)} />
          <Bauble id="fb3" label="Ring emerald bauble" light="#8FCBA4" mid="#1F6B45" dark="#07291A" size={50} thread={58} left="70%" jiggleTick={jiggles[2]} onTap={(e) => handleBaubleTap(2, e)} />
        </div>
      )}

      {/* Interactive Festive Pill + Expandable Shenanigans Box */}
      <div className="festive-hub">
        <div className="festive-tag font-space" role="region" aria-label="Holiday shenanigans controls">
          <button
            type="button"
            className="festive-pill-toggle"
            onClick={() => {
              bumpBell();
              setPanelOpen((o) => !o);
            }}
            aria-expanded={panelOpen}
            aria-controls="festive-shenanigans-panel"
          >
            <span aria-hidden="true">{newYear ? '🎆' : '🎄'}</span>
            <span><strong>{greeting}</strong></span>
            <span className="festive-gift-badge" aria-label={`${giftsCaught} gifts caught`}>🎁 {giftsCaught}</span>
            <span className="festive-play-chip">{panelOpen ? 'Close' : 'Play'}</span>
          </button>

          <button
            type="button"
            className="festive-icon-btn"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? 'Unmute festive chimes' : 'Mute festive chimes'}
            title={muted ? 'Unmute chimes' : 'Mute chimes'}
          >
            {muted ? '🔇' : '🔔'}
          </button>

          <button
            type="button"
            className="festive-icon-btn"
            onClick={onClose}
            aria-label="Hide the festive decorations"
            title="Hide decorations"
          >
            <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
              <path d="M1 1l8 8M9 1L1 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {panelOpen && (
          <div id="festive-shenanigans-panel" className="festive-panel font-sans" role="dialog" aria-label="Holiday Shenanigans">
            <div className="festive-panel-head">
              <span className="font-space festive-panel-eyebrow">Cee Writing · Holiday Shenanigans</span>
              <span className="festive-rank">{rankForGifts(giftsCaught, newYear)}</span>
            </div>

            {onReadMessage && (
              <button type="button" onClick={() => { setPanelOpen(false); onReadMessage(); }} className="festive-message-btn">
                💌 Read our message to you
              </button>
            )}

            <button
              type="button"
              onClick={snapCracker}
              className={`festive-cracker-btn${crackerSnaps > 0 ? ' is-snapped' : ''}`}
            >
              <span>🧨 {crackerSnaps > 0 ? 'Snap Another Cracker' : newYear ? 'Pull New Year Cracker' : 'Pull Christmas Cracker'}</span>
            </button>

            {fortuneIdx !== null && (
              <p className="festive-fortune" role="status">
                “{fortunes[fortuneIdx]}”
              </p>
            )}

            <div className="festive-actions-grid">
              <button type="button" onClick={triggerBlizzard} className="festive-action-btn">
                {inBlizzard ? '❄️ Snowing!' : '❄️ Blizzard'}
              </button>
              <button type="button" onClick={triggerSantaNow} className="festive-action-btn">
                {newYear ? '🎁 Drop Gifts' : '🛷 Fly Santa'}
              </button>
              <button type="button" onClick={handleGarlandClick} className="festive-action-btn">
                💡 {LIGHT_LABELS[lightMode]}
              </button>
            </div>

            <div className="festive-panel-foot">
              <span>Tip: Tap hanging baubles or catch falling gifts!</span>
              <Link href="/blog" onClick={() => setPanelOpen(false)}>Read Blog →</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
