'use client';
import type { CSSProperties } from 'react';
import { Icon } from './Icon';

const T: Record<string, [string, string]> = {
  success: ['circle-check', 'var(--green-100)'],
  info: ['info', 'var(--navy-200)'],
  error: ['info', '#F4B7B0'],
};

export function Toast({
  title,
  message,
  tone = 'success',
  onClose,
  style,
}: {
  title?: string;
  message?: string;
  tone?: 'success' | 'info' | 'error';
  onClose?: () => void;
  style?: CSSProperties;
}) {
  const [ic, c] = T[tone] || T.info;
  return (
    <div
      role="status"
      style={{
        display: 'flex',
        gap: 14,
        alignItems: 'flex-start',
        width: 380,
        maxWidth: '100%',
        padding: '16px 16px 16px 18px',
        borderRadius: 'var(--radius-lg)',
        background: 'var(--navy-900)',
        color: 'var(--white)',
        boxShadow: 'var(--shadow-3)',
        fontFamily: 'var(--font-sans)',
        ...style,
      }}
    >
      <span style={{ color: c, marginTop: 1 }}>
        <Icon name={ic} size={20} />
      </span>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
        <div style={{ fontSize: 15, fontWeight: 600 }}>{title}</div>
        {message && <div style={{ fontSize: 14, lineHeight: 1.5, color: 'var(--navy-200)' }}>{message}</div>}
      </div>
      {onClose && (
        <button
          onClick={onClose}
          aria-label="Dismiss"
          style={{ background: 'none', border: 0, color: 'var(--navy-200)', cursor: 'pointer', padding: 2 }}
        >
          <Icon name="x" size={16} />
        </button>
      )}
    </div>
  );
}
export default Toast;
