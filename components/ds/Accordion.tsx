'use client';
import { useState } from 'react';
import { Icon } from './Icon';

export function Accordion({
  items = [],
  defaultOpen = 0,
  allowMultiple = false,
}: {
  items?: { question: string; answer: string }[];
  defaultOpen?: number | null;
  allowMultiple?: boolean;
}) {
  const [open, setOpen] = useState<number[]>(defaultOpen === null ? [] : [defaultOpen]);
  const toggle = (i: number) =>
    setOpen((o) => (o.includes(i) ? o.filter((x) => x !== i) : allowMultiple ? [...o, i] : [i]));
  return (
    <div style={{ borderTop: '1px solid var(--border-default)' }}>
      {items.map((it, i) => {
        const on = open.includes(i);
        return (
          <div key={i} style={{ borderBottom: '1px solid var(--border-default)' }}>
            <button
              type="button"
              aria-expanded={on}
              onClick={() => toggle(i)}
              style={{
                width: '100%',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 24,
                padding: '24px 0',
                background: 'none',
                border: 0,
                cursor: 'pointer',
                textAlign: 'left',
                fontFamily: 'var(--font-sans)',
                fontSize: 19,
                fontWeight: 600,
                letterSpacing: '-0.01em',
                color: 'var(--navy-900)',
              }}
            >
              {it.question}
              <span
                style={{
                  width: 36,
                  height: 36,
                  flex: 'none',
                  borderRadius: '50%',
                  border: '1px solid ' + (on ? 'var(--navy-900)' : 'var(--border-default)'),
                  background: on ? 'var(--navy-900)' : 'transparent',
                  color: on ? 'var(--white)' : 'var(--navy-900)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all var(--dur-base) var(--ease-out)',
                }}
              >
                <Icon name={on ? 'minus' : 'plus'} size={16} />
              </span>
            </button>
            <div
              style={{
                display: 'grid',
                gridTemplateRows: on ? '1fr' : '0fr',
                transition: 'grid-template-rows var(--dur-slow) var(--ease-out)',
              }}
            >
              <div style={{ overflow: 'hidden' }}>
                <div style={{ paddingBottom: 24, paddingRight: 60, fontSize: 16, lineHeight: 1.65, color: 'var(--text-muted)' }}>
                  {it.answer}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
export default Accordion;
