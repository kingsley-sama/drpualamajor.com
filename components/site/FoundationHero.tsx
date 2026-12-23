'use client';
import Link from 'next/link';
import { FoundationSlides } from './FoundationSlides';
import { FDN, actionButton } from '../../lib/foundation-theme';
import { useSite } from './SiteProvider';

export function FoundationHero() {
  const { openDonate } = useSite();

  return (
    <section
      className="fdn-hero"
      style={{
        position: 'relative',
        minHeight: 'clamp(560px,88vh,860px)',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        background: FDN.dark,
        paddingTop: 'clamp(120px,12vw,160px)',
        paddingBottom: 'clamp(56px,7vw,96px)',
      }}
    >
      <FoundationSlides />
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(to right, rgba(8,8,9,.92) 0%, rgba(8,8,9,.72) 38%, rgba(8,8,9,.34) 68%, rgba(8,8,9,.5) 100%)',
        }}
      />

      <div
        className="fdn-hero-copy"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: 'var(--container-max)',
          margin: '0 auto',
          padding: '0 var(--gutter)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: 24,
        }}
      >
        <div aria-hidden style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ width: 62, height: 5, background: FDN.coral }} />
          <span style={{ width: 22, height: 5, background: FDN.amber }} />
          <span style={{ width: 22, height: 5, background: FDN.teal }} />
        </div>

        <h1
          className="fdn-hero-title"
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(38px,5.6vw,78px)',
            fontWeight: 800,
            fontStretch: '88%',
            lineHeight: 0.98,
            letterSpacing: '-0.015em',
            textTransform: 'uppercase',
            color: '#FFFFFF',
            margin: 0,
            maxWidth: 820,
          }}
        >
          Igniting minds.
          <br />
          Empowering youth.
          <br />
          Building futures.
        </h1>

        <p
          className="fdn-hero-lead"
          style={{
            fontSize: 'clamp(15px,1.2vw,17px)',
            lineHeight: 1.65,
            color: 'rgba(255,255,255,.84)',
            maxWidth: 560,
            margin: 0,
          }}
        >
          Ignite Minds Foundation is a Nigerian nonprofit committed to empowering young people through education,
          socio-economic development and professional growth — building opportunity for a better tomorrow.
        </p>

        <div className="fdn-hero-actions" style={{ display: 'flex', flexWrap: 'wrap', gap: 2, paddingTop: 4 }}>
          <button type="button" onClick={openDonate} className="fdn-action" style={{ ...actionButton, background: FDN.tealBright, color: FDN.dark }}>
            Donate now
          </button>
          <Link href="/contact?topic=Foundation" className="fdn-action" style={{ ...actionButton, background: FDN.coral, color: '#FFFFFF' }}>
            Partner with us
          </Link>
          <Link href="#fdn-involved" className="fdn-action" style={{ ...actionButton, background: FDN.amber, color: FDN.dark }}>
            Get involved
          </Link>
        </div>
      </div>

      <span
        style={{
          position: 'absolute',
          right: 'var(--gutter)',
          bottom: 'clamp(16px,2vw,28px)',
          fontSize: 12,
          color: 'rgba(255,255,255,.5)',
        }}
      >
        © Ignite Minds Foundation
      </span>
    </section>
  );
}
