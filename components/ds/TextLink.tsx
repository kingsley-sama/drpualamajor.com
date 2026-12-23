'use client';
import { useState, type CSSProperties, type MouseEventHandler, type ReactNode } from 'react';
import { Icon } from './Icon';

export function TextLink({
  children,
  href = '#',
  icon = 'arrow-right',
  tone = 'navy',
  size = 'md',
  onClick,
  style,
  ...rest
}: {
  children?: ReactNode;
  href?: string;
  icon?: string | false;
  tone?: 'navy' | 'inverse' | 'gold';
  size?: 'sm' | 'md' | 'lg';
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  style?: CSSProperties;
  [key: string]: unknown;
}) {
  const [h, setH] = useState(false);
  const color = tone === 'inverse' ? 'var(--white)' : tone === 'gold' ? 'var(--gold-700)' : 'var(--navy-900)';
  const fs = size === 'sm' ? 14 : size === 'lg' ? 17 : 15;
  return (
    <a
      href={href}
      onClick={onClick}
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        color,
        fontFamily: 'var(--font-sans)',
        fontSize: fs,
        fontWeight: 600,
        textDecoration: 'none',
        cursor: 'pointer',
        ...style,
      }}
      {...rest}
    >
      <span
        style={{
          backgroundImage: 'linear-gradient(var(--gold-500),var(--gold-500))',
          backgroundSize: (h ? '100%' : '0%') + ' 1.5px',
          backgroundPosition: '0 100%',
          backgroundRepeat: 'no-repeat',
          paddingBottom: 3,
          transition: 'background-size var(--dur-base) var(--ease-out)',
        }}
      >
        {children}
      </span>
      {icon && (
        <span
          style={{
            transform: h ? 'translateX(3px)' : 'none',
            transition: 'transform var(--dur-base) var(--ease-out)',
            display: 'inline-flex',
          }}
        >
          <Icon name={icon} size={fs + 1} />
        </span>
      )}
    </a>
  );
}
export default TextLink;
