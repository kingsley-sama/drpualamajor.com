'use client';
import { useState } from 'react';
import { Button, Eyebrow, Input } from '../ds';
import { useSite } from './SiteProvider';

export function Newsletter() {
  const [err, setErr] = useState<string | undefined>(undefined);
  const { showToast } = useSite();

  return (
    <section style={{ padding: 'var(--section-y-tight) 0', background: '#000000' }}>
      <div
        style={{
          maxWidth: 'var(--container-max)',
          margin: '0 auto',
          padding: '0 var(--gutter)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit,minmax(min(380px,100%),1fr))',
          gap: 'clamp(32px,5vw,80px)',
          alignItems: 'end',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <Eyebrow>Insights by email</Eyebrow>
          <h2
            style={{
              fontSize: 'var(--fs-display-l)',
              lineHeight: 'var(--lh-display-l)',
              letterSpacing: 'var(--ls-display-l)',
              color: '#FFFFFF',
            }}
          >
            Lead with clarity.
          </h2>
          <p style={{ color: '#BDBDBD', maxWidth: 520 }}>
            New essays, talks and event dates from Dr. Amajor — no more than twice a month.
          </p>
        </div>
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const email = String(new FormData(form).get('email') || '');
            if (!/^\S+@\S+\.\S+$/.test(email)) {
              setErr('Please enter a valid email.');
              return;
            }
            setErr(undefined);
            form.reset();
            showToast('You’re subscribed.', 'Look out for the next insight in your inbox.');
          }}
          style={{ display: 'flex', gap: 12, alignItems: 'flex-start', flexWrap: 'wrap' }}
        >
          <div style={{ flex: '1 1 260px', minWidth: 0 }}>
            <Input name="email" type="email" placeholder="Your email address" iconLeft="mail" aria-label="Email address" error={err} />
          </div>
          <Button
            type="submit"
            iconRight="arrow-right"
            style={{ height: 50, background: '#FFFFFF', color: '#000000', borderColor: '#FFFFFF' }}
          >
            Subscribe
          </Button>
        </form>
      </div>
    </section>
  );
}
