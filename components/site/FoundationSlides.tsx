'use client';
import { useEffect, useState } from 'react';
import { FOUNDATION_PHOTOS } from '../../lib/content';

const SLIDES: [string, string][] = [
  [FOUNDATION_PHOTOS.group, 'Ignite Minds programme participants on stage'],
  [FOUNDATION_PHOTOS.classroom, 'A classroom of students engaged in a lesson'],
  [FOUNDATION_PHOTOS.outdoors, 'Children learning outdoors'],
  [FOUNDATION_PHOTOS.mentorship, 'A mentorship session'],
  [FOUNDATION_PHOTOS.outreach, 'A community donation outreach'],
  [FOUNDATION_PHOTOS.scholarship, 'Scholarship recipients'],
];

/** The foundation's grayscale photo slider, shared by the hero and the home block. */
export function FoundationSlides({
  interval = 5200,
  objectPosition = '50% 35%',
}: {
  interval?: number;
  objectPosition?: string;
}) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => {
      if (!document.hidden) setI((n) => (n + 1) % SLIDES.length);
    }, interval);
    return () => clearInterval(id);
  }, [interval]);

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {SLIDES.map(([src, alt], k) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={src}
          src={src}
          alt={k === 0 ? alt : ''}
          style={{
            position: 'absolute',
            inset: 0,
            display: 'block',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition,
            filter: 'grayscale(1) contrast(1.12) brightness(.9)',
            opacity: k === i ? 1 : 0,
            transition: 'opacity 1.4s ease',
          }}
        />
      ))}
    </div>
  );
}
