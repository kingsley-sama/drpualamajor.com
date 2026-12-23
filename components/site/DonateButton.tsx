'use client';
import type { CSSProperties, ReactNode } from 'react';
import { useSite } from './SiteProvider';

/** A button that opens the site-wide donate dialog. */
export function DonateButton({
  children,
  style,
  className,
}: {
  children: ReactNode;
  style?: CSSProperties;
  className?: string;
}) {
  const { openDonate } = useSite();
  return (
    <button
      type="button"
      onClick={openDonate}
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        height: 52,
        padding: '0 26px',
        borderRadius: 999,
        border: 0,
        fontFamily: 'var(--font-sans)',
        fontSize: 15,
        fontWeight: 600,
        cursor: 'pointer',
        background: '#0A0A0A',
        color: '#FFFFFF',
        ...style,
      }}
    >
      {children}
    </button>
  );
}
