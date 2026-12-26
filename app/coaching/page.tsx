import type { Metadata } from 'next';
import { Eyebrow, PillarCard, Quote } from '../../components/ds';
import { PageHero } from '../../components/site/PageHero';
import { Reveal } from '../../components/site/Reveal';
import { SectionTabs } from '../../components/site/SectionTabs';
import { CoachingForm } from '../../components/site/CoachingForm';
import { Newsletter } from '../../components/site/Newsletter';
import { COACH_PILLARS, R, SECTION_TABS } from '../../lib/content';

export const metadata: Metadata = {
  title: 'Coaching & mentorship — Dr. Paul Amajor',
  description:
    'Work directly with Dr. Amajor to gain clarity on your calling, career and next steps — with structure, accountability and confidentiality.',
};

export default function CoachingPage() {
  return (
    <>
      <PageHero
        eyebrow="1:1 Coaching & Mentorship"
        title={
          <>
            Move From Potential to <span style={{ color: 'var(--gold-500)' }}>Purposeful Action</span>
          </>
        }
        lead="Work directly with Dr. Amajor to gain clarity on your calling, career and next steps — with structure, accountability and confidentiality."
        image={R.photoBusy}
        tabs={<SectionTabs label="Coaching" items={SECTION_TABS.coaching} />}
      />

      <section id="coach-areas" style={{ padding: 'var(--section-y) 0', background: 'var(--paper)', scrollMarginTop: 112 }}>
        <Reveal style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--gutter)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <Eyebrow>What we work on</Eyebrow>
            <h2 style={{ fontSize: 'var(--fs-h1)', lineHeight: 'var(--lh-h1)', letterSpacing: 'var(--ls-h1)' }}>
              Three areas, one outcome: a clear next step.
            </h2>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(min(260px,100%),1fr))',
              gap: 32,
              marginTop: 'var(--space-12)',
            }}
          >
            {COACH_PILLARS.map((p) => (
              <PillarCard key={p.n} number={p.n} icon={p.icon} title={p.title} body={p.body} />
            ))}
          </div>
        </Reveal>
      </section>

      <section id="coach-who" style={{ padding: 'var(--section-y) 0', scrollMarginTop: 112 }}>
        <Reveal
          style={{
            maxWidth: 'var(--container-max)',
            margin: '0 auto',
            padding: '0 var(--gutter)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(min(340px,100%),1fr))',
            gap: 'clamp(40px,6vw,96px)',
            alignItems: 'start',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <Eyebrow>Who it’s for</Eyebrow>
            <h2 style={{ fontSize: 'var(--fs-h1)', lineHeight: 'var(--lh-h1)', letterSpacing: 'var(--ls-h1)' }}>
              Students, young professionals and emerging leaders.
            </h2>
            <p style={{ color: 'var(--text-muted)' }}>
              Whether you’re choosing a path, navigating a transition, or stepping into leadership for the first time — in
              the U.S. or Nigeria — sessions are structured, practical and confidential.
            </p>
            <div style={{ marginTop: 16 }}>
              <Quote variant="inline" align="left" author="Dr. Paul Amajor">
                The greatest barriers are rarely external.
              </Quote>
            </div>
          </div>
          <CoachingForm />
        </Reveal>
      </section>

      <Newsletter />
    </>
  );
}
