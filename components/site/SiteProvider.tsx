'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Dialog, Toast, Tag, Input, Button, Icon } from '../ds';
import { STOCK_SPEAKER, FOUNDATION_EMAIL, type Video } from '../../lib/content';

type ToastState = { title: string; message?: string } | null;

type Ctx = {
  play: (v: Video) => void;
  openDonate: () => void;
  showToast: (title: string, message?: string) => void;
};

const SiteCtx = createContext<Ctx>({ play: () => {}, openDonate: () => {}, showToast: () => {} });
export const useSite = () => useContext(SiteCtx);

export function SiteProvider({ children }: { children: ReactNode }) {
  const [playing, setPlaying] = useState<Video | null>(null);
  const [donateOpen, setDonateOpen] = useState(false);
  const [donateFreq, setDonateFreq] = useState('One-time');
  const [donateAmt, setDonateAmt] = useState('$100');
  const [donateOther, setDonateOther] = useState('');
  const [donateDone, setDonateDone] = useState(false);
  const [toast, setToast] = useState<ToastState>(null);
  const tt = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const showToast = useCallback((title: string, message?: string) => {
    setToast({ title, message });
    clearTimeout(tt.current);
    tt.current = setTimeout(() => setToast(null), 4200);
  }, []);

  useEffect(() => () => clearTimeout(tt.current), []);

  const value = useMemo<Ctx>(
    () => ({
      play: (v) => setPlaying(v),
      openDonate: () => {
        setDonateOpen(true);
        setDonateDone(false);
      },
      showToast,
    }),
    [showToast],
  );

  const amt = donateAmt === 'Other' ? (donateOther ? '$' + donateOther : '') : donateAmt;
  const yt = playing?.youtubeId || '';
  const file = playing && playing.id === 'reel' && !yt ? STOCK_SPEAKER : '';

  return (
    <SiteCtx.Provider value={value}>
      {children}

      {/* Video player */}
      <Dialog
        open={!!playing}
        onClose={() => setPlaying(null)}
        title={playing?.title}
        description={playing?.category}
        width={960}
      >
        <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', aspectRatio: '16/9', background: 'var(--navy-950)', position: 'relative' }}>
          {yt ? (
            <iframe
              src={`https://www.youtube.com/embed/${yt}?autoplay=1&rel=0`}
              title="Video player"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
            />
          ) : file ? (
            <video
              src={file}
              controls
              autoPlay
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', background: '#000' }}
            />
          ) : (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 12,
                color: 'var(--navy-200)',
                textAlign: 'center',
                padding: 24,
              }}
            >
              <Icon name="youtube" size={36} />
              <span style={{ fontSize: 15, maxWidth: 360 }}>
                Video link pending — add the YouTube ID or MP4 for this talk and it will play here.
              </span>
            </div>
          )}
        </div>
      </Dialog>

      {/* Donate */}
      <Dialog
        open={donateOpen}
        onClose={() => setDonateOpen(false)}
        title={donateDone ? 'Thank you for your gift.' : 'Support Ignite Minds Foundation'}
        description={
          donateDone
            ? `Your ${donateFreq === 'Monthly' ? 'monthly ' : ''}gift of ${amt} will help a young person take their next step.`
            : 'Your gift funds scholarships, mentorship and learning resources for Nigerian youth.'
        }
        width={560}
      >
        {!donateDone ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--navy-900)' }}>Frequency</span>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {['One-time', 'Monthly'].map((label) => (
                  <Tag key={label} selected={donateFreq === label} onClick={() => setDonateFreq(label)}>
                    {label}
                  </Tag>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--navy-900)' }}>Amount (USD)</span>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {['$25', '$50', '$100', '$250', 'Other'].map((label) => (
                  <Tag key={label} selected={donateAmt === label} onClick={() => setDonateAmt(label)}>
                    {label}
                  </Tag>
                ))}
              </div>
            </div>
            {donateAmt === 'Other' && (
              <Input
                type="number"
                label="Custom amount"
                placeholder="e.g. 75"
                value={donateOther}
                onChange={(e) => setDonateOther(e.target.value.replace(/[^0-9]/g, ''))}
              />
            )}
            <Button
              variant="accent"
              size="lg"
              fullWidth
              iconRight="arrow-right"
              onClick={() => {
                if (amt) setDonateDone(true);
              }}
            >
              {amt ? `Give ${amt}${donateFreq === 'Monthly' ? ' monthly' : ''}` : 'Enter an amount'}
            </Button>
            <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              You’ll be taken to a secure checkout. Prefer bank transfer or ₦? Email {FOUNDATION_EMAIL}.
            </span>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start' }}>
            <span style={{ color: 'var(--status-success)' }}>
              <Icon name="heart-handshake" size={36} />
            </span>
            <p style={{ color: 'var(--text-muted)' }}>
              A receipt is on its way to your inbox. Thank you for investing in the next generation of Nigerian leaders.
            </p>
            <Button onClick={() => setDonateOpen(false)}>Done</Button>
          </div>
        )}
      </Dialog>

      {toast && (
        <div style={{ position: 'fixed', right: 24, bottom: 24, zIndex: 100, maxWidth: 'min(420px,calc(100vw - 48px))' }}>
          <Toast title={toast.title} message={toast.message} tone="success" onClose={() => setToast(null)} />
        </div>
      )}
    </SiteCtx.Provider>
  );
}
