'use client';
import { useState } from 'react';

type Option = string | { value: string; label: string; description?: string };

export function Radio({
  name,
  options = [],
  value,
  defaultValue,
  onChange,
  direction = 'column',
  variant = 'plain',
}: {
  name?: string;
  options?: Option[];
  value?: string;
  defaultValue?: string;
  onChange?: (v: string) => void;
  direction?: 'row' | 'column';
  variant?: 'plain' | 'card';
}) {
  const [inner, setInner] = useState<string | undefined>(defaultValue);
  const cur = value ?? inner;
  const pick = (v: string) => {
    setInner(v);
    onChange?.(v);
  };
  return (
    <div
      role="radiogroup"
      style={{
        display: 'flex',
        flexDirection: direction,
        gap: variant === 'card' ? 12 : 14,
        flexWrap: 'wrap',
        fontFamily: 'var(--font-sans)',
      }}
    >
      {options.map((o) => {
        const op = typeof o === 'string' ? { value: o, label: o, description: undefined } : o;
        const on = cur === op.value;
        return (
          <label
            key={op.value}
            onClick={() => pick(op.value)}
            style={{
              display: 'flex',
              gap: 12,
              alignItems: 'flex-start',
              cursor: 'pointer',
              ...(variant === 'card'
                ? {
                    flex: direction === 'row' ? '1 1 0' : undefined,
                    padding: '16px 18px',
                    borderRadius: 'var(--radius-md)',
                    border: '1.5px solid ' + (on ? 'var(--navy-900)' : 'var(--border-default)'),
                    background: on ? 'var(--navy-50)' : 'var(--white)',
                    transition: 'all var(--dur-fast) var(--ease-out)',
                  }
                : {}),
            }}
          >
            <input type="radio" name={name} value={op.value} checked={!!on} onChange={() => pick(op.value)} hidden readOnly />
            <span
              role="radio"
              aria-checked={on}
              style={{
                width: 22,
                height: 22,
                flex: 'none',
                marginTop: 1,
                borderRadius: '50%',
                border: '1.5px solid ' + (on ? 'var(--navy-900)' : 'var(--grey-400)'),
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'var(--white)',
              }}
            >
              {on && <span style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--navy-900)' }} />}
            </span>
            <span style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <span style={{ fontSize: 15, fontWeight: variant === 'card' ? 600 : 500, color: 'var(--ink)' }}>{op.label}</span>
              {op.description && <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{op.description}</span>}
            </span>
          </label>
        );
      })}
    </div>
  );
}
export default Radio;
