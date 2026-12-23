'use client';
import { useId, useState, type CSSProperties, type ReactNode, type TextareaHTMLAttributes } from 'react';
import { Field, boxStyle } from './Field';

export function Textarea({
  label,
  hint,
  error,
  required,
  disabled,
  id,
  rows = 5,
  style,
  ...rest
}: {
  label?: ReactNode;
  hint?: ReactNode;
  error?: string;
  style?: CSSProperties;
} & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const [f, setF] = useState(false);
  const auto = useId();
  const fid = id || auto;
  return (
    <Field label={label} hint={hint} error={error} id={fid} required={required}>
      <textarea
        id={fid}
        rows={rows}
        required={required}
        disabled={disabled}
        onFocus={() => setF(true)}
        onBlur={() => setF(false)}
        style={{ ...boxStyle(f, error, disabled), padding: '14px 16px', lineHeight: 1.55, resize: 'vertical', ...style }}
        {...rest}
      />
    </Field>
  );
}
export default Textarea;
