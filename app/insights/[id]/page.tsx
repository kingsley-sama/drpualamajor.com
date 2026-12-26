import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArticleCard, Badge, Button, Photo, Quote } from '../../../components/ds';
import { Reveal } from '../../../components/site/Reveal';
import { ShareRow } from '../../../components/site/ShareRow';
import { Newsletter } from '../../../components/site/Newsletter';
import { ARTICLES } from '../../../lib/content';

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ id: a.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const article = ARTICLES.find((a) => a.id === id);
  if (!article) return { title: 'Insight — Dr. Paul Amajor' };
  return { title: `${article.title} — Dr. Paul Amajor`, description: article.excerpt };
}

export default async function ArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const article = ARTICLES.find((a) => a.id === id);
  if (!article) notFound();
  const more = ARTICLES.filter((a) => a.id !== article.id).slice(0, 2);

  return (
    <>
      {/* clears the fixed header, as the artifact's nav spacer did on pages without a hero */}
      <div style={{ height: 104, background: 'var(--white)' }} />
      <section style={{ padding: 'clamp(48px,7vw,96px) 0 var(--space-12)' }}>
        <Reveal
          style={{
            maxWidth: 'var(--container-narrow)',
            margin: '0 auto',
            padding: '0 var(--gutter)',
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
          }}
        >
          <Button variant="ghost" size="sm" iconLeft="arrow-left" href="/insights" style={{ paddingLeft: 0, alignSelf: 'flex-start' }}>
            All insights
          </Button>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', fontSize: 14, color: 'var(--text-muted)' }}>
            <Badge tone="tint">{article.category}</Badge>
            <span>
              {article.date} · {article.readTime}
            </span>
          </div>
          <h1 style={{ fontSize: 'var(--fs-h1)', lineHeight: 'var(--lh-h1)', letterSpacing: 'var(--ls-h1)' }}>{article.title}</h1>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingTop: 20,
              borderTop: '1px solid var(--border-subtle)',
            }}
          >
            <span style={{ fontSize: 15, fontWeight: 600, color: 'var(--navy-900)' }}>By Dr. Paul Amajor</span>
            <ShareRow />
          </div>
        </Reveal>
      </section>

      <div style={{ maxWidth: 1040, margin: '0 auto', padding: '0 var(--gutter)' }}>
        <Photo src={article.image} ratio="16/9" placeholder="Article image" alt="" />
      </div>

      <section style={{ padding: 'var(--space-16) 0 var(--section-y)' }}>
        <Reveal
          style={{
            maxWidth: 'var(--container-narrow)',
            margin: '0 auto',
            padding: '0 var(--gutter)',
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
            fontSize: 'var(--fs-body-l)',
            lineHeight: 1.75,
          }}
        >
          <p style={{ fontSize: 'var(--fs-lead)', color: 'var(--navy-900)' }}>{article.excerpt}</p>
          <p style={{ color: 'var(--text-muted)', fontStyle: 'italic', fontSize: 15 }}>
            [Full article body — imported from the existing blog.]
          </p>
          <Quote variant="inline" align="left">
            Clarity doesn’t always come instantly — but it always comes to those who keep walking.
          </Quote>
        </Reveal>
      </section>

      <section style={{ padding: 'var(--section-y) 0', background: 'var(--paper)' }}>
        <Reveal style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--gutter)' }}>
          <h2 style={{ fontSize: 'var(--fs-h2)', marginBottom: 'var(--space-10)' }}>Keep reading</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(300px,100%),1fr))', gap: 32 }}>
            {more.map((a) => (
              <ArticleCard
                key={a.id}
                layout="horizontal"
                image={a.image}
                category={a.category}
                title={a.title}
                excerpt={a.excerpt}
                date={a.date}
                readTime={a.readTime}
                href={`/insights/${a.id}`}
              />
            ))}
          </div>
        </Reveal>
      </section>

      <Newsletter />
    </>
  );
}
