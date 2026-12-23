import type { CSSProperties, ReactNode } from 'react';

export function Photo({
  src,
  alt = '',
  ratio = '4/3',
  radius = 'var(--radius-image)',
  caption,
  placeholder = 'Photo',
  position = 'center',
  style,
}: {
  src?: string;
  alt?: string;
  ratio?: string;
  radius?: string;
  caption?: ReactNode;
  placeholder?: ReactNode;
  position?: string;
  style?: CSSProperties;
}) {
  const box: CSSProperties = {
    aspectRatio: ratio,
    width: '100%',
    borderRadius: radius,
    overflow: 'hidden',
    background: 'var(--stone-100)',
    ...style,
  };
  return (
    <figure style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
      {src ? (
        <div style={box}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: position, display: 'block' }}
          />
        </div>
      ) : (
        <div
          style={{
            ...box,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundImage: 'repeating-linear-gradient(135deg, transparent 0 11px, rgba(12,35,64,.05) 11px 12px)',
            color: 'var(--grey-500)',
            fontFamily: 'var(--font-sans)',
            fontSize: 13,
            fontWeight: 500,
            letterSpacing: '.04em',
          }}
        >
          {placeholder}
        </div>
      )}
      {caption && (
        <figcaption style={{ fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--text-muted)', fontStyle: 'normal' }}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
export default Photo;
