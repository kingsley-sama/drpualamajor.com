'use client';
import { useEffect, useRef, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { HERO_POSTER, STOCK_SPEAKER } from '../../lib/content';
import { navPill, navPillClass } from './nav-pill';

/**
 * Full-bleed home hero.
 *
 * The background video is 2560x1440, so it is only loaded on screens wide
 * enough to warrant it, when the visitor has not asked for reduced motion and
 * is not on a metered or data-saving connection. Everywhere else the poster
 * frame is shown instead — same image, a fraction of the bytes.
 */
const WIDE = '(min-width: 641px)';
const REDUCED = '(prefers-reduced-motion: reduce)';

function subscribeToDisplay(onChange: () => void) {
  const queries = [window.matchMedia(WIDE), window.matchMedia(REDUCED)];
  queries.forEach((q) => q.addEventListener('change', onChange));
  return () => queries.forEach((q) => q.removeEventListener('change', onChange));
}

/** Wide screen, motion welcome, and not on a metered connection. */
function shouldLoadVideo() {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  const metered = !!connection?.saveData || /^(slow-)?2g$/.test(connection?.effectiveType ?? '');
  return window.matchMedia(WIDE).matches && !window.matchMedia(REDUCED).matches && !metered;
}

export function HomeHero() {
  const video = useRef<HTMLVideoElement | null>(null);
  const useVideo = useSyncExternalStore(subscribeToDisplay, shouldLoadVideo, () => false);

  useEffect(() => {
    const el = video.current;
    if (!el || !useVideo) return;
    el.muted = true;
    el.loop = true;
    el.playsInline = true;
    el.setAttribute('playsinline', '');
    el.play().catch(() => {});
  }, [useVideo]);

  return (
    <section
      className="home-hero"
      style={
        {
          '--white': '#FFFFFF',
          '--navy-950': '#000000',
          '--navy-900': '#0E0E0E',
          '--navy-800': '#222222',
          '--navy-200': '#D4D4D4',
          '--navy-100': '#ECECEA',
          position: 'relative',
          minHeight: 'max(680px,100svh)',
          paddingTop: 'clamp(140px,14vw,180px)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          overflow: 'hidden',
          background: 'var(--navy-950)',
        } as React.CSSProperties
      }
    >
      <div
        data-panout=""
        style={{ position: 'absolute', inset: 0, overflow: 'hidden', animation: 'dpa-panout 9s cubic-bezier(.25,.6,.2,1) both' }}
      >
        {useVideo ? (
          <video
            ref={video}
            src={STOCK_SPEAKER}
            poster={HERO_POSTER}
            preload="metadata"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: '60% 30%',
              filter: 'brightness(.82) contrast(1.06) saturate(.95)',
            }}
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={HERO_POSTER}
            alt=""
            fetchPriority="high"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: '60% 30%',
              filter: 'brightness(.82) contrast(1.06) saturate(.95)',
            }}
          />
        )}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse 38% 55% at 62% 38%,rgba(0,0,0,0) 0%,rgba(0,0,0,.2) 60%,rgba(0,0,0,.5) 100%)',
          }}
        />
      </div>
      <div
        className="home-hero-shade"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(to top,rgba(0,0,0,.8) 0%,rgba(0,0,0,.4) 38%,rgba(0,0,0,.08) 70%,rgba(0,0,0,.4) 100%)',
        }}
      />

      <div
        className="home-hero-copy"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: 'var(--container-wide)',
          margin: '0 auto',
          padding: '0 var(--gutter) clamp(40px,6vh,88px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
        }}
      >
        <span
          className="home-hero-eyebrow"
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: '.28em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,.78)',
            marginBottom: 'clamp(18px,2vw,26px)',
          }}
        >
          Dr. Paul Amajor, MD, FACHE
        </span>
        <h1
          className="home-hero-title"
          style={{
            fontFamily: 'var(--font-sans)',
            color: '#FFFFFF',
            fontSize: 'var(--fs-display-xl)',
            fontWeight: 500,
            lineHeight: 1.0,
            letterSpacing: '-0.035em',
            maxWidth: 1100,
            textWrap: 'balance',
          }}
        >
          {/* the spaces matter: on phones the <br> is hidden and the lines rejoin */}
          Break Limitations,{' '}
          <br />
          Build Confidence,{' '}
          <br />
          and Rise Into Purpose.
        </h1>
        <p
          className="home-hero-lead"
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(17px,1.3vw,19px)',
            lineHeight: 1.6,
            color: 'rgba(255,255,255,.82)',
            maxWidth: 640,
            marginTop: 'clamp(20px,2.2vw,28px)',
            textWrap: 'pretty',
          }}
        >
          For emerging leaders and vision-driven organizations ready to grow.
        </p>
        <div className="home-hero-cta" style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 'clamp(26px,2.8vw,36px)' }}>
          <Link href="/contact" className={navPillClass(true)} style={navPill(true)}>
            Contact
          </Link>
          <Link href="/media" className={navPillClass(false)} style={navPill(false)}>
            Ministry
          </Link>
        </div>
      </div>
    </section>
  );
}
