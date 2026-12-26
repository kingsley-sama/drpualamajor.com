import type { Metadata } from 'next';
import { Accordion, Button, Eyebrow, PillarCard } from '../../components/ds';
import { PageHero } from '../../components/site/PageHero';
import { Reveal } from '../../components/site/Reveal';
import { SectionTabs } from '../../components/site/SectionTabs';
import { BookingForm } from '../../components/site/BookingForm';
import { ReelTile, WatchReelButton } from '../../components/site/PlayTile';
import { Newsletter } from '../../components/site/Newsletter';
import { BOOKING_STEPS, R, SECTION_TABS, SPEAKING_FAQ, TOPICS } from '../../lib/content';

export const metadata: Metadata = {
  title: 'Speaking — Dr. Paul Amajor',
  description:
    'Keynotes that blend real-world leadership, faith and practical strategy — for conferences, corporate offsites, universities, healthcare organizations and churches.',
};

export default function SpeakingPage() {
  return (
    <>
      <PageHero
        eyebrow="Speaking"
        title={
          <>
            Messages That Move <span style={{ color: 'var(--gold-500)' }}>Rooms to Action</span>
          </>
        }
        lead="Keynotes that blend real-world leadership, faith and practical strategy — for conferences, corporate offsites, universities, healthcare organizations and churches."
        image={R.photoBusy}
        tabs={<SectionTabs label="Speaking" items={SECTION_TABS.speaking} />}
      />

      <section id="speak-overview" style={{ padding: 'clamp(56px,7vw,96px) 0 var(--space-16)', scrollMarginTop: 112 }}>
        <Reveal
          style={{
            maxWidth: 'var(--container-max)',
            margin: '0 auto',
            padding: '0 var(--gutter)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(min(440px,100%),1fr))',
            gap: 'clamp(40px,6vw,88px)',
            alignItems: 'end',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <Eyebrow>Overview</Eyebrow>
            <h2 style={{ fontSize: 'var(--fs-display-l)', lineHeight: 'var(--lh-display-l)', letterSpacing: 'var(--ls-display-l)' }}>
              Invite Dr. Amajor to <em className="serif">your event.</em>
            </h2>
            <p style={{ fontSize: 'var(--fs-lead)', lineHeight: 'var(--lh-lead)', color: 'var(--text-muted)', maxWidth: 560 }}>
              Messages that blend real-world leadership, faith, and practical strategy — for conferences, corporate
              offsites, universities, healthcare organizations and churches.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Button size="lg" iconRight="arrow-right" href="#booking">
                Check availability
              </Button>
              <WatchReelButton />
            </div>
          </div>
          <ReelTile src={R.photoBusy} alt="Dr. Amajor speaking at a roundtable" />
        </Reveal>
      </section>

      <section id="speak-topics" style={{ padding: 'var(--section-y) 0', background: 'var(--paper)', scrollMarginTop: 112 }}>
        <Reveal style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--gutter)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <Eyebrow>Signature topics</Eyebrow>
            <h2 style={{ fontSize: 'var(--fs-h1)', lineHeight: 'var(--lh-h1)', letterSpacing: 'var(--ls-h1)' }}>
              Messages audiences take home.
            </h2>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(min(240px,100%),1fr))',
              gap: 32,
              marginTop: 'var(--space-12)',
            }}
          >
            {TOPICS.map((t) => (
              <PillarCard key={t.n} number={t.n} title={t.title} body={t.body} />
            ))}
          </div>
        </Reveal>
      </section>

      <section id="booking" style={{ padding: 'var(--section-y) 0', scrollMarginTop: 112 }}>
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
            <Eyebrow>Speaking enquiries</Eyebrow>
            <h2 style={{ fontSize: 'var(--fs-h1)', lineHeight: 'var(--lh-h1)', letterSpacing: 'var(--ls-h1)' }}>
              Tell us about your event.
            </h2>
            <p style={{ color: 'var(--text-muted)' }}>
              Share a few details and our team will confirm availability, fee and logistics.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginTop: 8 }}>
              {BOOKING_STEPS.map((s) => (
                <div key={s.n} style={{ display: 'flex', gap: 16 }}>
                  <span
                    style={{
                      width: 32,
                      height: 32,
                      flex: 'none',
                      borderRadius: '50%',
                      border: '1.5px solid var(--navy-900)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      fontSize: 14,
                      color: 'var(--navy-900)',
                    }}
                  >
                    {s.n}
                  </span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <span style={{ fontWeight: 600, color: 'var(--navy-900)' }}>{s.title}</span>
                    <span style={{ fontSize: 15, color: 'var(--text-muted)' }}>{s.body}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <BookingForm />
        </Reveal>
      </section>

      <section id="speak-faq" style={{ padding: 'var(--section-y) 0', background: 'var(--paper)', scrollMarginTop: 112 }}>
        <Reveal
          style={{
            maxWidth: 'var(--container-narrow)',
            margin: '0 auto',
            padding: '0 var(--gutter)',
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--space-10)',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <Eyebrow>FAQ</Eyebrow>
            <h2 style={{ fontSize: 'var(--fs-h2)', lineHeight: 'var(--lh-h2)', letterSpacing: 'var(--ls-h2)' }}>Before you book</h2>
          </div>
          <Accordion items={SPEAKING_FAQ} />
        </Reveal>
      </section>

      <Newsletter />
    </>
  );
}
