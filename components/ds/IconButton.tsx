'use client';
import { useState, type CSSProperties, type MouseEventHandler } from 'react';
import { Icon } from './Icon';

const SZ: Record<string, [number, number]> = { sm: [36, 16], md: [44, 20], lg: [52, 22] };

export function IconButton({
  icon,
  label,
  variant = 'ghost',
  size = 'md',
  onClick,
  href,
  disabled = false,
  style,
  ...rest
}: {
  icon: string;
  label?: string;
  variant?: 'ghost' | 'outline' | 'solid' | 'inverse';
  size?: 'sm' | 'md' | 'lg';
  onClick?: MouseEventHandler<HTMLElement>;
  href?: string;
  disabled?: boolean;
  style?: CSSProperties;
  [key: string]: unknown;
}) {
  const [h, setH] = useState(false);
  const [d, i] = SZ[size] || SZ.md;
  const V = {
    ghost: ['transparent', 'var(--navy-900)', 'transparent', 'var(--navy-50)'],
    outline: ['transparent', 'var(--navy-900)', 'var(--border-default)', 'var(--navy-50)'],
    solid: ['var(--navy-900)', 'var(--white)', 'var(--navy-900)', 'var(--navy-800)'],
    inverse: ['transparent', 'var(--white)', 'rgba(255,255,255,.24)', 'rgba(255,255,255,.1)'],
  }[variant];
  const css: CSSProperties = {
    width: d,
    height: d,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '50%',
    border: '1px solid ' + V[2],
    background: h && !disabled ? V[3] : V[0],
    color: V[1],
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.4 : 1,
    padding: 0,
    transition: 'background var(--dur-fast) var(--ease-out)',
    textDecoration: 'none',
    ...style,
  };
  const p = {
    'aria-label': label,
    title: label,
    style: css,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    onClick: disabled ? undefined : onClick,
    ...rest,
  };
  const ic = <Icon name={icon} size={i} />;
  return href ? (
    <a href={href} {...p}>
      {ic}
    </a>
  ) : (
    <button type="button" disabled={disabled} {...p}>
      {ic}
    </button>
  );
}
export default IconButton;
