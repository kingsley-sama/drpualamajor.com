'use client';
import Link from 'next/link';
import { FOUNDATION_PHOTOS } from '../../lib/content';
import { FDN, RULE_BARS, actionButton } from '../../lib/foundation-theme';
import { useSite } from './SiteProvider';

/**
 * The Ignite Minds Foundation band, shared by the home and About pages. It
 * borrows the foundation's visual language — the three-colour rule, the heavy
 * uppercase headline and the square buttons — but keeps its own light,
 * two-column layout so it reads as a bright break in a dark page rather than a
 * second hero. Only the anchor and the copy change between pages.
 */
export function FoundationIntro({
  id = 'home-foundation',
  heading = 'Empowering Nigeria’s next generation.',
  body = 'Founded by Dr. Amajor, Ignite Minds Foundation equips young Nigerians with the knowledge, skills and opportunities to thrive — bridging the gap between aspiration and achievement.',
}: {
  id?: string;
  heading?: string;
  body?: string;
} = {}) {
  const { openDonate } = useSite();

  return (
    <section
      id={id}
      style={{
        background: FDN.white,
        padding: 'var(--section-y) 0',
        scrollMarginTop: 112,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          maxWidth: 'var(--container-max)',
          margin: '0 auto',
          padding: '0 var(--gutter)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit,minmax(min(380px,100%),1fr))',
          gap: 'clamp(36px,5vw,80px)',
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 580 }}>
          <div aria-hidden style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            {RULE_BARS.map((b) => (
              <span key={b.colour} style={{ width: b.width, height: 5, background: b.colour }} />
            ))}
          </div>

          <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '.18em', textTransform: 'uppercase', color: FDN.inkMuted }}>
            Ignite Minds Foundation
          </span>

          <h2
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'var(--fs-h1)',
              fontWeight: 700,
              fontStretch: '88%',
              lineHeight: 1.0,
              letterSpacing: '-0.015em',
              textTransform: 'uppercase',
              color: FDN.ink,
              margin: 0,
            }}
          >
            {heading}
          </h2>

          <p style={{ fontSize: 'var(--fs-body)', lineHeight: 1.7, color: FDN.inkMuted, maxWidth: 520, margin: 0 }}>
            {body}
          </p>

          <div className="fdn-hero-actions" style={{ display: 'flex', flexWrap: 'wrap', gap: 2, paddingTop: 6 }}>
            <button type="button" onClick={openDonate} className="fdn-action" style={{ ...actionButton, background: FDN.tealBright, color: FDN.dark }}>
              Donate now
            </button>
            <Link href="/foundation" className="fdn-action" style={{ ...actionButton, background: FDN.coral, color: '#FFFFFF' }}>
              Explore the foundation
            </Link>
          </div>
        </div>

        {/* photo composition — its own layout, not the hero's */}
        <div style={{ position: 'relative', paddingBottom: 'clamp(28px,4vw,48px)', paddingLeft: 'clamp(0px,3vw,44px)' }}>
          <div
            aria-hidden
            style={{ position: 'absolute', top: 'clamp(-12px,-1.2vw,0px)', right: 0, width: '32%', aspectRatio: '1', background: FDN.amber }}
          />
          <div style={{ position: 'relative', width: '86%', aspectRatio: '1', overflow: 'hidden', background: FDN.coralSoft }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={FOUNDATION_PHOTOS.group}
              alt="Ignite Minds Foundation programme participants"
              loading="lazy"
              style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          <div
            style={{
              position: 'absolute',
              left: 0,
              bottom: 0,
              width: 'clamp(140px,38%,232px)',
              aspectRatio: '4/3',
              overflow: 'hidden',
              border: `6px solid ${FDN.white}`,
              background: FDN.coralSoft,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={FOUNDATION_PHOTOS.classroom}
              alt="A classroom of students engaged in a lesson"
              loading="lazy"
              style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
