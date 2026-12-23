import Link from 'next/link';
import { Icon } from '../ds';
import { EMAIL, FOOTER_COLUMNS, SOCIALS } from '../../lib/content';
import { CopyrightYear } from './CopyrightYear';

const INVERSE_VARS = {
  ['--white' as string]: '#FFFFFF',
  ['--navy-950' as string]: '#000000',
  ['--navy-900' as string]: '#000000',
  ['--navy-800' as string]: '#FFFFFF',
  ['--navy-200' as string]: '#D4D4D4',
  ['--navy-100' as string]: '#ECECEA',
  ['--border-inverse' as string]: 'rgba(255,255,255,.16)',
  ['--text-inverse' as string]: '#FFFFFF',
  ['--text-inverse-muted' as string]: '#D4D4D4',
} as React.CSSProperties;

export function Footer() {
  return (
    <div style={INVERSE_VARS}>
      <footer style={{ background: '#000000', color: '#D4D4D4', fontFamily: 'var(--font-sans)' }}>
        <div
          style={{
            maxWidth: 'var(--container-wide)',
            margin: '0 auto',
            padding: 'clamp(64px,7vw,96px) var(--gutter) 40px',
            display: 'flex',
            flexDirection: 'column',
            gap: 'clamp(48px,6vw,72px)',
          }}
        >
          <div className="footer-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(220px,100%),1fr))', gap: 48 }}>
            <div className="span-2-wide footer-brand" style={{ display: 'flex', flexDirection: 'column', gap: 22, minWidth: 0 }}>
              <Link href="/" style={{ display: 'flex', alignItems: 'center', alignSelf: 'flex-start', textDecoration: 'none' }}>
                <span
                  aria-label="Dr. Paul Amajor"
                  style={{
                    color: '#FFFFFF',
                    fontFamily: 'var(--font-sans)',
                    fontSize: 'clamp(18px,1.6vw,22px)',
                    fontWeight: 600,
                    letterSpacing: '.24em',
                    textTransform: 'uppercase',
                    whiteSpace: 'nowrap',
                    lineHeight: 1,
                  }}
                >
                  Dr. Paul Amajor
                </span>
              </Link>
              <p style={{ fontSize: 15, lineHeight: 1.6, maxWidth: 360, margin: 0, color: '#BDBDBD' }}>
                Healthcare leader, philanthropist, executive strategist and faith-driven speaker — empowering emerging
                leaders to break limitations and rise into purpose.
              </p>
              <a
                href={`mailto:${EMAIL}`}
                className="hv-gold-300"
                style={{
                  alignSelf: 'flex-start',
                  color: '#FFFFFF',
                  fontSize: 17,
                  fontWeight: 600,
                  textDecoration: 'none',
                  borderBottom: '1px solid var(--gold-500)',
                  paddingBottom: 2,
                }}
              >
                {EMAIL}
              </a>
            </div>
            {FOOTER_COLUMNS.map((c) => (
              <div key={c.title} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <span
                  className="footer-col-title"
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    letterSpacing: '.16em',
                    textTransform: 'uppercase',
                    color: 'var(--gold-300)',
                    marginBottom: 4,
                  }}
                >
                  {c.title}
                </span>
                {c.links.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="hv-footer-link"
                    style={{ color: '#ECECEA', fontSize: 15, textDecoration: 'none', alignSelf: 'flex-start' }}
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            ))}
          </div>
          <div
            style={{
              paddingTop: 28,
              borderTop: '1px solid rgba(255,255,255,.16)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 24,
              flexWrap: 'wrap',
              fontSize: 13,
            }}
          >
            <span>
              {'\u00A9 '}
              <CopyrightYear /> Dr. Paul Amajor. All rights reserved.
            </span>
            <div style={{ display: 'flex', gap: 8 }}>
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  title={s.label}
                  className="hv-social"
                  style={{
                    width: 38,
                    height: 38,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '50%',
                    border: '1px solid rgba(255,255,255,.24)',
                    color: '#FFFFFF',
                    textDecoration: 'none',
                    transition: 'background 140ms',
                  }}
                >
                  <Icon name={s.icon} size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
