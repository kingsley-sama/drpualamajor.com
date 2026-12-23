'use client';
import { useState, type CSSProperties, type ReactNode, type MouseEventHandler } from 'react';
import { Icon } from './Icon';

const SIZES = {
  sm: { h: 38, px: 16, fs: 14, ic: 16, gap: 6 },
  md: { h: 48, px: 24, fs: 15, ic: 18, gap: 8 },
  lg: { h: 58, px: 30, fs: 16, ic: 20, gap: 10 },
};

type Variant = 'primary' | 'accent' | 'secondary' | 'ghost' | 'inverse' | 'inverse-outline';

const VARIANTS: Record<Variant, { bg: string; fg: string; bd: string; hbg: string; hbd: string; hfg?: string }> = {
  primary: { bg: 'var(--navy-900)', fg: 'var(--white)', bd: 'var(--navy-900)', hbg: 'var(--navy-800)', hbd: 'var(--navy-800)' },
  accent: { bg: 'var(--gold-500)', fg: 'var(--navy-950)', bd: 'var(--gold-500)', hbg: 'var(--gold-400)', hbd: 'var(--gold-400)' },
  secondary: { bg: 'transparent', fg: 'var(--navy-900)', bd: 'var(--navy-900)', hbg: 'var(--navy-900)', hbd: 'var(--navy-900)', hfg: 'var(--white)' },
  ghost: { bg: 'transparent', fg: 'var(--navy-900)', bd: 'transparent', hbg: 'var(--navy-50)', hbd: 'transparent' },
  inverse: { bg: 'var(--white)', fg: 'var(--navy-900)', bd: 'var(--white)', hbg: 'var(--gold-100)', hbd: 'var(--gold-100)' },
  'inverse-outline': { bg: 'transparent', fg: 'var(--white)', bd: 'rgba(255,255,255,.4)', hbg: 'rgba(255,255,255,.08)', hbd: 'var(--white)' },
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  iconLeft,
  iconRight,
  fullWidth = false,
  disabled = false,
  href,
  type = 'button',
  onClick,
  style,
  ...rest
}: {
  children?: ReactNode;
  variant?: Variant;
  size?: keyof typeof SIZES;
  iconLeft?: string;
  iconRight?: string;
  fullWidth?: boolean;
  disabled?: boolean;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  onClick?: MouseEventHandler<HTMLElement>;
  style?: CSSProperties;
  [key: string]: unknown;
}) {
  const [hover, setHover] = useState(false);
  const [press, setPress] = useState(false);
  const s = SIZES[size] || SIZES.md;
  const v = VARIANTS[variant] || VARIANTS.primary;
  const on = hover && !disabled;
  const css: CSSProperties = {
    display: fullWidth ? 'flex' : 'inline-flex',
    width: fullWidth ? '100%' : undefined,
    alignItems: 'center',
    justifyContent: 'center',
    gap: s.gap,
    height: s.h,
    padding: '0 ' + s.px + 'px',
    borderRadius: 'var(--radius-button)',
    border: '1.5px solid ' + (on ? v.hbd : v.bd),
    background: on ? v.hbg : v.bg,
    color: on && v.hfg ? v.hfg : v.fg,
    fontFamily: 'var(--font-sans)',
    fontSize: s.fs,
    fontWeight: 600,
    letterSpacing: '-0.005em',
    lineHeight: 1,
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.4 : 1,
    transform: press && !disabled ? 'scale(.98)' : 'none',
    transition:
      'background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out), transform var(--dur-fast) var(--ease-out)',
    ...style,
  };
  const arrowShift: CSSProperties = {
    transform: on ? 'translateX(3px)' : 'none',
    transition: 'transform var(--dur-base) var(--ease-out)',
  };
  const content = (
    <>
      {iconLeft && <Icon name={iconLeft} size={s.ic} />}
      <span>{children}</span>
      {iconRight && (
        <span style={arrowShift}>
          <Icon name={iconRight} size={s.ic} />
        </span>
      )}
    </>
  );
  const handlers = {
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setPress(false);
    },
    onMouseDown: () => setPress(true),
    onMouseUp: () => setPress(false),
    onClick: disabled ? undefined : onClick,
  };
  if (href && !disabled)
    return (
      <a href={href} style={css} {...handlers} {...rest}>
        {content}
      </a>
    );
  return (
    <button type={type} disabled={disabled} style={css} {...handlers} {...rest}>
      {content}
    </button>
  );
}
export default Button;
