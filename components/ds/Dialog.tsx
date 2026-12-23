'use client';
import { useEffect, type ReactNode } from 'react';
import { IconButton } from './IconButton';

export function Dialog({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  width = 560,
}: {
  open?: boolean;
  onClose?: () => void;
  title?: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  width?: number;
}) {
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 'var(--z-dialog)' as unknown as number,
        background: 'rgba(7,22,41,.55)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
      }}
    >
      <div
        role="dialog"
        aria-modal
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: width,
          maxHeight: '90vh',
          overflow: 'auto',
          background: 'var(--white)',
          borderRadius: 'var(--radius-xl)',
          boxShadow: 'var(--shadow-3)',
          padding: 40,
          position: 'relative',
          fontFamily: 'var(--font-sans)',
        }}
      >
        <div style={{ position: 'absolute', top: 16, right: 16 }}>
          <IconButton icon="x" label="Close" onClick={onClose} size="sm" />
        </div>
        {title && (
          <h3
            style={{
              fontSize: 'var(--fs-h3)',
              lineHeight: 1.2,
              letterSpacing: '-0.015em',
              fontWeight: 700,
              color: 'var(--navy-900)',
              margin: '0 40px 8px 0',
            }}
          >
            {title}
          </h3>
        )}
        {description && (
          <p style={{ fontSize: 16, lineHeight: 1.6, color: 'var(--text-muted)', margin: '0 0 24px' }}>{description}</p>
        )}
        {children}
        {footer && <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, marginTop: 32 }}>{footer}</div>}
      </div>
    </div>
  );
}
export default Dialog;
