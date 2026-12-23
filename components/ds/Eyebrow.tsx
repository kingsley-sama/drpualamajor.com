import type { CSSProperties, ReactNode } from 'react';

export function Eyebrow({
  children,
  number,
  tone = 'gold',
  rule = true,
  style,
}: {
  children?: ReactNode;
  number?: string | number;
  tone?: 'gold' | 'inverse' | 'navy';
  rule?: boolean;
  style?: CSSProperties;
}) {
  const c = tone === 'inverse' ? 'var(--gold-300)' : tone === 'navy' ? 'var(--navy-900)' : 'var(--gold-700)';
  const line = tone === 'inverse' ? 'var(--gold-400)' : 'var(--gold-500)';
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 12,
        fontFamily: 'var(--font-sans)',
        fontSize: 'var(--fs-eyebrow)',
        fontWeight: 600,
        letterSpacing: 'var(--ls-eyebrow)',
        textTransform: 'uppercase',
        color: c,
        lineHeight: 1.2,
        ...style,
      }}
    >
      {rule && <span style={{ width: 28, height: 1.5, background: line, flex: 'none' }} />}
      {number && <span style={{ color: line }}>{number} /</span>}
      <span>{children}</span>
    </div>
  );
}
export default Eyebrow;
