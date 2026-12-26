import type { Metadata } from 'next';
import { Badge, Button, Eyebrow, Photo } from '../../components/ds';
import { PageHero } from '../../components/site/PageHero';
import { Reveal } from '../../components/site/Reveal';
import { SectionTabs } from '../../components/site/SectionTabs';
import { LogoMarquee } from '../../components/site/LogoMarquee';
import { FoundationIntro } from '../../components/site/FoundationIntro';
import { Newsletter } from '../../components/site/Newsletter';
import { R, ROLES, SECTION_TABS } from '../../lib/content';

export const metadata: Metadata = {
  title: 'About — Dr. Paul Amajor',
  description:
    'Physician-executive, healthcare strategist, philanthropist and faith-driven speaker — helping people break through limitations and rise into purpose.',
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={
          <>
            Dr. Paul <span style={{ color: 'var(--gold-500)' }}>Amajor</span>
          </>
        }
        lead="Physician-executive, healthcare strategist, philanthropist and faith-driven speaker — helping people break through limitations and rise into purpose."
        className="about-hero"
        image={R.aboutBanner}
        imageMobile={R.drPaulRelaxed}
        imageAlt="Dr. Paul Amajor"
        imagePosition="50% 40%"
        // the banner is 2.31:1, so 43vw keeps the band at the photo's own proportion
        minHeight="clamp(480px,43vw,700px)"
        paddingTop="clamp(112px,11vw,140px)"
        tabs={<SectionTabs label="About" items={SECTION_TABS.about} />}
      />

      <section id="about-story" style={{ padding: 'var(--section-y-after-hero) 0 var(--section-y)', scrollMarginTop: 112 }}>
        <div
          style={{
            maxWidth: 'var(--container-max)',
            margin: '0 auto',
            padding: '0 var(--gutter)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(min(360px,100%),1fr))',
            gap: 'clamp(40px,6vw,96px)',
            alignItems: 'start',
          }}
        >
          <Reveal className="about-story-photo">
            <Photo
              src={R.drPaulRelaxed}
              ratio="4/5"
              alt="Dr. Paul Amajor"
              placeholder="Portrait — environmental, natural light"
              caption="Dr. Paul Amajor, MD, FACHE"
            />
          </Reveal>
          <Reveal
            // trails the portrait beside it
            delay={110}
            style={{ display: 'flex', flexDirection: 'column', gap: 24, fontSize: 'var(--fs-body-l)', lineHeight: 'var(--lh-body-l)' }}
          >
            <Eyebrow>My story</Eyebrow>
            <p style={{ fontSize: 'var(--fs-lead)', color: 'var(--navy-900)', fontWeight: 500 }}>
              As a healthcare leader, philanthropist, executive strategist, and faith-driven speaker, I have the privilege
              of empowering the next generation of emerging leaders and organizations to break through limitations and
              redefine their potential.
            </p>
            <p>
              Whether on stage, in the boardroom, or through mentorship, I thrive on sharing practical wisdom that impacts
              lives, careers, leadership, and faith.
            </p>
            <p>
              My commitment is to give you clear strategies and actionable steps to clarify your direction, overcome fear
              and transform challenges into opportunities — ensuring you live with excellence and integrity.
            </p>
            <div
              id="about-roles"
              style={{ display: 'flex', flexDirection: 'column', marginTop: 24, borderTop: '1px solid var(--border-default)', scrollMarginTop: 112 }}
            >
              {ROLES.map((r) => (
                <div
                  key={r.n}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '48px minmax(140px,1fr) 2fr',
                    gap: 20,
                    padding: '24px 0',
                    borderBottom: '1px solid var(--border-default)',
                  }}
                >
                  <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--gold-600)', fontVariantNumeric: 'tabular-nums' }}>{r.n}</span>
                  <span style={{ fontWeight: 700, color: 'var(--navy-900)', fontSize: 17 }}>{r.title}</span>
                  <span style={{ fontSize: 16, color: 'var(--text-muted)' }}>{r.body}</span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 16 }}>
              <Button iconRight="arrow-right" href="/speaking">
                Start a conversation
              </Button>
              <Button variant="secondary" href="/contact?topic=Media">
                Request media kit
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="about-award" style={{ padding: 'var(--section-y) 0', background: '#000000', scrollMarginTop: 112 }}>
        <Reveal
          style={{
            maxWidth: 'var(--container-max)',
            margin: '0 auto',
            padding: '0 var(--gutter)',
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <Badge tone="gold">2023</Badge>
          <h2
            style={{
              color: '#FFFFFF',
              fontSize: 'var(--fs-h1)',
              lineHeight: 'var(--lh-h1)',
              letterSpacing: 'var(--ls-h1)',
              maxWidth: 760,
            }}
          >
            White House Lifetime Achievement Award for community service
          </h2>
        </Reveal>
      </section>

      <FoundationIntro
        id="about-foundation"
        heading="Philanthropy in practice."
        body="Ignite Minds Foundation is where that commitment takes concrete form — scholarships, mentorship and training that give young Nigerians the knowledge, skills and opportunities to thrive."
      />

      <LogoMarquee id="about-affiliations" />
      <Newsletter />
    </>
  );
}
