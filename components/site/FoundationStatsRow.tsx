'use client';
import { useRef } from 'react';
import { CountUp, useInView } from './CountUp';
import { FDN } from '../../lib/foundation-theme';

const STATS: { to: number; prefix?: string; suffix: string; label: string; colour: string }[] = [
  { to: 50, prefix: '₦', suffix: 'M+', label: 'Contributed', colour: FDN.coral },
  { to: 30, suffix: '+', label: 'Scholarships facilitated', colour: FDN.amber },
  { to: 5000, suffix: '+', label: 'Youth empowered', colour: FDN.teal },
];

/** The coloured figures beneath "Who we are", counting up on first view. */
export function FoundationStatsRow() {
  const row = useRef<HTMLDivElement | null>(null);
  const shown = useInView(row);

  return (
    <div
      ref={row}
      style={{
        display: 'grid',
        // fixed three columns: the figures stay on one line at every width,
        // and the type scales down instead of the row wrapping
        gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
        gap: 'clamp(4px,1.2vw,32px)',
        paddingTop: 8,
      }}
    >
      {STATS.map((s) => (
        <div key={s.label} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <CountUp
            to={s.to}
            prefix={s.prefix}
            suffix={s.suffix}
            run={shown}
            style={{
              fontSize: 'clamp(20px,6.6vw,40px)',
              fontWeight: 700,
              letterSpacing: '-0.025em',
              lineHeight: 1.05,
              color: s.colour,
              whiteSpace: 'nowrap',
            }}
          />
          <span style={{ fontSize: 'clamp(12px,1.15vw,14px)', lineHeight: 1.35, color: FDN.inkMuted }}>{s.label}</span>
        </div>
      ))}
    </div>
  );
}
