'use client';
import { useEffect, useRef, useSyncExternalStore } from 'react';
import { heroSources, type HeroClip, type HeroCut } from '../../lib/content';

/**
 * Background hero footage, in the cut that matches the screen it lands on.
 *
 * The three cuts are 9:16, 4:3 and 16:9, so the cut is chosen by the
 * viewport's own aspect ratio rather than its width: a phone held sideways
 * wants the landscape cut even though it is narrow, and a narrow desktop
 * window wants it too. Choosing by width alone gets both of those wrong.
 *
 * Nothing is fetched when the visitor asks for reduced motion or is on a
 * metered connection; they get the poster frame, which the element shows
 * anyway until the first video frame decodes.
 */
const PORTRAIT = '(max-aspect-ratio: 17/20)';
const TABLET = '(max-aspect-ratio: 7/5)';
const REDUCED = '(prefers-reduced-motion: reduce)';

function subscribe(onChange: () => void) {
  const queries = [PORTRAIT, TABLET, REDUCED].map((q) => window.matchMedia(q));
  queries.forEach((q) => q.addEventListener('change', onChange));
  return () => queries.forEach((q) => q.removeEventListener('change', onChange));
}

/** The cut to use, or null when this visitor should not be sent video at all. */
function pickCut(): HeroCut | null {
  if (window.matchMedia(REDUCED).matches) return null;
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (connection?.saveData || /^(slow-)?2g$/.test(connection?.effectiveType ?? '')) return null;
  if (window.matchMedia(PORTRAIT).matches) return 'portrait';
  if (window.matchMedia(TABLET).matches) return 'tablet';
  return 'landscape';
}

export function HeroVideo({
  clip,
  poster,
  style,
  posterStyle,
  className,
}: {
  clip: HeroClip;
  poster: string;
  style?: React.CSSProperties;
  /**
   * Overrides `style` for the poster fallback. A poster is usually a single
   * fixed-ratio still, so it may need an object-position the video does not:
   * the video's cuts already match the screen and crop almost nothing.
   */
  posterStyle?: React.CSSProperties;
  className?: string;
}) {
  const video = useRef<HTMLVideoElement | null>(null);
  // Server and first client paint agree on null, so the poster is the markup
  // the page ships with; the cut is resolved once the media queries can run.
  const cut = useSyncExternalStore(subscribe, pickCut, () => null);

  useEffect(() => {
    const el = video.current;
    if (!el || !cut) return;
    // Autoplay is only permitted while muted, and iOS additionally needs the
    // attribute present in the DOM, not just the property set.
    el.muted = true;
    el.setAttribute('playsinline', '');
    el.play().catch(() => {});
  }, [cut]);

  const base: React.CSSProperties = {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    ...style,
  };

  if (!cut) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={poster}
        alt=""
        fetchPriority="high"
        className={className}
        style={{ ...base, ...posterStyle }}
      />
    );
  }

  return (
    // The key forces a fresh element when the cut changes: swapping <source>
    // children on a live <video> is ignored until load() is called.
    <video
      key={cut}
      ref={video}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden
      className={className}
      style={base}
    >
      {heroSources(clip, cut).map((s) => (
        <source key={s.src} src={s.src} type={s.type} />
      ))}
    </video>
  );
}
