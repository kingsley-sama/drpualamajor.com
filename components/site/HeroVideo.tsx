'use client';
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { heroPoster, heroSources, type HeroClip, type HeroCut } from '../../lib/content';

/**
 * Background hero footage, in the cut that matches the screen it lands on,
 * looping without the seam a plain `loop` attribute leaves behind.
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

/**
 * How long before the end the next pass starts, and how long the two overlap.
 * Long enough to hide the hand-off, short enough that the repeated moment
 * reads as a dissolve rather than a stutter.
 */
const OVERLAP = 0.45;
const FADE_MS = 420;
/**
 * Re-parking is deliberately later than the fade. At exactly FADE_MS the two
 * race, and when the park wins the outgoing element shows frame 0 through the
 * last sliver of its own opacity.
 */
const PARK_MS = FADE_MS + 150;

function subscribe(onChange: () => void) {
  const queries = [PORTRAIT, TABLET, REDUCED].map((q) => window.matchMedia(q));
  queries.forEach((q) => q.addEventListener('change', onChange));
  return () => queries.forEach((q) => q.removeEventListener('change', onChange));
}

/**
 * The screen's shape, and whether this visitor should be sent moving footage
 * at all, as one string: useSyncExternalStore compares snapshots by value, so
 * returning an object here would re-render forever.
 *
 * Shape is resolved even when the clip will not play, because the still shown
 * instead needs to match the screen as closely as the video would.
 */
function readScreen(): string {
  const shape: HeroCut = window.matchMedia(PORTRAIT).matches
    ? 'portrait'
    : window.matchMedia(TABLET).matches
      ? 'tablet'
      : 'landscape';
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  const spare =
    window.matchMedia(REDUCED).matches ||
    !!connection?.saveData ||
    /^(slow-)?2g$/.test(connection?.effectiveType ?? '');
  return `${shape}:${spare ? 'still' : 'play'}`;
}

/**
 * The server cannot measure the screen, so it renders the wide still. The
 * client's first render uses this same value and then corrects itself, which
 * is what useSyncExternalStore's server snapshot is for — no hydration
 * mismatch, and never a blank hero.
 */
const SERVER_SCREEN = 'landscape:still';

/**
 * A pair of elements playing the same clip in turn.
 *
 * A single element with `loop` set seeks back to zero at the end, and that
 * seek flushes the decoder: about two dropped frames, every pass. Here the
 * element that is about to run out hands over to its twin, which has been
 * sitting decoded on frame 0 the whole time, and only rewinds once it is
 * safely out of sight — so the seek still happens, but never on screen.
 *
 * Mounted under a key of the cut, so a change of cut resets the pair.
 */
function LoopingPair({
  sources,
  poster,
  style,
  className,
}: {
  sources: { src: string; type: string }[];
  poster: string;
  style: React.CSSProperties;
  className?: string;
}) {
  const els = useRef<(HTMLVideoElement | null)[]>([null, null]);
  const swapping = useRef(false);
  /**
   * The twin only gets a src once the first element has the whole clip, so its
   * request is a cache hit rather than a second download competing with the
   * first. Until then the first loops on its own, seam and all.
   */
  const [twinReady, setTwinReady] = useState(false);
  const [front, setFront] = useState(0);

  /** Hand over to the other element, already decoded and waiting at 0. */
  const handOver = useCallback((fromIndex: number) => {
    if (swapping.current) return;
    const from = els.current[fromIndex];
    const to = els.current[fromIndex === 0 ? 1 : 0];
    // HAVE_ENOUGH_DATA, not merely a decoded first frame: handing over to an
    // element that still has to fetch just moves the stall into view.
    if (!from || !to || to.readyState < 4) return;
    swapping.current = true;
    // timeupdate only fires about four times a second, so the hand-over can
    // begin as little as 0.2s from the end — less than the fade. Dropping
    // loop lets the outgoing element run out and hold its final frame instead
    // of snapping back to frame 0 while it is still half visible.
    from.loop = false;
    void to.play().catch(() => {});
    setFront(fromIndex === 0 ? 1 : 0);
    window.setTimeout(() => {
      from.pause();
      try {
        from.currentTime = 0;
      } catch {
        /* a detached element can refuse the seek; the next pass re-parks it */
      }
      // Restored for its next turn in front, and as the safety net if the twin
      // is ever not buffered enough to be handed to.
      from.loop = true;
      swapping.current = false;
    }, PARK_MS);
  }, []);

  useEffect(() => {
    const first = els.current[0];
    if (!first) return;

    // Autoplay is only permitted while muted, and iOS additionally needs the
    // attribute present in the DOM, not just the property set.
    first.muted = true;
    first.setAttribute('playsinline', '');

    // Waiting for a playable buffer avoids the stall that starting at the
    // first decoded frame produced: it began, then immediately re-buffered.
    // This runs once — re-parking an element fires canplay again, and playing
    // on that would wake the element we just put to sleep behind the other.
    let started = false;
    const start = () => {
      if (started || first.readyState < 3) return;
      started = true;
      first.removeEventListener('canplay', start);
      void first.play().catch(() => {});
    };
    const markReady = () => setTwinReady(true);

    start();
    first.addEventListener('canplay', start);
    first.addEventListener('canplaythrough', markReady);
    return () => {
      first.removeEventListener('canplay', start);
      first.removeEventListener('canplaythrough', markReady);
    };
  }, []);

  /** Park the twin on its first frame so the hand-over never has to seek. */
  useEffect(() => {
    const twin = els.current[1];
    if (!twinReady || !twin) return;
    twin.muted = true;
    twin.setAttribute('playsinline', '');
    const park = () => {
      if (twin.paused && twin.currentTime !== 0) twin.currentTime = 0;
    };
    twin.addEventListener('loadeddata', park);
    park();
    return () => twin.removeEventListener('loadeddata', park);
  }, [twinReady]);

  return (
    <>
      {[0, 1].map((i) => (
        <video
          key={i}
          ref={(el) => {
            els.current[i] = el;
          }}
          poster={i === 0 ? poster : undefined}
          muted
          playsInline
          preload="auto"
          // Kept on both as the safety net: if the twin is ever not buffered
          // enough to take over, the clip still repeats on its own — with the
          // old seam, but never stopping dead on a frozen frame.
          loop
          aria-hidden
          className={className}
          onTimeUpdate={
            twinReady
              ? (e) => {
                  const v = e.currentTarget;
                  if (i !== front || !v.duration) return;
                  if (v.duration - v.currentTime <= OVERLAP) handOver(i);
                }
              : undefined
          }
          style={{
            ...style,
            opacity: i === front ? 1 : 0,
            transition: `opacity ${FADE_MS}ms linear`,
          }}
        >
          {/* the twin stays empty until the first element has the file cached */}
          {(i === 0 || twinReady) &&
            sources.map((s) => <source key={s.src} src={s.src} type={s.type} />)}
        </video>
      ))}
    </>
  );
}

export function HeroVideo({
  clip,
  poster,
  style,
  posterStyle,
  className,
}: {
  clip: HeroClip;
  /** Overrides the still taken from the clip itself. */
  poster?: string;
  style?: React.CSSProperties;
  /**
   * Overrides `style` for the poster fallback. A poster is usually a single
   * fixed-ratio still, so it may need an object-position the video does not:
   * the video's cuts already match the screen and crop almost nothing.
   */
  posterStyle?: React.CSSProperties;
  className?: string;
}) {
  const screen = useSyncExternalStore(subscribe, readScreen, () => SERVER_SCREEN);
  const [cut, mode] = screen.split(':') as [HeroCut, 'still' | 'play'];
  const still = heroPoster(clip, cut);

  const base: React.CSSProperties = {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    ...style,
  };

  if (mode === 'still') {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={poster ?? still}
        alt=""
        fetchPriority="high"
        className={className}
        style={{ ...base, ...posterStyle }}
      />
    );
  }

  return (
    // Keyed by the cut so a change of screen shape builds a fresh pair: React
    // clears their state for us, which an effect would otherwise have to undo.
    <LoopingPair key={cut} sources={heroSources(clip, cut)} poster={poster ?? still} style={base} className={className} />
  );
}
