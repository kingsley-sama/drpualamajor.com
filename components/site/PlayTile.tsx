'use client';
import { Button, Icon, Photo } from '../ds';
import { VIDEOS } from '../../lib/content';
import { useSite } from './SiteProvider';

/** "Watch the reel" button — opens the showreel in the site-wide player. */
export function WatchReelButton({ size = 'lg' }: { size?: 'sm' | 'md' | 'lg' }) {
  const { play } = useSite();
  return (
    <Button size={size} variant="secondary" iconLeft="play" onClick={() => play(VIDEOS[0])}>
      Watch the reel
    </Button>
  );
}

/** Clickable photo tile with a play badge, wired to the showreel. */
export function ReelTile({ src, alt, ratio = '16/10', badge = 76 }: { src?: string; alt?: string; ratio?: string; badge?: number }) {
  const { play } = useSite();
  return (
    <div
      onClick={() => play(VIDEOS[0])}
      style={{ position: 'relative', borderRadius: 'var(--radius-lg)', overflow: 'hidden', cursor: 'pointer' }}
    >
      <Photo src={src} ratio={ratio} alt={alt} />
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
        <span
          style={{
            width: badge,
            height: badge,
            borderRadius: 999,
            background: 'rgba(255,255,255,.94)',
            color: '#0A0A0A',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'var(--shadow-3)',
          }}
        >
          <Icon name="play" size={Math.round(badge * 0.37)} />
        </span>
      </div>
    </div>
  );
}
