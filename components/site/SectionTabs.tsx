'use client';
import { useEffect, useRef, useState } from 'react';

const wrapStyle: React.CSSProperties = {
  display: 'flex',
  gap: 4,
  padding: 6,
  maxWidth: '100%',
  overflowX: 'auto',
  background: 'rgba(24,24,24,.72)',
  border: '1px solid rgba(255,255,255,.14)',
  borderRadius: 999,
  backdropFilter: 'blur(12px)',
  WebkitBackdropFilter: 'blur(12px)',
};

const base: React.CSSProperties = {
  height: 48,
  padding: '0 24px',
  display: 'flex',
  alignItems: 'center',
  border: 0,
  borderRadius: 999,
  fontFamily: 'var(--font-sans)',
  fontSize: 15,
  whiteSpace: 'nowrap',
  cursor: 'pointer',
  flex: 'none',
  transition: 'background 140ms, color 140ms',
};

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 112, behavior: 'smooth' });
}

/** Section nav with scroll-spy, as used on the inner-page heroes. */
export function SectionTabs({ label, items }: { label: string; items: [string, string][] }) {
  const [active, setActive] = useState(items[0]?.[0]);
  const lock = useRef(0);

  useEffect(() => {
    const spy = () => {
      if (Date.now() - lock.current < 1000) return;
      let cur = items[0][0];
      for (const [id] of items) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 180) cur = id;
      }
      setActive((a) => (a === cur ? a : cur));
    };
    spy();
    window.addEventListener('scroll', spy, { passive: true });
    window.addEventListener('resize', spy);
    return () => {
      window.removeEventListener('scroll', spy);
      window.removeEventListener('resize', spy);
    };
  }, [items]);

  return (
    <nav aria-label={`${label} sections`} className="no-scrollbar" style={wrapStyle}>
      {items.map(([id, text]) => {
        const on = active === id;
        return (
          <button
            key={id}
            type="button"
            aria-current={on ? true : undefined}
            className={on ? undefined : 'hv-tab'}
            onClick={() => {
              lock.current = Date.now();
              setActive(id);
              scrollToId(id);
            }}
            style={
              on
                ? { ...base, background: 'var(--gold-500)', color: '#0A0A0A', fontWeight: 600 }
                : { ...base, background: 'transparent', color: 'rgba(255,255,255,.78)', fontWeight: 500 }
            }
          >
            {text}
          </button>
        );
      })}
    </nav>
  );
}

/** Filter pills (Media / Insights / Contact heroes). */
export function FilterTabs({
  label,
  items,
  value,
  onChange,
  anchor,
}: {
  label: string;
  items: { id: string; label: string }[];
  value: string;
  onChange: (id: string) => void;
  anchor?: string;
}) {
  return (
    <nav aria-label={`${label} sections`} className="no-scrollbar" style={wrapStyle}>
      {items.map((it) => {
        const on = value === it.id;
        return (
          <button
            key={it.id}
            type="button"
            aria-current={on ? true : undefined}
            className={on ? undefined : 'hv-tab'}
            onClick={() => {
              onChange(it.id);
              if (anchor) scrollToId(anchor);
            }}
            style={
              on
                ? { ...base, background: 'var(--gold-500)', color: '#0A0A0A', fontWeight: 600 }
                : { ...base, background: 'transparent', color: 'rgba(255,255,255,.78)', fontWeight: 500 }
            }
          >
            {it.label}
          </button>
        );
      })}
    </nav>
  );
}
