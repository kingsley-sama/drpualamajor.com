'use client';
import { useId, useState, type CSSProperties, type InputHTMLAttributes, type ReactNode } from 'react';
import { Field, boxStyle } from './Field';
import { Icon } from './Icon';

export function Input({
  label,
  hint,
  error,
  iconLeft,
  required,
  disabled,
  id,
  style,
  ...rest
}: {
  label?: ReactNode;
  hint?: ReactNode;
  error?: string;
  iconLeft?: string;
  style?: CSSProperties;
} & InputHTMLAttributes<HTMLInputElement>) {
  const [f, setF] = useState(false);
  const auto = useId();
  const fid = id || auto;
  return (
    <Field label={label} hint={hint} error={error} id={fid} required={required}>
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        {iconLeft && (
          <span style={{ position: 'absolute', left: 14, color: 'var(--grey-500)', display: 'flex' }}>
            <Icon name={iconLeft} size={18} />
          </span>
        )}
        <input
          id={fid}
          required={required}
          disabled={disabled}
          aria-invalid={!!error}
          onFocus={() => setF(true)}
          onBlur={() => setF(false)}
          style={{
            ...boxStyle(f, error, disabled),
            height: 50,
            padding: iconLeft ? '0 16px 0 42px' : '0 16px',
            ...style,
          }}
          {...rest}
        />
      </div>
    </Field>
  );
}
export default Input;
