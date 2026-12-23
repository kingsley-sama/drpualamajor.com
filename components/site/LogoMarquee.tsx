import { TRUSTED_LOGOS } from '../../lib/content';

const cell: React.CSSProperties = {
  flex: 'none',
  width: 'auto',
  height: 'var(--logo-h)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '0 4px',
};

const strip: React.CSSProperties = {
  display: 'flex',
  ['--logo-h' as string]: 'clamp(50px,6.4vw,92px)',
  gap: 'clamp(16px,2.2vw,32px)',
  paddingRight: 'clamp(16px,2.2vw,32px)',
  alignItems: 'center',
};

/** "Recognized by & partnered with" infinite logo strip. */
export function LogoMarquee({ id }: { id?: string }) {
  const row = (hidden?: boolean) => (
    <div className="logo-strip" style={strip} aria-hidden={hidden || undefined}>
      {TRUSTED_LOGOS.map((l, i) => (
        <div key={i} className="logo-cell" style={{ ...cell, maxWidth: `calc(var(--logo-h) * ${l.k})` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={l.src} alt={hidden ? '' : l.alt} loading="lazy" style={{ height: '100%', width: 'auto', maxWidth: '100%', objectFit: 'contain', display: 'block' }} />
        </div>
      ))}
    </div>
  );
  return (
    <section
      id={id}
      className="logo-section"
      style={{ padding: 'var(--section-y-band) 0', background: '#000000', overflow: 'hidden', scrollMarginTop: 112 }}
    >
      <div className="logo-head" style={{ maxWidth: 1160, margin: '0 auto', padding: '0 var(--gutter) 20px', display: 'flex', alignItems: 'center', gap: 16 }}>
        <span style={{ width: 40, height: 2, background: 'var(--gold-500)', flex: 'none' }} />
        <span
          style={{
            fontSize: 'var(--fs-eyebrow)',
            fontWeight: 600,
            letterSpacing: 'var(--ls-eyebrow)',
            textTransform: 'uppercase',
            color: '#FFFFFF',
          }}
        >
          Recognized by &amp; partnered with
        </span>
      </div>
      <div
        style={{
          position: 'relative',
          WebkitMaskImage: 'linear-gradient(to right,transparent,#000 8%,#000 92%,transparent)',
          maskImage: 'linear-gradient(to right,transparent,#000 8%,#000 92%,transparent)',
        }}
      >
        <div data-marquee="" className="dpa-marquee">
          {row()}
          {row(true)}
        </div>
      </div>
    </section>
  );
}
