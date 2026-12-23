import type { Metadata } from 'next';
import Link from 'next/link';
import { Icon } from '../../components/ds';
import { FoundationHero } from '../../components/site/FoundationHero';
import { FoundationStatsRow } from '../../components/site/FoundationStatsRow';
import { FoundationMoments } from '../../components/site/FoundationMoments';
import { DonateButton } from '../../components/site/DonateButton';
import { SwashHeading } from '../../components/site/Swash';
import { IgniteLogo } from '../../components/site/IgniteLogo';
import { FOUNDATION_PHOTOS } from '../../lib/content';
import { FDN, actionLabel } from '../../lib/foundation-theme';

export const metadata: Metadata = {
  title: 'Ignite Minds Foundation — Dr. Paul Amajor',
  description: 'Empowering Nigerian youth through education, opportunity and socio-economic development.',
};

const lead: React.CSSProperties = { fontSize: 18, lineHeight: 1.65, color: FDN.ink, margin: 0 };
const body: React.CSSProperties = { fontSize: 16, lineHeight: 1.7, color: FDN.inkMuted, margin: 0 };

const scriptLink: React.CSSProperties = {
  ...actionLabel,
  display: 'inline-flex',
  alignItems: 'center',
  gap: 8,
  color: FDN.coral,
  textDecoration: 'none',
};

/** The theory of change — a sequence, shown as a numbered pathway. */
const PATHWAY: { step: string; title: string; body: string }[] = [
  {
    step: '01',
    title: 'Support & resources',
    body: 'Scholarships, learning materials and partnerships that remove the barriers keeping students out of school.',
  },
  {
    step: '02',
    title: 'Youth development',
    body: 'Workshops, mentorship and training that build skills beyond the classroom.',
  },
  {
    step: '03',
    title: 'Empowered young people',
    body: 'Graduates with the confidence, networks and qualifications to choose their own path.',
  },
  {
    step: '04',
    title: 'Stronger communities',
    body: 'Those young people return value to the communities they came from.',
  },
];

/** The three focus pathways, shown as project cards. */
const PROJECTS: { src: string; alt: string; title: string; body: string }[] = [
  {
    src: FOUNDATION_PHOTOS.outdoors,
    alt: 'Children learning outdoors',
    title: 'Education & learning',
    body: 'Access to knowledge, mentorship, scholarships and learning resources for young Nigerians.',
  },
  {
    src: FOUNDATION_PHOTOS.mentorship,
    alt: 'Young people in a skills session',
    title: 'Socio-economic empowerment',
    body: 'Skills and opportunities that support financial independence and entrepreneurship.',
  },
  {
    src: FOUNDATION_PHOTOS.outreach,
    alt: 'Mentorship and professional development',
    title: 'Professional development',
    body: 'Mentorship, professional exposure and leadership programs that build careers.',
  },
];

export default function FoundationPage() {
  return (
    <div style={{ background: FDN.page }}>
      <FoundationHero />

      {/* What we do — intro */}
      <section id="fdn-intro" style={{ padding: 'clamp(56px,7vw,104px) 0 clamp(24px,3vw,40px)', background: FDN.white, scrollMarginTop: 112 }}>
        <div
          style={{
            maxWidth: 'var(--container-max)',
            margin: '0 auto',
            padding: '0 var(--gutter)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(min(380px,100%),1fr))',
            gap: 'clamp(28px,4vw,72px)',
            alignItems: 'start',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'flex-start' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                height: 34,
                padding: '0 16px',
                borderRadius: 999,
                background: 'rgba(242,101,79,.1)',
                color: FDN.coral,
                fontSize: 14,
                fontWeight: 500,
              }}
            >
              What We Do
            </span>
            <h2
              style={{
                fontSize: 'clamp(30px,3.6vw,46px)',
                lineHeight: 1.12,
                letterSpacing: '-0.02em',
                fontWeight: 700,
                color: FDN.ink,
                margin: 0,
                textWrap: 'balance',
              }}
            >
              Meeting <span style={{ color: FDN.coral }}>Immediate Needs</span>, Building Strong{' '}
              <span style={{ color: FDN.coral }}>Futures</span>
            </h2>
          </div>
          <p style={{ fontSize: 17, lineHeight: 1.7, color: FDN.inkMuted, margin: 0, paddingTop: 'clamp(0px,2vw,18px)' }}>
            Our programmes are built to deliver both immediate relief and lasting impact. We address urgent barriers to
            schooling through scholarships and learning resources, while equipping young Nigerians with the skills,
            mentorship and networks needed for sustainable livelihoods.
          </p>
        </div>
      </section>

      {/* Who we are */}
      <section id="fdn-who" style={{ padding: 'var(--section-y) 0', background: FDN.page, scrollMarginTop: 112 }}>
        <div
          style={{
            maxWidth: 'var(--container-max)',
            margin: '0 auto',
            padding: '0 var(--gutter)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(min(340px,100%),1fr))',
            gap: 'clamp(32px,5vw,72px)',
            alignItems: 'center',
          }}
        >
          <div className="fdn-collage">
            <div className="tall" style={{ borderRadius: 16, overflow: 'hidden', background: FDN.coralSoft }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={FOUNDATION_PHOTOS.who}
                alt="Ignite Minds programme participants"
                style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <div style={{ borderRadius: 16, overflow: 'hidden', background: FDN.coralSoft, aspectRatio: '4/3' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={FOUNDATION_PHOTOS.classroom}
                alt="A classroom of students engaged in a lesson"
                loading="lazy"
                style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <div
              style={{
                borderRadius: 16,
                background: FDN.dark,
                aspectRatio: '4/3',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 4,
                textAlign: 'center',
                padding: 16,
              }}
            >
              <span style={{ fontSize: 'clamp(26px,3vw,38px)', fontWeight: 700, color: FDN.onDark, lineHeight: 1 }}>100%</span>
              <span style={{ fontSize: 14, color: FDN.onDarkMuted }}>Nonprofit</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <SwashHeading swashWidth={190}>Who We Are</SwashHeading>
            <p style={lead}>From aspiration to achievement — bringing opportunity to young Nigerians.</p>
            <p style={body}>
              <strong style={{ color: FDN.ink }}>Ignite Minds Foundation</strong> is a Nigerian nonprofit committed to
              empowering young people through education, socio-economic development, and professional growth. Founded by
              Dr. Paul Amajor, it equips young Nigerians with the knowledge, skills and opportunities to thrive.
            </p>
            <div>
              <Link href="/contact?topic=Foundation" className="fdn-link" style={scriptLink}>
                Learn More <Icon name="arrow-right" size={17} />
              </Link>
            </div>
            <FoundationStatsRow />
          </div>
        </div>
      </section>

      {/* What we do */}
      <section id="fdn-approach" style={{ padding: 'var(--section-y) 0', background: FDN.page, scrollMarginTop: 112 }}>
        <div
          style={{
            maxWidth: 'var(--container-max)',
            margin: '0 auto',
            padding: '0 var(--gutter)',
            display: 'flex',
            flexDirection: 'column',
            gap: 'clamp(28px,3.5vw,48px)',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 680 }}>
            <SwashHeading>What We Do</SwashHeading>
            <p style={{ ...body, marginTop: 4 }}>
              A spark, a pathway, a ripple of change — four connected steps that take a student from a closed door to a
              community they can contribute to.
            </p>
          </div>
          <div className="fdn-pathway">
            {PATHWAY.map((p) => (
              <div key={p.step} className="fdn-step">
                <div className="fdn-step-rule" aria-hidden />
                <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: '.14em', color: FDN.coral }}>{p.step}</span>
                <h3 style={{ fontSize: 'clamp(17px,1.5vw,20px)', fontWeight: 700, color: FDN.ink, margin: 0, lineHeight: 1.25 }}>
                  {p.title}
                </h3>
                <p style={{ fontSize: 15, lineHeight: 1.6, color: FDN.inkMuted, margin: 0 }}>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our projects */}
      <section id="fdn-focus" style={{ padding: 'var(--section-y) 0', background: FDN.white, scrollMarginTop: 112 }}>
        <div
          style={{
            maxWidth: 'var(--container-max)',
            margin: '0 auto',
            padding: '0 var(--gutter)',
            display: 'flex',
            flexDirection: 'column',
            gap: 'clamp(28px,3.5vw,44px)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24, flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 620 }}>
              <SwashHeading swashWidth={205}>Our Projects</SwashHeading>
              <p style={{ ...body, marginTop: 6 }}>See how we’re making a difference, one initiative at a time.</p>
            </div>
            <DonateButton className="fdn-btn-blue" style={{ ...actionLabel, background: FDN.coral, borderRadius: 2, height: 48 }}>
              Support a project
            </DonateButton>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(300px,100%),1fr))', gap: 'clamp(16px,2vw,28px)' }}>
            {PROJECTS.map((p) => (
              <div
                key={p.title}
                style={{
                  background: FDN.white,
                  border: `1px solid ${FDN.line}`,
                  borderRadius: 18,
                  padding: 16,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 16,
                  boxShadow: '0 12px 30px -18px rgba(34,38,43,.35)',
                }}
              >
                <div style={{ aspectRatio: '4/3', borderRadius: 12, overflow: 'hidden', background: FDN.coralSoft }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.src} alt={p.alt} loading="lazy" style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: '0 8px 8px' }}>
                  <h3 style={{ fontSize: 20, fontWeight: 700, color: FDN.ink, margin: 0 }}>{p.title}</h3>
                  <p style={{ fontSize: 15, lineHeight: 1.6, color: FDN.inkMuted, margin: 0 }}>{p.body}</p>
                  <Link href="/contact?topic=Foundation" className="fdn-link" style={{ ...scriptLink, marginTop: 4 }}>
                    Read More <Icon name="arrow-right" size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section id="fdn-mission" style={{ padding: 'var(--section-y) 0', background: FDN.page, scrollMarginTop: 112 }}>
        <div
          style={{
            maxWidth: 'var(--container-max)',
            margin: '0 auto',
            padding: '0 var(--gutter)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(min(320px,100%),1fr))',
            gap: 'clamp(16px,2vw,24px)',
          }}
        >
          {[
            ['Our mission', 'Empower potential.', 'To catalyse positive transformation in the lives of Nigerian youth through targeted empowerment and education initiatives.', FDN.coralSoft],
            ['Our vision', 'Bridge the opportunity gap.', 'To bridge the gap between aspirations and opportunities, enabling young people to become active contributors to their communities and the nation.', FDN.tealSoft],
          ].map(([kicker, title, text, bg]) => (
            <div key={kicker} style={{ background: bg, borderRadius: 18, padding: 'clamp(26px,3vw,40px)', display: 'flex', flexDirection: 'column', gap: 12 }}>
              <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: FDN.inkMuted }}>
                {kicker}
              </span>
              <h3 style={{ fontSize: 'clamp(24px,2.6vw,34px)', lineHeight: 1.12, fontWeight: 700, color: FDN.ink, margin: 0 }}>{title}</h3>
              <p style={{ fontSize: 16, lineHeight: 1.65, color: FDN.inkMuted, margin: 0 }}>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <FoundationMoments />

      {/* Quote */}
      <section style={{ padding: 'clamp(56px,7vw,96px) 0', background: FDN.white }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 var(--gutter)', display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'center', textAlign: 'center' }}>
          <span aria-hidden style={{ fontFamily: 'var(--font-serif)', fontSize: 64, lineHeight: 0.6, height: 28, color: FDN.amber }}>
            {'“'}
          </span>
          <p style={{ fontSize: 'clamp(22px,2.8vw,34px)', lineHeight: 1.3, fontWeight: 600, color: FDN.ink, margin: 0, textWrap: 'balance' }}>
            When young people are empowered with education and opportunity, they become the architects of a better
            future.
          </p>
          <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', color: FDN.inkMuted }}>
            Dr. Paul Amajor · Founder
          </span>
        </div>
      </section>

      {/* Get involved */}
      <section id="fdn-involved" style={{ padding: 'var(--section-y) 0', background: FDN.page, scrollMarginTop: 112 }}>
        <div
          style={{
            maxWidth: 'var(--container-max)',
            margin: '0 auto',
            padding: '0 var(--gutter)',
            display: 'flex',
            flexDirection: 'column',
            gap: 'clamp(24px,3vw,40px)',
            alignItems: 'center',
          }}
        >
          <SwashHeading align="center" swashWidth={235}>
            Join Us In Igniting The Future
          </SwashHeading>
          <p style={{ ...body, textAlign: 'center', maxWidth: 620 }}>
            The future of Nigeria depends on the opportunities available to its young people. Meaningful change requires
            collaboration.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(300px,100%),1fr))', gap: 'clamp(16px,2vw,24px)', width: '100%' }}>
            <div style={{ background: FDN.tealBright, borderRadius: 18, padding: 'clamp(28px,3.4vw,44px)', display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start' }}>
              <h3 style={{ fontSize: 'clamp(22px,2.4vw,30px)', fontWeight: 700, color: FDN.dark, margin: 0 }}>Donate</h3>
              <p style={{ fontSize: 16, lineHeight: 1.6, color: 'rgba(11,11,12,.76)', margin: 0 }}>
                Fund scholarships, mentorship and learning for young Nigerians.
              </p>
              <DonateButton className="fdn-btn-dark" style={{ ...actionLabel, background: FDN.dark, color: FDN.white, borderRadius: 2, height: 48 }}>
                Donate Now
              </DonateButton>
            </div>
            <div style={{ background: FDN.white, border: `1px solid ${FDN.line}`, borderRadius: 18, padding: 'clamp(28px,3.4vw,44px)', display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start' }}>
              <h3 style={{ fontSize: 'clamp(22px,2.4vw,30px)', fontWeight: 700, color: FDN.ink, margin: 0 }}>Partner with us</h3>
              <p style={{ fontSize: 16, lineHeight: 1.6, color: FDN.inkMuted, margin: 0 }}>
                Collaborate with the foundation on programs, funding or training.
              </p>
              <Link
                href="/contact?topic=Foundation"
                className="fdn-btn-outline"
                style={{
                  ...actionLabel,
                  height: 50,
                  padding: '0 26px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  borderRadius: 999,
                  border: `1.5px solid ${FDN.coral}`,
                  color: FDN.coral,
                  fontSize: 17,
                  textDecoration: 'none',
                }}
              >
                Get in touch <Icon name="arrow-right" size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Collaboration lockup, sitting directly above the site footer */}
      <section style={{ background: '#000000', padding: 'clamp(48px,6vw,88px) 0 clamp(40px,5vw,72px)' }}>
        <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--gutter)' }}>
          <div className="fdn-lockup">
            <span
              className="fdn-lockup-wordmark"
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(20px,2.7vw,36px)',
                fontWeight: 600,
                letterSpacing: '.22em',
                textTransform: 'uppercase',
                color: '#FFFFFF',
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              Dr. Paul Amajor
            </span>
            <span aria-hidden style={{ fontSize: 'clamp(20px,2.4vw,32px)', color: 'rgba(255,255,255,.5)', lineHeight: 1 }}>
              ✕
            </span>
            <IgniteLogo variant="dark" size={64} />
          </div>
        </div>
      </section>
    </div>
  );
}
