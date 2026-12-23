'use client';
import { useEffect, useRef, useState } from 'react';
import { HOME_QUOTES } from '../../lib/content';

/** The home page's fading pull-quote. */
export function RotatingQuote() {
  const [i, setI] = useState(0);
  const [visible, setVisible] = useState(true);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => {
      if (document.hidden) return;
      setVisible(false);
      timer.current = setTimeout(() => {
        setI((n) => (n + 1) % HOME_QUOTES.length);
        setVisible(true);
      }, 650);
    }, 6500);
    return () => {
      clearInterval(id);
      clearTimeout(timer.current);
    };
  }, []);

  return (
    <section style={{ padding: 'var(--section-y) 0', background: '#000000' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--gutter)' }}>
        <figure style={{ maxWidth: 960, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28, textAlign: 'center' }}>
          <span style={{ width: 40, height: 2, background: 'var(--gold-500)' }} />
          <blockquote
            id="home-quote"
            style={{
              margin: 0,
              minHeight: '3.6em',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(28px,3.2vw,44px)',
              fontWeight: 500,
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
              color: '#FFFFFF',
              textWrap: 'balance',
              opacity: visible ? 1 : 0,
              transform: visible ? 'none' : 'translateY(12px)',
              transition: 'opacity .6s ease, transform .6s ease',
            }}
          >
            {HOME_QUOTES[i]}
          </blockquote>
          <figcaption style={{ fontSize: 12, fontWeight: 600, letterSpacing: '.16em', textTransform: 'uppercase', color: '#BDBDBD' }}>
            Dr. Paul Amajor
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
