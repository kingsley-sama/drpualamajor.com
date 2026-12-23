'use client';
import { useState, type CSSProperties, type ReactNode } from 'react';

export function Tag({
  children,
  selected = false,
  onClick,
  size = 'md',
  style,
}: {
  children?: ReactNode;
  selected?: boolean;
  onClick?: () => void;
  size?: 'sm' | 'md';
  style?: CSSProperties;
}) {
  const [h, setH] = useState(false);
  const hh = size === 'sm' ? 32 : 38;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        height: hh,
        padding: '0 16px',
        borderRadius: 'var(--radius-pill)',
        border: '1px solid ' + (selected ? 'var(--navy-900)' : h ? 'var(--navy-300)' : 'var(--border-default)'),
        background: selected ? 'var(--navy-900)' : 'var(--white)',
        color: selected ? 'var(--white)' : 'var(--navy-900)',
        fontFamily: 'var(--font-sans)',
        fontSize: size === 'sm' ? 13 : 14,
        fontWeight: 500,
        cursor: 'pointer',
        transition: 'all var(--dur-fast) var(--ease-out)',
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {children}
    </button>
  );
}
export default Tag;
