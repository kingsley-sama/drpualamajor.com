'use client';
import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import { Button, Icon, Input, Tag, Textarea } from '../ds';
import { CONTACT_LINES, CONTACT_PLACEHOLDERS, ENQUIRIES, R } from '../../lib/content';
import { PageHero } from './PageHero';
import { Reveal } from './Reveal';
import { FilterTabs } from './SectionTabs';

export function ContactView() {
  const params = useSearchParams();
  const initial = params.get('topic');
  const [enquiry, setEnquiry] = useState(initial && ENQUIRIES.includes(initial) ? initial : 'Speaking');
  const [err, setErr] = useState<{ name?: string; email?: string; msg?: string }>({});
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const next: { name?: string; email?: string; msg?: string } = {};
    if (!f.get('name')) next.name = 'Please add your name.';
    if (!/^\S+@\S+\.\S+$/.test(String(f.get('email') || ''))) next.email = 'Please enter a valid email.';
    if (!f.get('msg')) next.msg = 'Please add a short message.';
    setErr(next);
    if (!Object.keys(next).length) setSent(true);
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            I Would Love to <span style={{ color: 'var(--gold-500)' }}>Hear From You</span>
          </>
        }
        lead="Have an event, vision or question? Choose a topic so your message reaches the right person."
        image={R.drPaulOffice}
        imagePosition="50% 28%"
        tabs={
          <FilterTabs
            label="Contact"
            items={ENQUIRIES.map((c) => ({ id: c, label: c }))}
            value={enquiry}
            onChange={setEnquiry}
            anchor="contact-form"
          />
        }
      />

      <section style={{ padding: 'var(--section-y-after-hero) 0 var(--section-y)' }}>
        <Reveal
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
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <h2 style={{ fontSize: 'var(--fs-h2)', lineHeight: 'var(--lh-h2)', letterSpacing: 'var(--ls-h2)' }}>Ways to reach us</h2>
            <div style={{ display: 'flex', flexDirection: 'column', marginTop: 16, borderTop: '1px solid var(--border-subtle)' }}>
              {CONTACT_LINES.map((c) => (
                <div
                  key={c.label}
                  style={{ display: 'flex', gap: 16, alignItems: 'center', padding: '20px 0', borderBottom: '1px solid var(--border-subtle)' }}
                >
                  <span
                    style={{
                      width: 44,
                      height: 44,
                      flex: 'none',
                      borderRadius: 999,
                      background: 'var(--gold-50)',
                      color: 'var(--gold-700)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon name={c.icon} size={20} />
                  </span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
                    <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{c.label}</span>
                    <a href={c.href} style={{ fontWeight: 600, fontSize: 16, overflowWrap: 'anywhere' }}>
                      {c.value}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {sent ? (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
                alignItems: 'flex-start',
                padding: 40,
                borderRadius: 'var(--radius-card)',
                background: 'var(--navy-50)',
              }}
            >
              <span style={{ color: 'var(--status-success)' }}>
                <Icon name="circle-check" size={32} />
              </span>
              <h3 style={{ fontSize: 'var(--fs-h3)' }}>Message sent.</h3>
              <p style={{ color: 'var(--text-muted)' }}>
                Your {enquiry.toLowerCase()} enquiry is with the right person. Expect a reply within two business days.
              </p>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setSent(false);
                  setErr({});
                }}
              >
                Send another
              </Button>
            </div>
          ) : (
            <form
              id="contact-form"
              onSubmit={submit}
              noValidate
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 20,
                padding: 'clamp(24px,4vw,40px)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-xl)',
                boxShadow: 'var(--shadow-2)',
                background: 'var(--white)',
                scrollMarginTop: 112,
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--navy-900)' }}>What is this about?</span>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {ENQUIRIES.map((label) => (
                    <Tag key={label} size="sm" selected={enquiry === label} onClick={() => setEnquiry(label)}>
                      {label}
                    </Tag>
                  ))}
                </div>
                <input type="hidden" name="topic" value={enquiry} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(200px,100%),1fr))', gap: 20 }}>
                <Input name="name" label="Full name" required error={err.name} />
                <Input name="email" type="email" label="Email" required error={err.email} />
              </div>
              <Input name="org" label="Organization (optional)" />
              <Textarea
                name="msg"
                label="Message"
                required
                rows={5}
                error={err.msg}
                placeholder={CONTACT_PLACEHOLDERS[enquiry]}
              />
              <Button type="submit" size="lg" fullWidth iconRight="arrow-right">
                Send message
              </Button>
            </form>
          )}
        </Reveal>
      </section>
    </>
  );
}
