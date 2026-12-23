'use client';
import { useState, type FormEvent } from 'react';
import { Button, Dialog, Input, Radio, Select, Tag, Textarea } from '../ds';
import { AUDIENCE_SIZES, BOOKING_FORMATS, MODE_OPTIONS } from '../../lib/content';

export function BookingForm() {
  const [format, setFormat] = useState('Keynote');
  const [err, setErr] = useState<{ name?: string; email?: string }>({});
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const next: { name?: string; email?: string } = {};
    if (!f.get('name')) next.name = 'Please add your name.';
    if (!/^\S+@\S+\.\S+$/.test(String(f.get('email') || ''))) next.email = 'Please enter a valid email.';
    setErr(next);
    if (!Object.keys(next).length) {
      setSent(true);
      form.reset();
    }
  };

  return (
    <>
      <form
        onSubmit={submit}
        noValidate
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit,minmax(min(220px,100%),1fr))',
          gap: 20,
          padding: 'clamp(24px,4vw,40px)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-xl)',
          background: 'var(--white)',
          boxShadow: 'var(--shadow-2)',
        }}
      >
        <Input name="name" label="Full name" required error={err.name} />
        <Input name="org" label="Organization" />
        <Input name="email" type="email" label="Email" required error={err.email} />
        <Input name="phone" type="tel" label="Phone" />
        <div style={{ gridColumn: '1 / -1', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--navy-900)' }}>Format</span>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {BOOKING_FORMATS.map((label) => (
              <Tag key={label} selected={format === label} onClick={() => setFormat(label)}>
                {label}
              </Tag>
            ))}
          </div>
          <input type="hidden" name="format" value={format} />
        </div>
        <Input name="date" type="date" label="Event date" hint="Approximate is fine." />
        <Select name="size" label="Audience size" placeholder="Select" options={AUDIENCE_SIZES} />
        <div style={{ gridColumn: '1 / -1' }}>
          <Radio name="mode" variant="card" direction="row" defaultValue="person" options={MODE_OPTIONS} />
        </div>
        <div style={{ gridColumn: '1 / -1' }}>
          <Textarea
            name="msg"
            label="Audience & goals"
            rows={4}
            placeholder="Who will be in the room, and what should they leave with?"
          />
        </div>
        <div style={{ gridColumn: '1 / -1' }}>
          <Button type="submit" size="lg" fullWidth iconRight="arrow-right">
            Send booking request
          </Button>
        </div>
      </form>

      <Dialog
        open={sent}
        onClose={() => setSent(false)}
        title="Thank you — request received."
        description={`We’ve logged your ${format.toLowerCase()} request. Our team will reply within two business days to schedule a discovery call.`}
      >
        <Button onClick={() => setSent(false)}>Done</Button>
      </Dialog>
    </>
  );
}
