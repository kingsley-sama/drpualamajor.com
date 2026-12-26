'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Badge } from './Badge';

export function ArticleCard({
  image,
  category,
  title,
  excerpt,
  date,
  readTime,
  href = '#',
  layout = 'vertical',
}: {
  image?: string;
  category?: string;
  title?: string;
  excerpt?: string;
  date?: string;
  readTime?: string;
  href?: string;
  layout?: 'vertical' | 'horizontal';
}) {
  const [h, setH] = useState(false);
  const row = layout === 'horizontal';
  return (
    <Link
      href={href}
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        display: 'flex',
        flexDirection: row ? 'row' : 'column',
        gap: row ? 28 : 20,
        textDecoration: 'none',
        color: 'inherit',
        cursor: 'pointer',
      }}
    >
      <div
        style={{
          aspectRatio: row ? '4/3' : '3/2',
          width: row ? '42%' : '100%',
          flex: 'none',
          borderRadius: 'var(--radius-image)',
          overflow: 'hidden',
          background: 'var(--stone-100)',
        }}
      >
        {image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt=""
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: h ? 'scale(1.03)' : 'none',
              transition: 'transform var(--dur-slow) var(--ease-out)',
            }}
          />
        )}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, justifyContent: row ? 'center' : undefined }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            fontFamily: 'var(--font-sans)',
            fontSize: 13,
            color: 'var(--text-muted)',
          }}
        >
          {category && <Badge tone="tint">{category}</Badge>}
          {[date, readTime].filter(Boolean).join(' · ')}
        </div>
        <h3
          style={{
            fontSize: 22,
            lineHeight: 1.25,
            letterSpacing: '-0.015em',
            fontWeight: 700,
            color: 'var(--navy-900)',
            margin: 0,
            // textDecorationLine, not the textDecoration shorthand: mixing the
            // shorthand with the longhands below makes React warn, because on
            // a rerender the shorthand can reset what the longhands set.
            textDecorationLine: h ? 'underline' : 'none',
            textDecorationColor: 'var(--gold-500)',
            textDecorationThickness: 1.5,
            textUnderlineOffset: 4,
          }}
        >
          {title}
        </h3>
        {excerpt && (
          <p
            style={{
              fontSize: 15,
              lineHeight: 1.6,
              color: 'var(--text-muted)',
              margin: 0,
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {excerpt}
          </p>
        )}
      </div>
    </Link>
  );
}
export default ArticleCard;
