'use client';
import { IconButton } from '../ds';
import { useSite } from './SiteProvider';

export function ShareRow() {
  const { showToast } = useSite();
  const share = () => showToast('Link copied', 'Share link copied to your clipboard.');
  return (
    <div style={{ display: 'flex', gap: 4 }}>
      <IconButton icon="linkedin" label="Share on LinkedIn" size="sm" onClick={share} />
      <IconButton icon="facebook" label="Share on Facebook" size="sm" onClick={share} />
      <IconButton icon="mail" label="Share by email" size="sm" onClick={share} />
    </div>
  );
}
