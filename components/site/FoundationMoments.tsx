'use client';
import { useMemo, useState } from 'react';
import { FOUNDATION_PHOTOS } from '../../lib/content';
import { FDN } from '../../lib/foundation-theme';
import { SwashHeading } from './Swash';

/**
 * Categories are inferred from the captions the photos already carried.
 * Correct any that are mislabelled — the tags live here.
 */
const PHOTOS: { src: string; alt: string; category: string; wide?: boolean }[] = [
  { src: FOUNDATION_PHOTOS.group, alt: 'Programme participants on stage', category: 'Community' },
  { src: FOUNDATION_PHOTOS.classroom, alt: 'A classroom of students engaged in a lesson', category: 'Education' },
  { src: FOUNDATION_PHOTOS.outdoors, alt: 'Children learning outdoors', category: 'Education' },
  { src: FOUNDATION_PHOTOS.mentorship, alt: 'A mentorship session with young people', category: 'Mentorship' },
  { src: FOUNDATION_PHOTOS.outreach, alt: 'A community donation outreach', category: 'Outreach', wide: true },
  { src: FOUNDATION_PHOTOS.scholarship, alt: 'Scholarship recipients', category: 'Outreach', wide: true },
  { src: FOUNDATION_PHOTOS.who, alt: 'Programme participants', category: 'Community' },
];

const CATEGORIES = ['All', 'Education', 'Mentorship', 'Outreach', 'Community'];

export function FoundationMoments() {
  const [category, setCategory] = useState('All');
  const shown = useMemo(() => PHOTOS.filter((p) => category === 'All' || p.category === category), [category]);

  return (
    <section id="fdn-moments" style={{ padding: 'var(--section-y) 0', background: FDN.page, scrollMarginTop: 112 }}>
      <div
        style={{
          maxWidth: 'var(--container-max)',
          margin: '0 auto',
          padding: '0 var(--gutter)',
          display: 'flex',
          flexDirection: 'column',
          gap: 'clamp(24px,3vw,36px)',
          alignItems: 'center',
        }}
      >
        <SwashHeading align="center" swashWidth={230}>
          Our Moments
        </SwashHeading>
        <p style={{ fontSize: 17, lineHeight: 1.6, color: FDN.inkMuted, margin: 0, textAlign: 'center', maxWidth: 560 }}>
          Snapshots of hope, learning and impact from our programmes.
        </p>
        <div className="scroll-fade no-scrollbar" style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center', maxWidth: '100%' }}>
          {CATEGORIES.map((c) => {
            const on = category === c;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={on}
                onClick={() => setCategory(c)}
                className={on ? undefined : 'fdn-pill'}
                style={{
                  height: 40,
                  padding: '0 20px',
                  borderRadius: 999,
                  border: 0,
                  cursor: 'pointer',
                  fontFamily: 'var(--font-sans)',
                  fontSize: 14,
                  fontWeight: 600,
                  background: on ? FDN.tealBright : FDN.coralSoft,
                  color: on ? FDN.dark : FDN.coralDark,
                  transition: 'background 140ms, color 140ms',
                }}
              >
                {c}
              </button>
            );
          })}
        </div>
        <div className="fdn-gallery" style={{ width: '100%' }}>
          {shown.map((p) => (
            <div
              key={p.src}
              className={p.wide && category === 'All' ? 'wide' : undefined}
              style={{ borderRadius: 16, overflow: 'hidden', background: FDN.coralSoft }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          ))}
        </div>
        <p style={{ fontSize: 13, fontStyle: 'italic', lineHeight: 1.5, color: FDN.inkMuted, margin: 0, textAlign: 'center' }}>
          Some projects were executed through partner organizations and supported by Dr. Paul Amajor and Ignite Minds
          Foundation.
        </p>
      </div>
    </section>
  );
}
