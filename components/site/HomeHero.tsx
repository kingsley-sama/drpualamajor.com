'use client';
import Link from 'next/link';
import { HeroVideo } from './HeroVideo';
import { Reveal } from './Reveal';
import { navPill, navPillClass } from './nav-pill';

/**
 * Full-bleed home hero.
 *
 * The background footage is the leadership clip, hosted on R2 in three cuts;
 * HeroVideo picks the one matching the screen's shape and falls back to the
 * poster for reduced motion or a metered connection.
 */
export function HomeHero() {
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
          // The floor keeps the copy from being clipped by the overflow:hidden
          // below it on a short window; beyond that the hero is exactly the
          // viewport, never taller.
          minHeight: 'max(620px,100svh)',
          // Capped by height as well as width. The clamp alone is driven by
          // width, so a wide but short window — a laptop with a half-height
          // browser — took the full 180px and pushed the hero past the fold.
          paddingTop: 'min(clamp(140px,14vw,180px),19vh)',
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
        {/*
          objectPosition is centred, unlike the stock clip it replaces: that
          one was 16:9 on every screen and needed nudging to keep the speaker
          in frame, whereas each cut here already matches the viewport's shape,
          so `cover` has almost nothing to crop.
        */}
        <HeroVideo
          clip="leadership"
          style={{ filter: 'brightness(.82) contrast(1.06) saturate(.95)' }}
        />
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

      <Reveal
        className="home-hero-copy"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: 'var(--container-wide)',
          margin: '0 auto',
          // The copy is bottom-anchored, so trimming the space beneath it is
          // what moves the headline down the frame and off Dr. Amajor's face.
          padding: '0 var(--gutter) clamp(20px,2.4vh,40px)',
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
            marginTop: 'clamp(16px,1.6vw,22px)',
            textWrap: 'pretty',
          }}
        >
          For emerging leaders and vision-driven organizations ready to grow.
        </p>
        <div className="home-hero-cta" style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 'clamp(20px,2vw,28px)' }}>
          <Link href="/contact" className={navPillClass(true)} style={navPill(true)}>
            Contact
          </Link>
          <Link href="/media" className={navPillClass(false)} style={navPill(false)}>
            Ministry
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
