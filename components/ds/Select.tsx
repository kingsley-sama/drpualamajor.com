'use client';
import { useId, useState, type CSSProperties, type ReactNode, type SelectHTMLAttributes } from 'react';
import { Field, boxStyle } from './Field';
import { Icon } from './Icon';

type Option = string | { value: string; label: string };

export function Select({
  label,
  hint,
  error,
  required,
  disabled,
  id,
  options = [],
  placeholder,
  value,
  defaultValue,
  onChange,
  style,
  ...rest
}: {
  label?: ReactNode;
  hint?: ReactNode;
  error?: string;
  options?: Option[];
  placeholder?: string;
  style?: CSSProperties;
} & Omit<SelectHTMLAttributes<HTMLSelectElement>, 'defaultValue' | 'value'> & {
    value?: string;
    defaultValue?: string;
  }) {
  const [f, setF] = useState(false);
  const auto = useId();
  const fid = id || auto;
  return (
    <Field label={label} hint={hint} error={error} id={fid} required={required}>
      <div style={{ position: 'relative' }}>
        <select
          id={fid}
          required={required}
          disabled={disabled}
          value={value}
          defaultValue={value === undefined ? defaultValue ?? (placeholder ? '' : undefined) : undefined}
          onChange={onChange}
          onFocus={() => setF(true)}
          onBlur={() => setF(false)}
          style={{
            ...boxStyle(f, error, disabled),
            height: 50,
            padding: '0 44px 0 16px',
            appearance: 'none',
            WebkitAppearance: 'none',
            cursor: 'pointer',
            ...style,
          }}
          {...rest}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((o) => {
            const op = typeof o === 'string' ? { value: o, label: o } : o;
            return (
              <option key={op.value} value={op.value}>
                {op.label}
              </option>
            );
          })}
        </select>
        <span style={{ position: 'absolute', right: 14, top: 15, pointerEvents: 'none', color: 'var(--navy-900)' }}>
          <Icon name="chevron-down" size={18} />
        </span>
      </div>
    </Field>
  );
}
export default Select;
