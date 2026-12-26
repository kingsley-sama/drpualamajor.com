'use client';
import { useMemo, useState } from 'react';
import { Badge, Icon, Photo } from '../ds';
import { MEDIA_CATEGORIES, R, VIDEOS } from '../../lib/content';
import { HeroVideo } from './HeroVideo';
import { PageHero } from './PageHero';
import { Reveal } from './Reveal';
import { FilterTabs } from './SectionTabs';
import { useSite } from './SiteProvider';

/**
 * The ministry hero: the church footage from R2, in the cut that fits the
 * screen, over the preaching photograph as its poster. The photo keeps its own
 * object-position, which was framed for a single fixed-ratio still.
 *
 * Not to be confused with ministry_video.mp4 in the media folder: that is the
 * full 9.3-minute message, still 555MB and not faststart-encoded, so it is
 * unusable on the web until it is transcoded.
 */
function MinistryHeroMedia() {
  return (
    <HeroVideo
      clip="church"
      poster={R.ministryPreaching}
      posterStyle={{ objectPosition: '50% 32%' }}
    />
  );
}

export function MediaView() {
  const [cat, setCat] = useState('all');
  const { play } = useSite();

  const list = useMemo(() => VIDEOS.filter((v) => cat === 'all' || v.category === cat), [cat]);
  const featured = list[0];
  const rest = list.slice(1);

  const tabs = [{ id: 'all', label: 'All' }, ...MEDIA_CATEGORIES.map((c) => ({ id: c, label: c }))];

  return (
    <>
      <PageHero
        eyebrow="Ministry"
        title={
          <>
            Conversations and <span style={{ color: 'var(--gold-500)' }}>Sermons</span>
          </>
        }
        lead="Every talk, interview and message in one place — on leadership, health equity, faith and purpose."
        className="ministry-hero"
        media={<MinistryHeroMedia />}
        // Dr. Amajor stands high and left in this footage, so the centred
        // headline crossed his head at the default spacing.
        tabsSpace="clamp(20px,2.2vw,30px)"
        tabs={<FilterTabs label="Media" items={tabs} value={cat} onChange={setCat} anchor="media-list" />}
      />

      <section id="media-list" style={{ padding: 'var(--section-y-after-hero) 0 var(--section-y)', scrollMarginTop: 112 }}>
        <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--gutter)' }}>
          {featured && (
            <Reveal
              onClick={() => play(featured)}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit,minmax(min(380px,100%),1fr))',
                gap: 'clamp(28px,4vw,56px)',
                alignItems: 'center',
                cursor: 'pointer',
              }}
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
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <Badge tone="tint">Featured</Badge>
                <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--gold-700)' }}>
                  {featured.category}
                </span>
                <h2 style={{ fontSize: 'var(--fs-h2)', lineHeight: 'var(--lh-h2)', letterSpacing: 'var(--ls-h2)' }}>{featured.title}</h2>
                <p style={{ color: 'var(--text-muted)' }}>{featured.summary}</p>
              </div>
            </Reveal>
          )}
          <Reveal
            delay={90}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(min(300px,100%),1fr))',
              gap: '40px 32px',
              marginTop: 'var(--space-16)',
              paddingTop: 'var(--space-12)',
              borderTop: '1px solid var(--border-subtle)',
            }}
          >
            {rest.map((v) => (
              <div key={v.id} onClick={() => play(v)} style={{ display: 'flex', flexDirection: 'column', gap: 16, cursor: 'pointer', minWidth: 0 }}>
                <div style={{ position: 'relative', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
                  <Photo src={v.image} ratio="16/9" placeholder={v.placeholder} />
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
                    <span
                      style={{
                        width: 56,
                        height: 56,
                        borderRadius: 999,
                        background: 'rgba(255,255,255,.94)',
                        color: '#0A0A0A',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: 'var(--shadow-2)',
                      }}
                    >
                      <Icon name="play" size={20} />
                    </span>
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--gold-700)' }}>
                    {v.category}
                  </span>
                  <span style={{ fontSize: 20, fontWeight: 700, lineHeight: 1.3, color: 'var(--navy-900)', letterSpacing: '-0.01em' }}>
                    {v.title}
                  </span>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
