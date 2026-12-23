import type { Metadata } from 'next';
import './globals.css';
import { SiteProvider } from '../components/site/SiteProvider';
import { Header } from '../components/site/Header';
import { Footer } from '../components/site/Footer';

export const metadata: Metadata = {
  title: 'Dr. Paul Amajor, MD, FACHE',
  description:
    'Healthcare leader, philanthropist, executive strategist and faith-driven speaker — empowering emerging leaders to break limitations and rise into purpose.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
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
