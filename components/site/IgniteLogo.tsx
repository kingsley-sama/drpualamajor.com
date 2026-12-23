import { FDN } from '../../lib/foundation-theme';

/**
 * Ignite Minds Foundation lockup: two linked figures with mind lines, beside
 * the name. The mark keeps its colours on either ground; only the type flips.
 */
export function IgniteLogo({
  variant = 'dark',
  size = 34,
  markOnly = false,
}: {
  variant?: 'dark' | 'light';
  size?: number;
  /** Drop the name — for tight spaces such as the phone bar. */
  markOnly?: boolean;
}) {
  const onDark = variant === 'dark';
  // type scales with the mark, so the lockup stays in proportion at any size
  const nameSize = Math.max(10, Math.round(size * 0.47));
  const subSize = Math.max(6.5, +(size * 0.265).toFixed(1));
  const gap = Math.max(6, Math.round(size * 0.29));
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap }}>
      <svg className="ignite-mark" width={size} height={size} viewBox="0 0 48 48" aria-hidden style={{ flex: 'none', display: 'block' }}>
        <g fill={FDN.coral}>
          <path d="M3 46 L3 35.2 Q3.8 28.2 12.4 26.6 L24 30.6 L24 33.6 L21.3 46 Z" />
          <circle cx="12.6" cy="17.6" r="7.3" />
        </g>
        <g fill={onDark ? FDN.tealBright : FDN.teal}>
          <path d="M45 46 L45 36.4 Q44.2 29.6 35.8 28.2 L24 30.6 L24 33.6 L26.7 46 Z" />
          <circle cx="34" cy="19.4" r="6.3" />
        </g>
        <path
          d="M4.6 8.4 L7.1 11 M11.9 4.2 L11.9 7.8 M19 8.2 L16.6 10.9"
          stroke={FDN.amber}
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
      {!markOnly && (
      <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
        <span
          className="ignite-name"
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: nameSize,
            fontWeight: 800,
            fontStretch: '88%',
            letterSpacing: '-0.005em',
            textTransform: 'uppercase',
            color: onDark ? '#FFFFFF' : FDN.ink,
            whiteSpace: 'nowrap',
          }}
        >
          Ignite Minds
        </span>
        <span
          className="ignite-sub"
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: subSize,
            fontWeight: 600,
            letterSpacing: '.24em',
            textTransform: 'uppercase',
            color: onDark ? 'rgba(255,255,255,.6)' : FDN.inkMuted,
            marginTop: Math.max(2, Math.round(size * 0.11)),
            whiteSpace: 'nowrap',
          }}
        >
          Foundation
        </span>
      </span>
      )}
    </span>
  );
}
