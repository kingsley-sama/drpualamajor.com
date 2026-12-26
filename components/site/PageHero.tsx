import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

const sectionStyle: React.CSSProperties = {
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'flex-end',
  overflow: 'hidden',
  background: '#000000',
};



/** The shared inner-page hero: full-bleed photo, eyebrow, headline, lead and a tab bar. */
export function PageHero({
  eyebrow,
  title,
  lead,
  image,
  /** Portrait-shaped alternative used on phones, where a wide crop has nothing left. */
  imageMobile,
  imageAlt = '',
  /** Focal point for the hero photo; portraits need the face held high. */
  imagePosition = 'center',
  /** Shorten the band when the photo is wide, so less of it is cropped away. */
  minHeight,
  paddingTop,
  className = '',
  align = 'center',
  media,
  shade,
  /** Softens the scrim by carrying contrast on the type itself. */
  textShadow = false,
  tabs,
  /**
   * Space above and below the tab bar. The copy sits at the bottom of the
   * band, so a smaller value here is what lets the headline ride lower in the
   * frame — worth passing when the subject's head is high in the shot and the
   * type would otherwise cross their face.
   */
  tabsSpace = 'clamp(40px,5vw,64px)',
}: {
  eyebrow: string;
  title: ReactNode;
  lead: string;
  image?: string;
  imageMobile?: string;
  imageAlt?: string;
  imagePosition?: string;
  minHeight?: string;
  paddingTop?: string;
  className?: string;
  align?: 'center' | 'left';
  media?: ReactNode;
  shade?: string;
  textShadow?: boolean;
  tabs?: ReactNode;
  tabsSpace?: string;
}) {
  const center = align === 'center';
  const shadow = textShadow
    ? { textShadow: '0 1px 2px rgba(0,0,0,.45), 0 8px 32px rgba(0,0,0,.55)' }
    : undefined;
  return (
    <section className={`page-hero ${className}`.trim()} style={{ ...sectionStyle, ...(minHeight ? { minHeight } : {}), ...(paddingTop ? { paddingTop } : {}) }}>
      {media
        ? media
        : image && (
            <picture>
              {/* only the matching source is fetched, so phones never pull the wide crop */}
              {imageMobile && <source media="(max-width: 640px)" srcSet={imageMobile} />}
              <img
                src={image}
                alt={imageAlt}
                className={imageMobile ? 'page-hero-img-swap' : undefined}
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'block',
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: imagePosition,
                }}
              />
            </picture>
          )}
      <div
        className="page-hero-shade"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background:
            shade ||
            'linear-gradient(to bottom,rgba(0,0,0,.62) 0%,rgba(0,0,0,.38) 30%,rgba(0,0,0,.5) 62%,#000000 100%)',
        }}
      />
      <Reveal
        className="page-hero-copy"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: center ? 1120 : 'var(--container-max)',
          margin: '0 auto',
          padding: '0 var(--gutter)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: center ? 'center' : 'flex-start',
          textAlign: center ? 'center' : 'left',
          pointerEvents: 'none',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: '.28em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,.78)',
            marginBottom: 'clamp(18px,2vw,26px)',
            ...shadow,
          }}
        >
          {eyebrow}
        </span>
        <h1
          style={{
            fontFamily: 'var(--font-sans)',
            color: '#FFFFFF',
            fontSize: 'clamp(44px,6.2vw,96px)',
            fontWeight: 600,
            lineHeight: 1.02,
            letterSpacing: '-0.035em',
            maxWidth: 1040,
            textWrap: 'balance',
            ...shadow,
          }}
        >
          {title}
        </h1>
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(16px,1.3vw,19px)',
            lineHeight: 1.6,
            color: 'rgba(255,255,255,.82)',
            maxWidth: 640,
            marginTop: 'clamp(20px,2.2vw,28px)',
            textWrap: 'pretty',
            ...shadow,
          }}
        >
          {lead}
        </p>
      </Reveal>
      {tabs && (
        <Reveal
          className="page-hero-tabs scroll-fade"
          // settles just after the headline above it
          delay={140}
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: 'var(--container-max)',
            margin: `${tabsSpace} auto 0`,
            padding: `0 var(--gutter) ${tabsSpace}`,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          {tabs}
        </Reveal>
      )}
    </section>
  );
}
