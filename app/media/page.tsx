import type { Metadata } from 'next';
import { Button, Eyebrow } from '../../components/ds';
import { MediaView } from '../../components/site/MediaView';
import { Reveal } from '../../components/site/Reveal';
import { Newsletter } from '../../components/site/Newsletter';

export const metadata: Metadata = {
  title: 'Ministry — Dr. Paul Amajor',
  description: 'Every talk, interview and message in one place — on leadership, health equity, faith and purpose.',
};

export default function MediaPage() {
  return (
    <>
      <MediaView />

      <section style={{ padding: 'var(--section-y) 0', background: 'var(--paper)' }}>
        <Reveal
          style={{
            maxWidth: 'var(--container-max)',
            margin: '0 auto',
            padding: '0 var(--gutter)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: 32,
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 680 }}>
            <Eyebrow>Press &amp; podcasts</Eyebrow>
            <h2 style={{ fontSize: 'var(--fs-h1)', lineHeight: 'var(--lh-h1)', letterSpacing: 'var(--ls-h1)' }}>
              Interview Dr. Amajor on your show or publication.
            </h2>
            <p style={{ color: 'var(--text-muted)' }}>Bio, headshots and talking points are available on request.</p>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Button size="lg" iconRight="arrow-right" href="/contact?topic=Media">
              Request media kit
            </Button>
            <Button size="lg" variant="secondary" iconLeft="youtube" href="#">
              YouTube channel
            </Button>
          </div>
        </Reveal>
      </section>

      <Newsletter />
    </>
  );
}
