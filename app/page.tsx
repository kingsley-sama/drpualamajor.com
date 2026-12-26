import Link from 'next/link';
import { ArticleCard, Eyebrow, Icon, TextLink } from '../components/ds';
import { Reveal } from '../components/site/Reveal';
import { HomeHero } from '../components/site/HomeHero';
import { LogoMarquee } from '../components/site/LogoMarquee';
import { WatchSection } from '../components/site/WatchSection';
import { FoundationIntro } from '../components/site/FoundationIntro';
import { RotatingQuote } from '../components/site/RotatingQuote';
import { Newsletter } from '../components/site/Newsletter';
import { ARTICLES, HOME_CARD, R } from '../lib/content';
import { FDN, RULE_BARS, actionButton } from '../lib/foundation-theme';

const serviceCards = [
  {
    title: 'Ministry',
    body: 'Messages that blend real-world leadership, faith, and practical strategy — helping audiences break limitations and pursue purpose with clarity.',
    cta: 'Explore the ministry',
    href: '/media',
    image: HOME_CARD.ministry,
  },
  {
    title: '1:1 coaching & mentorship',
    body: 'Gain clarity on your calling, career, and next steps. Confront fears, sharpen your focus, and build habits that move you to purposeful action.',
    cta: 'Request a session',
    href: '/coaching',
    image: HOME_CARD.coaching,
  },
];

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <LogoMarquee />

      {/* About */}
      <section style={{ padding: 'var(--section-y) 0', background: '#000000' }}>
        <div
          style={{
            maxWidth: 1160,
            margin: '0 auto',
            padding: '0 var(--gutter)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(min(420px,100%),1fr))',
            gap: 'clamp(40px,5vw,72px)',
            alignItems: 'start',
          }}
        >
          <Reveal style={{ position: 'relative', paddingBottom: 58 }}>
            <div style={{ aspectRatio: '510/664', width: '100%', background: '#141414' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={R.drPaulStanding}
                alt="Dr. Paul Amajor"
                style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
              />
            </div>
            <div
              style={{
                position: 'absolute',
                left: -1,
                bottom: -1,
                width: 'min(384px,calc(100% + 2px))',
                background: '#0A0A0A',
                border: '1px solid #2A2A2A',
                padding: '28px 26px 24px',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <span style={{ fontFamily: 'var(--font-sans)', fontSize: 14, color: '#BDBDBD' }}>
                Founder of Ignite Minds Foundation
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 'clamp(20px,1.8vw,24px)',
                  fontWeight: 400,
                  color: '#FFFFFF',
                  letterSpacing: '-0.005em',
                }}
              >
                Dr. Paul Amajor, MD, FACHE
              </span>
            </div>
          </Reveal>
          <Reveal
            // trails the portrait beside it, so the pair reads left to right
            delay={110}
            style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(32px,4vw,52px)', paddingTop: 4 }}
          >
            <h2
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'var(--fs-h1)',
                lineHeight: 'var(--lh-h1)',
                letterSpacing: 'var(--ls-h1)',
                color: '#FFFFFF',
                maxWidth: 600,
                textWrap: 'balance',
              }}
            >
              Meet the Trusted Leader in Healthcare Leadership, Mentorship and Purpose-Driven Living
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: 17, lineHeight: 1.65, color: '#D4D4D4', maxWidth: 520, margin: 0 }}>
                Paul Amajor, MD, FACHE, is a physician-executive, healthcare strategist, philanthropist and faith-driven
                speaker, founder of the <span style={{ fontWeight: 600, color: '#FFFFFF' }}>Ignite Minds Foundation</span>,
                and a recipient of the{' '}
                <span style={{ fontWeight: 600, color: '#FFFFFF' }}>2023 White House Lifetime Achievement Award</span> for
                community service — honoured for a career spent helping people rise into purpose.
              </p>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: 17, lineHeight: 1.65, color: '#D4D4D4', maxWidth: 520, margin: 0 }}>
                With decades of experience across hospitals, boardrooms, classrooms and churches in the United States and
                Nigeria, Dr. Amajor empowers the next generation of emerging leaders and organizations to break through
                limitations and redefine their potential. Whether on stage, in the boardroom, or through one-to-one
                mentorship, he shares practical wisdom that impacts lives, careers, leadership and faith — giving people
                clear strategies and actionable steps to clarify their direction, overcome fear, and transform challenges
                into opportunities, so they can live and lead with excellence and integrity.
              </p>
            </div>
            <Link
              href="/about"
              className="hv-dark-btn"
              style={{
                alignSelf: 'flex-start',
                display: 'inline-flex',
                alignItems: 'center',
                height: 54,
                padding: '0 21px',
                background: '#1C1C1C',
                border: '1px solid #2A2A2A',
                color: '#FFFFFF',
                fontFamily: 'var(--font-sans)',
                fontSize: 13,
                textDecoration: 'none',
                transition: 'background 140ms, border-color 140ms',
              }}
            >
              Learn More
            </Link>
          </Reveal>
        </div>
      </section>

      <WatchSection />

      {/* Services */}
      <section style={{ padding: 'var(--section-y) 0' }}>
        <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--gutter)' }}>
          <Reveal style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 760 }}>
            <Eyebrow>Work with Dr. Amajor</Eyebrow>
            <h2 style={{ fontSize: 'var(--fs-display-l)', lineHeight: 'var(--lh-display-l)', letterSpacing: 'var(--ls-display-l)' }}>
              Three ways to grow together.
            </h2>
          </Reveal>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(min(300px,100%),1fr))',
              gap: 24,
              marginTop: 'var(--space-12)',
            }}
          >
            {serviceCards.map((c, i) => (
              <Reveal
                key={c.title}
                // each card a beat behind the last, so the row arrives as a run
                delay={i * 90}
                style={{
                  position: 'relative',
                  minHeight: 'clamp(440px,38vw,520px)',
                  overflow: 'hidden',
                  background: '#141414',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c.image}
                  alt=""
                  style={{ position: 'absolute', inset: 0, display: 'block', width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div
                  aria-hidden
                  style={{
                    position: 'absolute',
                    inset: 0,
                    pointerEvents: 'none',
                    background: 'linear-gradient(to bottom,rgba(0,0,0,0) 25%,rgba(0,0,0,.55) 55%,rgba(0,0,0,.92) 100%)',
                  }}
                />
                <div style={{ position: 'relative', padding: 32, display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <h3 style={{ fontSize: 'clamp(24px,2vw,28px)', lineHeight: 1.1, letterSpacing: '-0.025em', fontWeight: 700, color: '#FFFFFF', margin: 0 }}>
                    {c.title}
                  </h3>
                  <p style={{ fontSize: 15, lineHeight: 1.6, color: '#E4E4E4', margin: 0, textWrap: 'pretty' }}>{c.body}</p>
                  <Link
                    href={c.href}
                    className="hv-underline"
                    style={{
                      marginTop: 8,
                      alignSelf: 'flex-start',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 10,
                      color: '#FFFFFF',
                      fontSize: 15,
                      fontWeight: 600,
                      textDecoration: 'none',
                      borderBottom: '1px solid rgba(255,255,255,.4)',
                      paddingBottom: 4,
                      transition: 'border-color 140ms',
                    }}
                  >
                    {c.cta} <Icon name="arrow-right" size={18} />
                  </Link>
                </div>
              </Reveal>
            ))}
            <Reveal
              // last in the run of cards above it
              delay={serviceCards.length * 90}
              style={{
                position: 'relative',
                minHeight: 'clamp(440px,38vw,520px)',
                overflow: 'hidden',
                background: FDN.dark,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={R.photoClass}
                alt=""
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'block',
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  filter: 'grayscale(1) contrast(1.12) brightness(.82)',
                }}
              />
              <div
                aria-hidden
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(8,8,9,.92) 0%, rgba(8,8,9,.5) 48%, rgba(8,8,9,.18) 100%)',
                }}
              />
              <div style={{ position: 'relative', padding: 32, display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div aria-hidden style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                  {RULE_BARS.map((b) => (
                    <span key={b.colour} style={{ width: b.width * 0.72, height: 4, background: b.colour }} />
                  ))}
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: 'clamp(24px,2vw,30px)',
                    fontWeight: 800,
                    fontStretch: '88%',
                    lineHeight: 1.02,
                    letterSpacing: '-0.015em',
                    textTransform: 'uppercase',
                    color: '#FFFFFF',
                    margin: 0,
                  }}
                >
                  Ignite Minds Foundation
                </h3>
                <p style={{ fontSize: 15, lineHeight: 1.6, color: 'rgba(255,255,255,.82)', margin: 0, textWrap: 'pretty' }}>
                  Empowering Nigerian youth through education, opportunity, and socio-economic development —
                  scholarships, mentorship and community initiatives.
                </p>
                <Link
                  href="/foundation"
                  className="fdn-action"
                  style={{ ...actionButton, alignSelf: 'flex-start', marginTop: 4, background: FDN.coral, color: '#FFFFFF' }}
                >
                  Explore the foundation
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <FoundationIntro />
      <RotatingQuote />

      {/* Insights */}
      <section style={{ padding: 'var(--section-y) 0' }}>
        <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--gutter)' }}>
          <Reveal style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24, flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 760 }}>
              <Eyebrow>Insights</Eyebrow>
              <h2 style={{ fontSize: 'var(--fs-h1)', lineHeight: 'var(--lh-h1)', letterSpacing: 'var(--ls-h1)' }}>
                Strategic thinking on leadership, health equity and purpose-driven living.
              </h2>
            </div>
            <TextLink href="/insights">View all insights</TextLink>
          </Reveal>
          <Reveal
            // the row of cards as one move: ArticleCard is a design-system
            // component, and one Reveal per card would take its place in the grid
            delay={90}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(min(300px,100%),1fr))',
              gap: 32,
              marginTop: 'var(--space-12)',
            }}
          >
            {ARTICLES.slice(0, 3).map((a) => (
              <ArticleCard
                key={a.id}
                image={a.image}
                category={a.category}
                title={a.title}
                excerpt={a.excerpt}
                date={a.date}
                readTime={a.readTime}
                href={`/insights/${a.id}`}
              />
            ))}
          </Reveal>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
