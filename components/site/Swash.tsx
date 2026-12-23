import { FDN, RULE_BARS } from '../../lib/foundation-theme';

/** The three-colour rule the hero uses, repeated above section headings. */
export function RuleBars({ style }: { style?: React.CSSProperties }) {
  return (
    <div aria-hidden style={{ display: 'flex', gap: 6, alignItems: 'center', ...style }}>
      {RULE_BARS.map((b) => (
        <span key={b.colour} style={{ width: b.width * 0.7, height: 4, background: b.colour }} />
      ))}
    </div>
  );
}

/** Section heading with the rule above it. */
export function SwashHeading({
  children,
  align = 'left',
  size = 'clamp(30px,3.6vw,46px)',
}: {
  children: React.ReactNode;
  align?: 'left' | 'center';
  size?: string;
  /** Kept for call sites that still pass it; the rule is a fixed width. */
  swashWidth?: number;
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, alignItems: align === 'center' ? 'center' : 'flex-start' }}>
      <RuleBars />
      <h2
        style={{
          fontSize: size,
          lineHeight: 1.1,
          letterSpacing: '-0.02em',
          fontWeight: 700,
          color: FDN.ink,
          margin: 0,
          textAlign: align,
          textWrap: 'balance',
        }}
      >
        {children}
      </h2>
    </div>
  );
}
