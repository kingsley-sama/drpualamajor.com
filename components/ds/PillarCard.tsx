'use client';
import { useState } from 'react';
import { Icon } from './Icon';

export function PillarCard({
  number,
  title,
  body,
  icon = 'arrow-up-right',
  inverse = false,
}: {
  number?: string;
  title?: string;
  body?: string;
  icon?: string;
  inverse?: boolean;
}) {
  const [h, setH] = useState(false);
  return (
    <div
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        paddingTop: 24,
        borderTop: '1.5px solid ' + (h ? 'var(--gold-500)' : inverse ? 'rgba(255,255,255,.2)' : 'var(--navy-900)'),
        transition: 'border-color var(--dur-base) var(--ease-out)',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: 'var(--font-sans)',
          fontSize: 14,
          fontWeight: 600,
          letterSpacing: '.08em',
          color: inverse ? 'var(--gold-300)' : 'var(--gold-700)',
        }}
      >
        {number}
        <span
          style={{
            color: inverse ? 'var(--white)' : 'var(--navy-900)',
            transform: h ? 'translate(2px,-2px)' : 'none',
            transition: 'transform var(--dur-base) var(--ease-out)',
          }}
        >
          <Icon name={icon} size={20} />
        </span>
      </div>
      <h3
        style={{
          fontSize: 22,
          lineHeight: 1.25,
          letterSpacing: '-0.015em',
          fontWeight: 700,
          color: inverse ? 'var(--white)' : 'var(--navy-900)',
          margin: 0,
        }}
      >
        {title}
      </h3>
      {body && (
        <p style={{ fontSize: 15, lineHeight: 1.6, color: inverse ? 'var(--navy-200)' : 'var(--text-muted)', margin: 0 }}>
          {body}
        </p>
      )}
    </div>
  );
}
export default PillarCard;
