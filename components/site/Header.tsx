'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icon } from '../ds';
import { EMAIL, FOUNDATION_EMAIL, FOUNDATION_DRAWER_LINKS, NAV_DRAWER_LINKS } from '../../lib/content';
import { navPill, navPillClass } from './nav-pill';
import { IgniteLogo } from './IgniteLogo';
import { FDN, actionButton } from '../../lib/foundation-theme';
import { useSite } from './SiteProvider';

const INVERSE_VARS = {
  ['--white' as string]: '#FFFFFF',
  ['--navy-950' as string]: '#000000',
  ['--navy-900' as string]: '#0E0E0E',
  ['--navy-800' as string]: '#222222',
  ['--navy-200' as string]: '#D4D4D4',
  ['--navy-100' as string]: '#ECECEA',
  ['--border-inverse' as string]: 'rgba(255,255,255,.16)',
  ['--text-inverse' as string]: '#FFFFFF',
  ['--text-inverse-muted' as string]: '#D4D4D4',
} as React.CSSProperties;

export function Header() {
  const pathname = usePathname();
  const { openDonate } = useSite();
  const [drawer, setDrawer] = useState(false);
  const [scrolledTop, setScrolledTop] = useState(false);
  const [wide, setWide] = useState(true);

  useEffect(() => {
    const onWin = () => {
      setScrolledTop(window.scrollY > 24);
      setWide(window.innerWidth >= 980);
    };
    onWin();
    window.addEventListener('scroll', onWin, { passive: true });
    window.addEventListener('resize', onWin);
    return () => {
      window.removeEventListener('scroll', onWin);
      window.removeEventListener('resize', onWin);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setDrawer(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = drawer ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [drawer]);

  const onFoundation = pathname === '/foundation';
  // the foundation page opens on a light hero, so the bar needs its solid
  // background from the top or the white wordmark disappears into it
  // the foundation page runs an inverted bar: white ground, black type
  const light = onFoundation;
  const solid = scrolledTop || onFoundation;
  const barText = light ? '#111111' : '#FFFFFF';
  // the drawer matches the bar: white with the foundation's own links
  const drawerLinks = light ? FOUNDATION_DRAWER_LINKS : NAV_DRAWER_LINKS;
  const drawerBg = light ? '#FFFFFF' : '#0A0A0A';
  const drawerLine = light ? 'rgba(17,17,17,.12)' : 'rgba(255,255,255,.1)';
  const drawerText = light ? FDN.ink : '#FFFFFF';
  const drawerMuted = light ? FDN.inkMuted : '#A6A6A6';
  const onAbout = pathname === '/about';
  const onMinistry = pathname === '/media';

  return (
    <>
      {drawer && (
        <>
          <div
            onClick={() => setDrawer(false)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 80,
              background: 'rgba(0,0,0,.66)',
              backdropFilter: 'blur(6px)',
              animation: 'dpa-fade 320ms cubic-bezier(.2,.7,.2,1) both',
            }}
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className={light ? 'page-light' : undefined}
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              bottom: 0,
              zIndex: 81,
              width: 'min(480px,100%)',
              background: drawerBg,
              borderLeft: `1px solid ${drawerLine}`,
              display: 'flex',
              flexDirection: 'column',
              overflowY: 'auto',
              animation: 'dpa-drawer 420ms cubic-bezier(.2,.7,.2,1) both',
            }}
          >
            <div
              style={{
                height: 104,
                flex: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 clamp(24px,3vw,40px)',
                borderBottom: `1px solid ${drawerLine}`,
              }}
            >
              <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: '.24em', textTransform: 'uppercase', color: drawerMuted }}>
                Menu
              </span>
              <button
                onClick={() => setDrawer(false)}
                aria-label="Close menu"
                className="hv-icon"
                style={{
                  width: 56,
                  height: 56,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: light ? 'transparent' : 'rgba(255,255,255,.06)',
                  border: `1px solid ${light ? 'rgba(17,17,17,.16)' : 'rgba(255,255,255,.16)'}`,
                  borderRadius: 4,
                  color: drawerText,
                  cursor: 'pointer',
                  transition: 'background 140ms',
                }}
              >
                <Icon name="x" size={22} />
              </button>
            </div>
            <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '16px clamp(24px,3vw,40px)' }}>
              {drawerLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setDrawer(false)}
                  className="hv-drawer-link"
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 16,
                    padding: '18px 0',
                    borderBottom: `1px solid ${drawerLine}`,
                    color: drawerText,
                    textDecoration: 'none',
                    transition: 'color 140ms',
                  }}
                >
                  <span style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 }}>
                    <span style={{ fontSize: 'clamp(22px,2vw,26px)', fontWeight: 600, letterSpacing: '-0.02em', lineHeight: 1.15 }}>
                      {l.label}
                    </span>
                    <span style={{ fontSize: 14, color: drawerMuted }}>{l.desc}</span>
                  </span>
                  <span style={{ color: light ? FDN.coral : 'var(--gold-400)', flex: 'none' }}>
                    <Icon name="arrow-up-right" size={20} />
                  </span>
                </Link>
              ))}
            </nav>
            <div
              style={{
                flex: 'none',
                padding: '24px clamp(24px,3vw,40px) 32px',
                display: 'flex',
                flexDirection: 'column',
                gap: 20,
                borderTop: `1px solid ${drawerLine}`,
              }}
            >
              {light ? (
                <button
                  type="button"
                  onClick={() => {
                    setDrawer(false);
                    openDonate();
                  }}
                  className="fdn-action"
                  style={{ ...actionButton, height: 56, background: FDN.tealBright, color: FDN.dark }}
                >
                  Donate now
                </button>
              ) : (
                <Link
                  href="/speaking"
                  onClick={() => setDrawer(false)}
                  className="hv-gold"
                  style={{
                    height: 56,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 10,
                    borderRadius: 4,
                    background: 'var(--gold-500)',
                    color: '#0A0A0A',
                    fontSize: 16,
                    fontWeight: 600,
                    textDecoration: 'none',
                    transition: 'background 140ms',
                  }}
                >
                  Invite Dr. Amajor
                </Link>
              )}
              <a
                href={`mailto:${light ? FOUNDATION_EMAIL : EMAIL}`}
                className={light ? 'fdn-link' : 'hv-white'}
                style={{ alignSelf: 'flex-start', color: light ? FDN.inkMuted : '#D4D4D4', fontSize: 15, textDecoration: 'none' }}
              >
                {light ? FOUNDATION_EMAIL : EMAIL}
              </a>
            </div>
          </aside>
        </>
      )}

      <header
        style={{
          ...INVERSE_VARS,
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 60,
          background: light ? '#FFFFFF' : solid ? 'rgba(0,0,0,.94)' : 'transparent',
          backdropFilter: !light && solid ? 'blur(14px)' : 'none',
          WebkitBackdropFilter: !light && solid ? 'blur(14px)' : 'none',
          borderBottom: '1px solid ' + (light ? 'rgba(17,17,17,.1)' : solid ? 'rgba(255,255,255,.08)' : 'transparent'),
          transition: 'background 220ms cubic-bezier(.2,.7,.2,1), border-color 220ms',
        }}
      >
        <div className="site-header-inner" style={{ position: 'relative', maxWidth: 'var(--container-wide)', margin: '0 auto', padding: '0 var(--gutter)' }}>
          {wide ? (
            <div style={{ height: 84, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <Link href="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
                  <span
                    aria-label="Dr. Paul Amajor"
                    style={{
                      color: barText,
                      fontFamily: 'var(--font-sans)',
                      fontSize: light ? 'clamp(16px,1.35vw,19px)' : 'clamp(18px,1.6vw,22px)',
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
                {light && (
                  <>
                    <span aria-hidden style={{ fontSize: 20, fontWeight: 500, color: 'rgba(17,17,17,.62)', lineHeight: 1 }}>
                      ✕
                    </span>
                    <Link
                      href="/foundation"
                      aria-label="Ignite Minds Foundation"
                      className="hv-logo"
                      style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none', transition: 'opacity 140ms' }}
                    >
                      <IgniteLogo variant="light" />
                    </Link>
                  </>
                )}
              </div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <nav style={{ display: 'flex', gap: 12 }}>
                  {!light && (
                    <Link
                      href="/about"
                      aria-current={onAbout ? 'page' : undefined}
                      className={navPillClass(onAbout, light)}
                      style={navPill(onAbout, light)}
                    >
                      About Dr. Amajor
                    </Link>
                  )}
                  {!light && (
                    <Link
                      href="/media"
                      aria-current={onMinistry ? 'page' : undefined}
                      className={navPillClass(onMinistry, light)}
                      style={navPill(onMinistry, light)}
                    >
                      Ministry
                    </Link>
                  )}
                </nav>
                {light && (
                  <div style={{ display: 'flex', gap: 2 }}>
                    <button
                      type="button"
                      onClick={openDonate}
                      className="fdn-action"
                      style={{ ...actionButton, height: 52, background: FDN.tealBright, color: FDN.dark }}
                    >
                      Donate now
                    </button>
                    <Link
                      href="/contact?topic=Foundation"
                      className="fdn-action"
                      style={{ ...actionButton, height: 52, background: FDN.coral, color: '#FFFFFF' }}
                    >
                      Partner with us
                    </Link>
                    <Link
                      href="/foundation#fdn-involved"
                      className="fdn-action"
                      style={{ ...actionButton, height: 52, background: FDN.amber, color: FDN.dark }}
                    >
                      Get involved
                    </Link>
                  </div>
                )}
                {!light && (
                  <Link
                    href="/foundation"
                    aria-label="Ignite Minds Foundation"
                    aria-current={onFoundation ? 'page' : undefined}
                    className="hv-logo"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      padding: '0 14px',
                      height: 52,
                      textDecoration: 'none',
                      transition: 'opacity 140ms',
                    }}
                  >
                    <IgniteLogo variant="dark" />
                  </Link>
                )}
                {!light && (
                <button
                  onClick={() => setDrawer((d) => !d)}
                  aria-label={drawer ? 'Close menu' : 'Open menu'}
                  aria-expanded={drawer}
                  className={light ? 'hv-pill-light' : 'hv-pill'}
                  style={{
                    width: 64,
                    height: 52,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: light ? 'transparent' : 'rgba(0,0,0,.32)',
                    border: '1px solid ' + (light ? 'rgba(17,17,17,.16)' : 'rgba(255,255,255,.16)'),
                    borderRadius: 4,
                    backdropFilter: light ? 'none' : 'blur(8px)',
                    color: barText,
                    cursor: 'pointer',
                    transition: 'background 140ms, border-color 140ms',
                  }}
                >
                  <Icon name={drawer ? 'x' : 'menu'} size={22} />
                </button>
                )}
              </div>
            </div>
          ) : (
            <div style={{ height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
              <Link href="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
                <span
                  aria-label="Dr. Paul Amajor"
                  className="brand-wordmark"
                  style={{
                    color: barText,
                    fontFamily: 'var(--font-sans)',
                    fontSize: light ? 11 : 17,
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
              {light && (
                <>
                  <span aria-hidden style={{ fontSize: 14, fontWeight: 500, color: 'rgba(17,17,17,.62)', lineHeight: 1 }}>
                    ✕
                  </span>
                  <Link href="/foundation" aria-label="Ignite Minds Foundation" style={{ display: 'inline-flex', textDecoration: 'none' }}>
                    <IgniteLogo variant="light" size={24} />
                  </Link>
                </>
              )}
              </div>
              <button
                onClick={() => setDrawer(true)}
                aria-label="Open menu"
                style={{
                  width: 48,
                  height: 42,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: light ? 'transparent' : 'rgba(255,255,255,.08)',
                  border: '1px solid ' + (light ? 'rgba(17,17,17,.16)' : 'rgba(255,255,255,.2)'),
                  borderRadius: 4,
                  color: barText,
                  cursor: 'pointer',
                }}
              >
                <Icon name="menu" size={22} />
              </button>
            </div>
          )}
        </div>
      </header>
    </>
  );
}
