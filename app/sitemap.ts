import type { MetadataRoute } from 'next';
import { ARTICLES } from '@/content/articles/data';
import { SITE_URL } from '@/lib/nav';

export const dynamic = 'force-static';

const PAGES = ['', '/about', '/research', '/aquapulse', '/mycoloop', '/programmes', '/knowledge-hub', '/team', '/contact', '/partnership', '/floodsight', '/health', '/privacy', '/terms', '/sitemap'];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGES.map((p) => ({ url: `${SITE_URL}${p}`, changeFrequency: 'monthly' as const, priority: p === '' ? 1 : 0.7 })),
    ...ARTICLES.map((a) => ({ url: `${SITE_URL}/knowledge-hub/${a.category}/${a.slug}`, changeFrequency: 'monthly' as const, priority: 0.6 })),
  ];
}
