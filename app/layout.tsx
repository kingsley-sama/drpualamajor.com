import type { Metadata } from 'next';
import './globals.css';
import { SiteProvider } from '../components/site/SiteProvider';
import { Header } from '../components/site/Header';
import { Footer } from '../components/site/Footer';

/**
 * Arms the scroll reveal before the first paint, so a revealed block is never
 * shown and then snatched away. Nothing else may depend on this running: if
 * scripting is off the flag is absent, the reveal rules do not match, and
 * every page renders as ordinary static content.
 */
const ARM_REVEAL = `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.dataset.revealReady='1'}}catch(e){}`;

export const metadata: Metadata = {
  title: 'Dr. Paul Amajor, MD, FACHE',
  description:
    'Healthcare leader, philanthropist, executive strategist and faith-driven speaker — empowering emerging leaders to break limitations and rise into purpose.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // ARM_REVEAL writes data-reveal-ready here before React hydrates, which is
    // the point of it; without this React reports the attribute it did not
    // render as a mismatch.
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: ARM_REVEAL }} />
      </head>
      <body>
        <SiteProvider>
          <div style={{ minHeight: '100vh', background: 'var(--white)', display: 'flex', flexDirection: 'column' }}>
            <Header />
            <main style={{ flex: 1 }}>{children}</main>
            <Footer />
          </div>
        </SiteProvider>
      </body>
    </html>
  );
}
