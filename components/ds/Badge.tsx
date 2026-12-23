import type { CSSProperties, ReactNode } from 'react';

const T: Record<string, [string, string]> = {
  neutral: ['var(--stone-100)', 'var(--grey-700)'],
  navy: ['var(--navy-900)', 'var(--white)'],
  tint: ['var(--navy-50)', 'var(--navy-800)'],
  gold: ['var(--gold-100)', 'var(--gold-700)'],
  success: ['var(--status-success-bg)', 'var(--status-success)'],
  warning: ['var(--status-warning-bg)', 'var(--status-warning)'],
  error: ['var(--status-error-bg)', 'var(--status-error)'],
};

export function Badge({
  children,
  tone = 'neutral',
  dot = false,
  style,
}: {
  children?: ReactNode;
  tone?: keyof typeof T | string;
  dot?: boolean;
  style?: CSSProperties;
}) {
  const [bg, fg] = T[tone as string] || T.neutral;
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        height: 24,
        padding: '0 10px',
        borderRadius: 'var(--radius-pill)',
        background: bg,
        color: fg,
        fontFamily: 'var(--font-sans)',
        fontSize: 12,
        fontWeight: 600,
        letterSpacing: '0.02em',
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {dot && <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'currentColor' }} />}
      {children}
    </span>
  );
}
export default Badge;
