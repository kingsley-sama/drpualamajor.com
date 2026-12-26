'use client';
import { useMemo, useState } from 'react';
import { ArticleCard, Input } from '../ds';
import { ARTICLES, INSIGHT_CATEGORIES, R } from '../../lib/content';
import { PageHero } from './PageHero';
import { Reveal } from './Reveal';
import { FilterTabs } from './SectionTabs';

export function InsightsView() {
  const [cat, setCat] = useState('all');
  const [q, setQ] = useState('');

  const list = useMemo(
    () =>
      ARTICLES.filter(
        (a) => (cat === 'all' || a.category === cat) && a.title.toLowerCase().includes(q.toLowerCase()),
      ),
    [cat, q],
  );
  const featured = list[0];
  const rest = list.slice(1);
  const tabs = [{ id: 'all', label: 'All' }, ...INSIGHT_CATEGORIES.map((c) => ({ id: c, label: c }))];

  return (
    <>
      <PageHero
        eyebrow="Insights & Perspectives"
        title={
          <>
            Strategic Thinking for <span style={{ color: 'var(--gold-500)' }}>Purpose-Driven Living</span>
          </>
        }
        lead="Essays on leadership, health equity, faith and purpose — from Dr. Amajor’s work in hospitals, boardrooms and classrooms."
        image={R.photoBusy}
        tabs={<FilterTabs label="Insights" items={tabs} value={cat} onChange={setCat} anchor="insights-list" />}
      />

      <section id="insights-list" style={{ padding: 'var(--section-y-after-hero) 0 var(--section-y)', scrollMarginTop: 112 }}>
        <Reveal style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--gutter)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24, flexWrap: 'wrap' }}>
            <div style={{ flex: '1 1 300px', minWidth: 0 }}>
              <h2 style={{ fontSize: 'var(--fs-h2)', lineHeight: 'var(--lh-h2)', letterSpacing: 'var(--ls-h2)' }}>Latest insights</h2>
            </div>
            <div style={{ width: 'min(280px,100%)' }}>
              <Input
                iconLeft="search"
                placeholder="Search insights"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                aria-label="Search insights"
              />
            </div>
          </div>

          {!list.length && <p style={{ marginTop: 48, color: 'var(--text-muted)' }}>No insights match your search.</p>}

          {featured && (
            <div style={{ marginTop: 'var(--space-12)' }}>
              <ArticleCard
                layout="horizontal"
                image={featured.image}
                category={featured.category}
                title={featured.title}
                excerpt={featured.excerpt}
                date={featured.date}
                readTime={featured.readTime}
                href={`/insights/${featured.id}`}
              />
            </div>
          )}

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(min(300px,100%),1fr))',
              gap: 32,
              marginTop: 'var(--space-16)',
            }}
          >
            {rest.map((a) => (
              <ArticleCard
                key={a.id}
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
    </>
  );
}
