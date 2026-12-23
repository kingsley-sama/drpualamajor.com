'use client';
import { useState, type FormEvent } from 'react';
import { Button, Icon, Input, Radio, Select, Tag, Textarea } from '../ds';
import { COACH_MODES, COACH_STAGES, FOCUS_TAGS } from '../../lib/content';

export function CoachingForm() {
  const [focus, setFocus] = useState<string[]>(['Clarity on my calling']);
  const [err, setErr] = useState<{ name?: string; email?: string }>({});
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const next: { name?: string; email?: string } = {};
    if (!f.get('name')) next.name = 'Please add your name.';
    if (!/^\S+@\S+\.\S+$/.test(String(f.get('email') || ''))) next.email = 'Please enter a valid email.';
    setErr(next);
    if (!Object.keys(next).length) setSent(true);
  };

  if (sent)
    return (
      <div
        id="coach-request"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          alignItems: 'flex-start',
          padding: 40,
          borderRadius: 'var(--radius-card)',
          background: 'var(--navy-50)',
          scrollMarginTop: 112,
        }}
      >
        <span style={{ color: 'var(--status-success)' }}>
          <Icon name="circle-check" size={32} />
        </span>
        <h3 style={{ fontSize: 'var(--fs-h3)' }}>Request received.</h3>
        <p style={{ color: 'var(--text-muted)' }}>
          Thank you. We’ll be in touch within two business days to schedule an introductory conversation.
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
    );

  return (
    <form
      id="coach-request"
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
      <h3 style={{ fontSize: 'var(--fs-h3)' }}>Request a coaching session</h3>
      <Input name="name" label="Full name" required error={err.name} />
      <Input name="email" type="email" label="Email" required iconLeft="mail" error={err.email} />
      <Select name="stage" label="Where are you today?" placeholder="Select one" options={COACH_STAGES} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--navy-900)' }}>What would you like to focus on?</span>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {FOCUS_TAGS.map((label) => (
            <Tag
              key={label}
              size="sm"
              selected={focus.includes(label)}
              onClick={() => setFocus((f) => (f.includes(label) ? f.filter((x) => x !== label) : [...f, label]))}
            >
              {label}
            </Tag>
          ))}
        </div>
      </div>
      <Radio name="cmode" variant="card" direction="row" defaultValue="virtual" options={COACH_MODES} />
      <Textarea name="goals" label="Your goals" rows={3} placeholder="What would make the next 90 days a success?" />
      <Button type="submit" size="lg" fullWidth iconRight="arrow-right">
        Request a session
      </Button>
    </form>
  );
}
