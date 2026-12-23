import type { CSSProperties } from 'react';

/**
 * The squared, translucent pill used by the header nav — and by the home hero's
 * calls to action, so the two never drift apart. `highlighted` is the gold
 * treatment the header gives the current page.
 */
const base: CSSProperties = {
  height: 52,
  padding: '0 24px',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'rgba(0,0,0,.32)',
  borderRadius: 4,
  backdropFilter: 'blur(8px)',
  WebkitBackdropFilter: 'blur(8px)',
  fontFamily: 'var(--font-sans)',
  fontSize: 16,
  lineHeight: 1,
  textDecoration: 'none',
  whiteSpace: 'nowrap',
  transition: 'background 140ms, border-color 140ms, color 140ms',
};

export function navPill(highlighted: boolean, light = false): CSSProperties {
  if (light) {
    return highlighted
      ? { ...base, background: '#F2654F', border: '1px solid #F2654F', color: '#FFFFFF', fontWeight: 600, backdropFilter: 'none' }
      : { ...base, background: 'transparent', border: '1px solid rgba(17,17,17,.16)', color: '#111111', fontWeight: 500, backdropFilter: 'none' };
  }
  return highlighted
    ? { ...base, border: '1px solid var(--gold-400)', color: 'var(--gold-300)', fontWeight: 600 }
    : { ...base, border: '1px solid rgba(255,255,255,.16)', color: '#FFFFFF', fontWeight: 500 };
}

/** Matching hover behaviour, defined in globals.css. */
export function navPillClass(highlighted: boolean, light = false): string {
  if (light) return highlighted ? 'hv-pill-light-on' : 'hv-pill-light';
  return highlighted ? 'hv-pill-on' : 'hv-pill';
}
