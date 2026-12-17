'use client';

import { useEffect, useRef } from 'react';

type Flake = { x: number; y: number; r: number; speed: number; drift: number; phase: number; gold: boolean };
type Glint = { x: number; y: number; size: number; born: number };

const GLINT_LIFE = 1500;

/** Slow snow with soft camera-flash glints. It stops when it is off screen or the tab is hidden. */
export default function FestiveSnow() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let width = 0, height = 0, frame = 0, last = 0, nextGlint = 0, visible = true;
    let flakes: Flake[] = [];
    let glints: Glint[] = [];

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.clientWidth === width && canvas.clientHeight === height) return;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      flakes = Array.from({ length: width < 768 ? 30 : 80 }, () => ({
        x: Math.random() * width, y: Math.random() * height, r: 0.7 + Math.random() * 1.9,
        speed: 14 + Math.random() * 26, drift: 6 + Math.random() * 12, phase: Math.random() * 6.28, gold: Math.random() < 0.35,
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
      frame = requestAnimationFrame(draw);
      const step = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        f.y += f.speed * step;
        if (f.y > height + 4) { f.y = -4; f.x = Math.random() * width; }
        ctx.globalAlpha = 0.25 + f.r * 0.2;
        ctx.fillStyle = f.gold ? '#E7C583' : '#FFFFFF';
        ctx.beginPath();
        ctx.arc(f.x + Math.sin(now / 1600 + f.phase) * f.drift, f.y, f.r, 0, 6.2832);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      // At most about one glint a second, fading in and out, so nothing strobes.
      if (now > nextGlint) {
        glints.push({ x: width * (0.45 + Math.random() * 0.52), y: height * (0.16 + Math.random() * 0.62), size: 14 + Math.random() * (width < 768 ? 12 : 24), born: now });
        nextGlint = now + 900 + Math.random() * 900;
      }
      glints = glints.filter((g) => now - g.born < GLINT_LIFE);
      glints.forEach((g) => drawGlint(g, now));
    };

    const update = () => {
      cancelAnimationFrame(frame);
      if (visible && !document.hidden) { last = performance.now(); glints = []; frame = requestAnimationFrame(draw); }
    };
    const onScreen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); });
    const sized = new ResizeObserver(resize);
    resize();
    onScreen.observe(canvas);
    sized.observe(canvas);
    document.addEventListener('visibilitychange', update);
    return () => {
      cancelAnimationFrame(frame);
      onScreen.disconnect();
      sized.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  return <canvas ref={ref} className="festive-snow" aria-hidden="true" />;
}
