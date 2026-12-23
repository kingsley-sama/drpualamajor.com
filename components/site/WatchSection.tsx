'use client';
import { Eyebrow, Icon, Photo, TextLink } from '../ds';
import { VIDEOS } from '../../lib/content';
import { useSite } from './SiteProvider';

/** Home page "Watch & listen": one featured video plus three smaller ones. */
export function WatchSection() {
  const { play } = useSite();
  const featured = VIDEOS[0];
  const rest = VIDEOS.slice(1, 4);

  return (
    <section style={{ padding: 'var(--section-y) 0', background: 'var(--paper)' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--gutter)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 720 }}>
            <Eyebrow>Watch &amp; listen</Eyebrow>
            <h2 style={{ fontSize: 'var(--fs-display-l)', lineHeight: 'var(--lh-display-l)', letterSpacing: 'var(--ls-display-l)' }}>
              Keynotes, conversations and sermons.
            </h2>
          </div>
          <TextLink href="/media">View all videos</TextLink>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(min(340px,100%),1fr))',
            gap: 32,
            marginTop: 'var(--space-12)',
            alignItems: 'start',
          }}
        >
          <div
            onClick={() => play(featured)}
            className="span-2-wide"
            style={{ display: 'flex', flexDirection: 'column', gap: 18, cursor: 'pointer', minWidth: 0 }}
          >
            <div style={{ position: 'relative', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
              <Photo src={featured.image} ratio="16/9" placeholder={featured.placeholder} />
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
                <span
                  style={{
                    width: 84,
                    height: 84,
                    borderRadius: 999,
                    background: 'rgba(255,255,255,.94)',
                    color: '#0A0A0A',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: 'var(--shadow-3)',
                  }}
                >
                  <Icon name="play" size={30} />
                </span>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--gold-700)' }}>
                {featured.category}
              </span>
              <h3 style={{ fontSize: 'var(--fs-h3)', lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)' }}>{featured.title}</h3>
              <p style={{ color: 'var(--text-muted)', maxWidth: 620 }}>{featured.summary}</p>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24, minWidth: 0 }}>
            {rest.map((v) => (
              <div
                key={v.id}
                onClick={() => play(v)}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '140px minmax(0,1fr)',
                  gap: 16,
                  alignItems: 'center',
                  cursor: 'pointer',
                  paddingBottom: 24,
                  borderBottom: '1px solid var(--border-subtle)',
                }}
              >
                <div style={{ position: 'relative', borderRadius: 10, overflow: 'hidden' }}>
                  <Photo src={v.image} ratio="16/10" radius="10px" placeholder=" " />
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
                    <span
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 999,
                        background: 'rgba(255,255,255,.94)',
                        color: '#0A0A0A',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon name="play" size={16} />
                    </span>
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--gold-700)' }}>
                    {v.category}
                  </span>
                  <span style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.3, color: 'var(--navy-900)', letterSpacing: '-0.01em' }}>
                    {v.title}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
