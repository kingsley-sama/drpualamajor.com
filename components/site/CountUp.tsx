'use client';
import { useEffect, useState, type CSSProperties } from 'react';

/**
 * Counts from 0 up to `to` once `run` turns true, easing out over 1.8s.
 * Honours prefers-reduced-motion by jumping straight to the final value.
 */
export function CountUp({
  to,
  prefix = '',
  suffix = '',
  run,
  style,
}: {
  to: number;
  prefix?: string;
  suffix?: string;
  run: boolean;
  style?: CSSProperties;
}) {
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!run) return;
    let raf = 0;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      raf = requestAnimationFrame(() => setN(to));
      return () => cancelAnimationFrame(raf);
    }
    const t0 = performance.now() + 250;
    const dur = 1800;
    const tick = (now: number) => {
      const p = Math.max(0, Math.min(1, (now - t0) / dur));
      const e = 1 - Math.pow(1 - p, 3);
      setN(Math.round(to * e));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, to]);

  return (
    <span style={{ fontVariantNumeric: 'tabular-nums', ...style }}>
      {prefix}
      {n.toLocaleString('en-US')}
      {suffix}
    </span>
  );
}

/** Calls back once the element has been scrolled into view. */
export function useInView<T extends HTMLElement>(ref: React.RefObject<T | null>, rootMargin = '0px 0px -15% 0px') {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);
  return seen;
}
