'use client';

import FestiveSnow from './FestiveSnow';
import './festive.css';

const SWAGS = Array.from({ length: 16 }, (_, i) => i);
const BULBS = [[18, 12], [50, 23], [82, 28], [114, 28], [146, 23], [178, 12]];

/** One hanging bauble on a thread. The gradient ids are unique per bauble. */
function Bauble({ id, light, mid, dark, size, thread, left }: { id: string; light: string; mid: string; dark: string; size: number; thread: number; left: string }) {
  return (
    <div className="festive-hang" style={{ left, animationDelay: `-${thread % 5}s` }}>
      <span className="festive-thread" style={{ height: thread }} />
      <svg width={size} height={size * 1.14} viewBox="0 0 100 114" style={{ display: 'block' }}>
        <defs>
          <radialGradient id={id} cx="34%" cy="30%" r="78%">
            <stop offset="0" stopColor={light} /><stop offset="0.42" stopColor={mid} /><stop offset="1" stopColor={dark} />
          </radialGradient>
        </defs>
        <circle cx="50" cy="5" r="4" fill="none" stroke="#E7CB8E" strokeWidth="2" />
        <rect x="40" y="9" width="20" height="10" rx="2" fill="#C5A059" />
        <circle cx="50" cy="65" r="47" fill={`url(#${id})`} />
        <path d="M5 58Q50 78 95 58M4 70Q50 90 96 70" fill="none" stroke="#F3DDAA" strokeOpacity="0.55" strokeWidth="1.6" />
        <ellipse cx="33" cy="42" rx="11" ry="7" fill="#fff" opacity="0.5" transform="rotate(-32 33 42)" />
      </svg>
    </div>
  );
}

export default function FestiveDecor({ greeting, home, onClose }: { greeting: string; home: boolean; onClose: () => void }) {
  return (
    <div className={`festive${home ? ' festive-home' : ''}`}>
      <div className="festive-garland" aria-hidden="true">
        {SWAGS.map((s) => (
          <svg key={s} viewBox="0 0 196 44">
            <path d="M0 2Q98 52 196 2" fill="none" stroke="#6B5630" strokeWidth="1.4" />
            {BULBS.map(([x, y], i) => (
              <g key={x} className="festive-bulb" style={{ animationDelay: `${((s * 6 + i) % 5) * -0.9}s` }}>
                <circle cx={x} cy={y + 4} r="9" fill="#FFC861" opacity="0.16" />
                <circle cx={x} cy={y + 4} r="3.4" fill={i % 3 === 1 ? '#FFF1CE' : '#FFCB6B'} />
              </g>
            ))}
          </svg>
        ))}
      </div>

      {home && (
        <>
          <FestiveSnow />
          <div className="festive-ornaments" aria-hidden="true">
            <Bauble id="fb1" light="#FFEBB8" mid="#C5A059" dark="#5E4517" size={58} thread={96} left="0%" />
            <Bauble id="fb2" light="#F08A80" mid="#A3231F" dark="#3F0909" size={76} thread={188} left="30%" />
            <Bauble id="fb3" light="#8FCBA4" mid="#1F6B45" dark="#07291A" size={50} thread={58} left="70%" />
          </div>
          <div className="festive-tag font-space" role="note">
            <span><strong>{greeting}</strong> from Cee Writing</span>
            <button type="button" onClick={onClose} aria-label="Hide the festive decorations">
              <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 1l8 8M9 1L1 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
            </button>
          </div>
        </>
      )}
    </div>
  );
}
