import type { ReactNode } from 'react';

export function Quote({
  children,
  author,
  role,
  variant = 'feature',
  inverse = false,
  align,
}: {
  children?: ReactNode;
  author?: string;
  role?: string;
  variant?: 'feature' | 'inline';
  inverse?: boolean;
  align?: 'left' | 'center';
}) {
  const feature = variant === 'feature';
  const center = (align || (feature ? 'center' : 'left')) === 'center';
  return (
    <figure
      style={{
        margin: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
        alignItems: center ? 'center' : 'flex-start',
        textAlign: center ? 'center' : 'left',
        maxWidth: feature ? 920 : 640,
        marginInline: center ? 'auto' : undefined,
        ...(variant === 'inline' ? { borderLeft: 0, paddingLeft: 0 } : {}),
      }}
    >
      <span
        aria-hidden
        style={{
          fontFamily: 'var(--font-serif)',
          fontSize: feature ? 88 : 56,
          lineHeight: 0.6,
          height: feature ? 36 : 24,
          color: 'var(--gold-500)',
        }}
      >
        {'“'}
      </span>
      <blockquote
        style={{
          margin: 0,
          fontFamily: 'var(--font-serif)',
          fontStyle: 'italic',
          fontWeight: 400,
          fontSize: feature ? 'var(--fs-quote)' : 22,
          lineHeight: feature ? 'var(--lh-quote)' : 1.45,
          letterSpacing: '-0.01em',
          color: inverse ? 'var(--white)' : 'var(--navy-900)',
          textWrap: 'balance',
        }}
      >
        {children}
      </blockquote>
      {author && (
        <figcaption
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: '.16em',
            textTransform: 'uppercase',
            color: inverse ? 'var(--navy-200)' : 'var(--text-muted)',
          }}
        >
          {author}
          {role && <span style={{ color: inverse ? 'var(--gold-300)' : 'var(--gold-700)' }}>{' · ' + role}</span>}
        </figcaption>
      )}
    </figure>
  );
}
export default Quote;
