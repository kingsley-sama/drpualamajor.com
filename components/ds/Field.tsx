import type { CSSProperties, ReactNode } from 'react';

export function Field({
  label,
  hint,
  error,
  id,
  required,
  children,
}: {
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  id?: string;
  required?: boolean;
  children?: ReactNode;
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontFamily: 'var(--font-sans)' }}>
      {label && (
        <label htmlFor={id} style={{ fontSize: 14, fontWeight: 600, color: 'var(--navy-900)' }}>
          {label}
          {required && <span style={{ color: 'var(--gold-600)', marginLeft: 3 }}>*</span>}
        </label>
      )}
      {children}
      {(error || hint) && (
        <div style={{ fontSize: 13, lineHeight: 1.4, color: error ? 'var(--status-error)' : 'var(--text-muted)' }}>
          {error || hint}
        </div>
      )}
    </div>
  );
}

export function boxStyle(focus?: boolean, error?: unknown, disabled?: boolean): CSSProperties {
  return {
    width: '100%',
    border: '1px solid ' + (error ? 'var(--status-error)' : focus ? 'var(--navy-900)' : 'var(--border-default)'),
    borderRadius: 'var(--radius-input)',
    background: disabled ? 'var(--stone-100)' : 'var(--white)',
    boxShadow: focus ? '0 0 0 4px ' + (error ? 'var(--red-100)' : 'var(--navy-100)') : 'none',
    transition: 'border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)',
    fontFamily: 'var(--font-sans)',
    fontSize: 16,
    color: 'var(--ink)',
    outline: 'none',
  };
}
