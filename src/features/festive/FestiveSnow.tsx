'use client';

import { useEffect, useRef } from 'react';

type Flake = { x: number; y: number; r: number; speed: number; drift: number; phase: number; gold: boolean; stormOnly?: boolean };
type Glint = { x: number; y: number; size: number; born: number };
type Particle = { x: number; y: number; vx: number; vy: number; r: number; color: string; born: number; life: number };

export const FESTIVE_BURST_EVENT = 'cee-festive-burst';
const GLINT_LIFE = 1500;
const PALETTES = {
  festive: ['#C5A059', '#FFEBB8', '#D94A3E', '#3EA86D', '#FFFFFF'],
  gold: ['#C5A059', '#FFEBB8', '#E7CB8E', '#FFFFFF'],
};

export function dispatchFestiveBurst(x: number, y: number, count = 22, palette: 'festive' | 'gold' = 'festive') {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(FESTIVE_BURST_EVENT, { detail: { x, y, count, palette } }));
}

/** Interactive snow, blizzard gusts, and celebratory sparkle bursts across the viewport. */
export default function FestiveSnow({ home, blizzardUntil }: { home: boolean; blizzardUntil: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const homeRef = useRef(home);
  const blizzardRef = useRef(blizzardUntil);

  useEffect(() => {
    homeRef.current = home;
    blizzardRef.current = blizzardUntil;
  }, [home, blizzardUntil]);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let width = 0, height = 0, frame = 0, last = 0, nextGlint = 0;
    let flakes: Flake[] = [];
    let glints: Glint[] = [];
    let particles: Particle[] = [];

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const nextW = window.innerWidth;
      const nextH = window.innerHeight;
      if (nextW === width && nextH === height) return;
      width = nextW;
      height = nextH;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const baseCount = width < 768 ? 34 : 84;
      flakes = Array.from({ length: baseCount * 2 }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.8 + Math.random() * 2.1,
        speed: 14 + Math.random() * 26,
        drift: 6 + Math.random() * 14,
        phase: Math.random() * 6.28,
        gold: Math.random() < 0.35,
        stormOnly: idx >= baseCount,
      }));
    };

    const drawGlint = (g: Glint, now: number) => {
      const strength = Math.sin(((now - g.born) / GLINT_LIFE) * Math.PI);
      const glow = ctx.createRadialGradient(g.x, g.y, 0, g.x, g.y, g.size);
      glow.addColorStop(0, `rgba(255,244,214,${0.5 * strength})`);
      glow.addColorStop(1, 'rgba(255,214,130,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(g.x - g.size, g.y - g.size, g.size * 2, g.size * 2);
      const arm = g.size * (0.6 + 0.4 * strength), waist = g.size * 0.045;
      ctx.fillStyle = `rgba(255,250,235,${0.9 * strength})`;
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const radius = i % 2 ? waist : arm, angle = (i * Math.PI) / 4;
        ctx.lineTo(g.x + Math.cos(angle) * radius, g.y + Math.sin(angle) * radius);
      }
      ctx.fill();
    };

    const draw = (now: number) => {
      // About 20 pictures a second is enough for snow on a phone and saves battery.
      if (width < 1024 && now - last < 48 && particles.length === 0) {
        frame = requestAnimationFrame(draw);
        return;
      }
      const step = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, width, height);

      const inBlizzard = Date.now() < blizzardRef.current;
      const onHero = homeRef.current && window.scrollY < height * 0.95;
      const showSnow = inBlizzard || onHero;

      if (showSnow) {
        const mult = inBlizzard ? 4.2 : 1;
        const wind = inBlizzard ? 55 : 0;
        for (const f of flakes) {
          if (f.stormOnly && !inBlizzard) continue;
          f.y += f.speed * mult * step;
          f.x += wind * step;
          if (f.y > height + 6) { f.y = -6; f.x = Math.random() * width; }
          if (f.x > width + 6) f.x = -6;
          ctx.globalAlpha = inBlizzard ? 0.55 + f.r * 0.16 : 0.25 + f.r * 0.2;
          ctx.fillStyle = f.gold ? '#E7C583' : '#FFFFFF';
          ctx.beginPath();
          ctx.arc(f.x + Math.sin(now / (inBlizzard ? 480 : 1600) + f.phase) * f.drift, f.y, f.r, 0, 6.2832);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        if (now > nextGlint) {
          glints.push({
            x: width * ((inBlizzard ? 0.08 : 0.45) + Math.random() * (inBlizzard ? 0.84 : 0.52)),
            y: height * (0.14 + Math.random() * 0.65),
            size: 14 + Math.random() * (width < 768 ? 12 : 24),
            born: now,
          });
          nextGlint = now + (inBlizzard ? 260 : 900) + Math.random() * (inBlizzard ? 300 : 900);
        }
      }

      glints = glints.filter((g) => now - g.born < GLINT_LIFE);
      glints.forEach((g) => drawGlint(g, now));

      particles = particles.filter((p) => now - p.born < p.life);
      for (const p of particles) {
        const age = (now - p.born) / p.life;
        p.x += p.vx * step;
        p.y += p.vy * step;
        p.vy += 170 * step;
        ctx.globalAlpha = Math.max(0, 1 - age);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * (1 - age * 0.4), 0, 6.2832);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!document.hidden && (showSnow || particles.length > 0 || glints.length > 0)) {
        frame = requestAnimationFrame(draw);
      } else {
        frame = 0;
      }
    };

    const ensureRunning = () => {
      if (!frame && !document.hidden) {
        last = performance.now();
        frame = requestAnimationFrame(draw);
      }
    };

    const onBurst = (e: Event) => {
      const { x, y, count = 22, palette = 'festive' } = (e as CustomEvent<{ x: number; y: number; count?: number; palette?: 'festive' | 'gold' }>).detail || {};
      if (typeof x !== 'number' || typeof y !== 'number') return;
      const colors = PALETTES[palette] ?? PALETTES.festive;
      const now = performance.now();
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.35;
        const speed = 75 + Math.random() * 165;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 45,
          r: 2 + Math.random() * 2.8,
          color: colors[i % colors.length],
          born: now,
          life: 650 + Math.random() * 450,
        });
      }
      ensureRunning();
    };

    resize();
    ensureRunning();
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', ensureRunning, { passive: true });
    window.addEventListener('cee-festive-wake', ensureRunning);
    window.addEventListener(FESTIVE_BURST_EVENT, onBurst);
    document.addEventListener('visibilitychange', ensureRunning);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', ensureRunning);
      window.removeEventListener('cee-festive-wake', ensureRunning);
      window.removeEventListener(FESTIVE_BURST_EVENT, onBurst);
      document.removeEventListener('visibilitychange', ensureRunning);
    };
  }, []);

  // Re-wake loop whenever blizzard triggers on non-home pages
  useEffect(() => {
    if (blizzardUntil > Date.now()) {
      window.dispatchEvent(new Event('cee-festive-wake'));
    }
  }, [blizzardUntil]);

  return <canvas ref={ref} className="festive-snow" aria-hidden="true" />;
}
