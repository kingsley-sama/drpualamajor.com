'use client';
import { useEffect, useRef, useState } from 'react';

/**
 * A block that rises and fades in once, the first time it reaches the fold.
 *
 * This renders the element it is given rather than wrapping one, so it can
 * take the place of a div already in the markup without adding a box: half of
 * these sit directly inside a grid or flex container, where an extra wrapper
 * would become the item and break the layout.
 *
 * The revealed flag is React state rather than a DOM attribute poked in from
 * outside. An observer in the layout looked simpler, but page content hydrates
 * inside its own Suspense boundary and can still be in flight when a layout
 * effect runs — marking those nodes early is a hydration mismatch, which React
 * reports and does not patch up.
 */
export function Reveal({
  delay = 0,
  style,
  children,
  ...rest
}: React.HTMLAttributes<HTMLDivElement> & { delay?: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  // Matches the server's hidden state, so the first client render agrees.
  const [state, setState] = useState<'hidden' | 'in' | 'instant'>('hidden');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Without an observer the content simply is: never left invisible. Set on
    // a later tick rather than in the effect body, which would be a cascading
    // render — and this is a fallback, so a frame's delay costs nothing.
    if (typeof IntersectionObserver === 'undefined') {
      const t = window.setTimeout(() => setState('instant'), 0);
      return () => window.clearTimeout(t);
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Anything now above the viewport counts as seen. A jump — an
          // in-page anchor, a restored scroll position, find-in-page — can
          // carry a block from below the fold to above it without ever being
          // observed as intersecting, and it would stay invisible for as long
          // as the page is open. Content jumped past should just be there, so
          // it appears with no animation to catch up on.
          const passed = entry.boundingClientRect.bottom <= 0;
          if (!entry.isIntersecting && !passed) continue;
          setState(passed ? 'instant' : 'in');
          io.disconnect();
        }
      },
      // A margin off the bottom means a block starts moving once its top edge
      // is properly clear of the fold, not the instant a pixel of it shows.
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reveal=""
      data-revealed={state === 'hidden' ? undefined : ''}
      data-reveal-instant={state === 'instant' ? '' : undefined}
      style={delay ? ({ '--reveal-delay': `${delay}ms`, ...style } as React.CSSProperties) : style}
      {...rest}
    >
      {children}
    </div>
  );
}
