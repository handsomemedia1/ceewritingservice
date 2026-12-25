'use client';

import { useEffect, useRef } from 'react';
import { FESTIVE_MESSAGES, type FestiveMessageId } from './season';
import './festiveMessage.css';

const TREE_LIGHTS: [number, number, string][] = [
  [200, 72, '#FFCB6B'], [184, 92, '#E05248'], [214, 98, '#FFF1CE'], [170, 122, '#FFCB6B'], [200, 118, '#E05248'],
  [230, 126, '#FFCB6B'], [158, 156, '#FFF1CE'], [186, 150, '#FFCB6B'], [216, 158, '#E05248'], [244, 154, '#FFF1CE'],
];
const SNOW: [number, number, number][] = [
  [30, 40, 1.6], [66, 92, 1.2], [94, 28, 2], [118, 70, 1.3], [140, 34, 1.1], [262, 40, 1.8], [288, 84, 1.2], [318, 30, 1.4], [346, 66, 2], [376, 108, 1.3],
];

/** Christmas Day: a lit tree outside a warm house on a snowy night. */
function TreeArt() {
  return (
    <svg viewBox="0 0 400 210" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <radialGradient id="fm-glow" cx="50%" cy="38%" r="60%">
          <stop offset="0" stopColor="#F3D58E" stopOpacity="0.42" />
          <stop offset="1" stopColor="#F3D58E" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="210" fill="url(#fm-glow)" />
      {SNOW.map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill="#F4F1E8" opacity="0.75" />)}
      <path d="M0 176Q90 146 200 172T400 160V210H0Z" fill="#CFE0D6" />
      <g transform="translate(-16 0)">
        <rect x="288" y="128" width="66" height="44" fill="#6E1F1B" />
        <path d="M280 130L321 98L362 130Z" fill="#F4F1E8" />
        <rect x="298" y="138" width="16" height="16" fill="#FFCB6B" />
        <rect x="326" y="138" width="16" height="34" fill="#3A0F0D" />
        <path d="M306 138V154M298 146H314" stroke="#6E1F1B" strokeWidth="1.6" />
      </g>
      <rect x="193" y="168" width="14" height="18" fill="#4B321A" />
      <path d="M200 48L232 104H168Z" fill="#2F8257" />
      <path d="M200 74L244 138H156Z" fill="#277049" />
      <path d="M200 102L258 172H142Z" fill="#1F5E3D" />
      <path className="fm-star" d="M200 28L205 41L219 42L208 51L212 64L200 56L188 64L192 51L181 42L195 41Z" fill="#FFD98A" />
      {TREE_LIGHTS.map(([x, y, fill], i) => (
        <circle key={`${x}-${y}`} className="fm-light" cx={x} cy={y} r="3.6" fill={fill} style={{ animationDelay: `${i * -0.37}s` }} />
      ))}
      <path d="M0 190Q120 168 236 188T400 182V210H0Z" fill="#F4F1E8" />
    </svg>
  );
}

/** Boxing Day: a tied parcel whose lid lifts off. */
function ParcelArt() {
  return (
    <svg viewBox="0 0 400 210" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <ellipse cx="200" cy="196" rx="112" ry="8" fill="#6B4320" opacity="0.28" />
      <g className="fm-spark" fill="#A3231F">
        <circle cx="150" cy="62" r="4" /><circle cx="252" cy="48" r="5" /><circle cx="204" cy="30" r="3.5" />
      </g>
      <g className="fm-spark fm-spark-late" fill="#1F5E3D">
        <path d="M176 28l3 8 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" /><path d="M236 72l3 8 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" />
      </g>
      <rect x="120" y="116" width="160" height="78" rx="3" fill="#8C5A2B" />
      <rect x="120" y="116" width="160" height="12" fill="#5D3917" />
      <rect x="188" y="116" width="24" height="78" fill="#A3231F" />
      <g className="fm-lid">
        <rect x="110" y="92" width="180" height="26" rx="3" fill="#A56C36" />
        <rect x="188" y="92" width="24" height="26" fill="#C0302A" />
        <path d="M200 92C176 58 142 66 150 82C156 94 182 94 200 92Z" fill="#C0302A" />
        <path d="M200 92C224 58 258 66 250 82C244 94 218 94 200 92Z" fill="#A3231F" />
        <circle cx="200" cy="90" r="8" fill="#E05248" />
      </g>
    </svg>
  );
}

const RAYS = Array.from({ length: 12 }, (_, i) => i * 30);
function Firework({ x, y, size, color, delay }: { x: number; y: number; size: number; color: string; delay: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="fm-firework" style={{ animationDelay: `${delay}s` }}>
        {RAYS.map((deg) => (
          <g key={deg} transform={`rotate(${deg})`}>
            <path d={`M0 ${-size * 0.35}V${-size}`} stroke={color} strokeWidth="2" strokeLinecap="round" />
            <circle cy={-size - 6} r="1.8" fill={color} />
          </g>
        ))}
      </g>
    </g>
  );
}

/** New Year: fireworks over a city, with the last digit of the year turning from 6 to 7. */
function FireworksArt() {
  return (
    <div className="fm-year-art" aria-hidden="true">
      <svg viewBox="0 0 640 260" preserveAspectRatio="xMidYMax slice">
        <Firework x={110} y={86} size={46} color="#FFD98A" delay={0} />
        <Firework x={320} y={62} size={38} color="#7FB2FF" delay={-0.9} />
        <Firework x={530} y={92} size={50} color="#FF9C8A" delay={-1.8} />
        <Firework x={222} y={120} size={26} color="#C9B8FF" delay={-2.4} />
        <Firework x={430} y={128} size={24} color="#FFD98A" delay={-1.3} />
        <path d="M0 260V222H34V204H62V226H92V190H128V214H150V178H160V166H168V178H178V218H214V200H250V228H286V196H318V212H346V182H384V220H418V204H452V226H480V186H516V210H548V196H580V224H612V208H640V260Z" fill="#050A18" />
        <path d="M44 214h6v5h-6zM104 202h6v5h-6zM114 216h6v5h-6zM160 194h6v5h-6zM228 210h6v5h-6zM300 206h6v5h-6zM358 194h6v5h-6zM368 210h6v5h-6zM432 214h6v5h-6zM494 198h6v5h-6zM560 206h6v5h-6zM592 232h6v5h-6z" fill="#FFD98A" opacity="0.8" />
      </svg>
      <p className="fm-year font-space">
        202<span className="fm-roll"><span><b>6</b><b>7</b></span></span>
      </p>
    </div>
  );
}

const ART = { tree: TreeArt, parcel: ParcelArt, fireworks: FireworksArt };

export default function FestiveMessage({ id, onClose }: { id: FestiveMessageId; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const message = FESTIVE_MESSAGES[id];
  const Art = ART[message.design];

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    // The browser's own dialog keeps keyboard focus inside the card and closes on Escape.
    if (!dialog.open) dialog.showModal();
    const root = document.documentElement;
    const before = root.style.overflow;
    root.style.overflow = 'hidden';
    return () => { root.style.overflow = before; };
  }, []);

  return (
    <dialog
      ref={ref}
      className={`fm fm-${message.design}`}
      aria-labelledby="fm-title"
      aria-describedby="fm-body"
      data-lenis-prevent
      onClose={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
    >
      <div className="fm-card">
        <div className="fm-art"><Art /></div>
        <div className="fm-text">
          <p className="fm-eyebrow font-space">{message.eyebrow}</p>
          <h2 id="fm-title" className="font-space">{message.title}</h2>
          <p id="fm-body">{message.body}</p>
          <p className="fm-sign">From all of us at Cee Writing</p>
          <button type="button" className="fm-button font-space" autoFocus onClick={() => ref.current?.close()}>
            {message.button}
          </button>
        </div>
      </div>
    </dialog>
  );
}
