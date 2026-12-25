import type { Metadata } from 'next';
import Link from 'next/link';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { notFound } from 'next/navigation';
import SiteShell from '@/components/SiteShell';
import ReadingProgress from '@/components/ReadingProgress';
import { ARTICLES, getArticle } from '@/content/articles/data';
import { FEATURE_ALT } from '@/content/articles/feature-alt';
import { SITE_URL } from '@/lib/nav';

type Params = { category: string; slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return ARTICLES.map((a) => ({ category: a.category, slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { category, slug } = await params;
  const a = getArticle(category, slug);
  if (!a) return {};
  const url = `/knowledge-hub/${a.category}/${a.slug}`;
  const image = `${SITE_URL}/Images/knowledge/covers/${a.slug}.jpg`;
  return {
    title: a.title,
    description: a.description,
    alternates: { canonical: url },
    openGraph: { title: a.title, description: a.description, url, type: 'article', images: [image] },
    twitter: { card: 'summary_large_image', title: a.title, description: a.description, images: [image] },
  };
}

export default async function ArticlePage({ params }: { params: Promise<Params> }) {
  const { category, slug } = await params;
  const a = getArticle(category, slug);
  if (!a) notFound();
  const url = `${SITE_URL}/knowledge-hub/${a.category}/${a.slug}`;
  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: a.title.split(' — ')[0],
      description: a.description,
      image: `${SITE_URL}/Images/knowledge/covers/${a.slug}.jpg`,
      mainEntityOfPage: url,
      author: { '@type': 'Organization', name: 'Rankine Innovation Lab' },
      publisher: { '@type': 'Organization', name: 'Rankine Innovation Lab', logo: { '@type': 'ImageObject', url: `${SITE_URL}/Images/rankine_logo.svg` } },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL + '/' },
        { '@type': 'ListItem', position: 2, name: 'Knowledge Hub', item: `${SITE_URL}/knowledge-hub` },
        { '@type': 'ListItem', position: 3, name: a.categoryLabel, item: `${SITE_URL}/knowledge-hub#${a.category}` },
        { '@type': 'ListItem', position: 4, name: a.title.split(' — ')[0], item: url },
      ],
    },
  ];
  const Body = a.Body;
  // Supply /public/Images/knowledge/features/<slug>.jpg to replace the placeholder.
  const hasFeature = existsSync(join(process.cwd(), 'public', 'Images', 'knowledge', 'features', `${a.slug}.jpg`));

  return (
    <SiteShell>
      {ld.map((o, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(o) }} />
      ))}

      <section className="art-hero" aria-labelledby="heroHeading">
        <div className="wrap">
          <div className="art-hero-inner">
            <div>
              <nav className="art-crumb mono" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span aria-hidden="true">&mdash;</span>
                <Link href="/knowledge-hub">Knowledge Hub</Link>
                <span aria-hidden="true">&mdash;</span>
                <strong aria-current="page">{a.categorySingular}</strong>
              </nav>
              <div className="art-type-badge"><span className="dot" />{a.badge}</div>
              <h1 className="art-title" id="heroHeading">{a.heroTitle}</h1>
              <p className="art-dek">{a.dek}</p>
              <div className="art-meta-row">
                <span className="item"><strong>Domain</strong>{a.domain}</span>
                <span className="item"><strong>Reading time</strong>{a.readTime}</span>
                <span className="item"><strong>Level</strong>{a.level}</span>
              </div>
            </div>
            <figure
              className="art-feature"
              style={hasFeature ? ({ '--feature-image': `url(/Images/knowledge/features/${a.slug}.jpg)` } as React.CSSProperties) : undefined}
              role="img"
              aria-label={FEATURE_ALT[a.slug] ?? `Feature image for ${a.title.split(' — ')[0]}`}
            >
              <figcaption>
                <span>{a.categorySingular}</span>
                <span>Knowledge Hub</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingBlock: 'clamp(3rem,6vw,4.5rem)' }}>
        <div className="wrap">
          <div className="art-layout">
            <article id="articleBody">
              <Body />
              <div className="art-refs reveal">
                <span className="lbl">References &amp; Source Base</span>
                <ol>
                  {a.refs.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ol>
              </div>
            </article>

            <aside className="art-sidebar" aria-label="Article details">
              <ReadingProgress targetId="articleBody" />
              <div className="art-side-card">
                <div className="art-side-head">Resource Details</div>
                <div className="art-side-body" style={{ padding: '0.4rem 1.1rem 0.2rem' }}>
                  {a.metaItems.map((m) => (
                    <div className="art-meta-item" key={m.main}>
                      <span className="dot" />
                      <div>
                        <div className="main">{m.main}</div>
                        <div className="sub">{m.sub}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="art-side-card">
                <div className="art-side-head">Continue Reading</div>
                <div className="art-side-body" style={{ padding: '0.4rem 1.1rem 0.2rem' }}>
                  <div className="art-related">
                    {a.related.map((r) => (
                      <Link className="art-related-link" href={r.href} key={r.href}>
                        <span className="arrow" aria-hidden="true">&rarr;</span>
                        <span className="txt"><span className="art-related-tag">{r.tag}</span>{r.title}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
              <div className="art-side-card art-side-cta">
                <div className="art-side-head">Engage with Rankine</div>
                <div className="art-side-body">
                  <p>{a.engage}</p>
                  <Link href="/contact" className="text-link">Discuss a partnership <span>&rarr;</span></Link>
                </div>
                <Link href="/knowledge-hub" className="art-side-back">&larr; Back to Knowledge Hub</Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
