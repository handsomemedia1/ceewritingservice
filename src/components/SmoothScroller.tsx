"use client";
import { useEffect } from 'react';

export default function SmoothScroller({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // It only smooths a mouse wheel, so phones and tablets do not load or run it.
    if (!window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;

    let frame = 0;
    let stop: (() => void) | undefined;
    let left = false;
    const start = async () => {
      const { default: Lenis } = await import('lenis');
      if (left) return;
      const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
      const raf = (time: number) => {
        lenis.raf(time);
        frame = requestAnimationFrame(raf);
      };
      frame = requestAnimationFrame(raf);
      stop = () => lenis.destroy();
    };
    window.addEventListener('wheel', start, { once: true, passive: true });

    return () => {
      left = true;
      window.removeEventListener('wheel', start);
      cancelAnimationFrame(frame);
      stop?.();
    };
  }, []);

  return <>{children}</>;
}
