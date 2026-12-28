import { plans } from '@/lib/plans';
import { casebook } from '@/lib/cases/casebook';
import { guides } from '@/lib/guides';
import { MetadataRoute } from 'next';
import { CATEGORIES, TOOLS } from '@/lib/tools-data';
import { CHANGELOG_LAST_MODIFIED } from '@/lib/changelog';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const REVIEW_DATE = new Date('2026-08-19T00:00:00+09:00');
const CONTENT_UPDATE = new Date('2026-12-28T00:00:00+09:00');

export default function sitemap(): MetadataRoute.Sitemap {
  const toolUrls: MetadataRoute.Sitemap = TOOLS.map((tool) => ({
    url: `${BASE_URL}${tool.route}`,
    lastModified: CONTENT_UPDATE,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const hubPages: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/tools`,
      lastModified: CONTENT_UPDATE,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    ...CATEGORIES.map((category) => ({
      url: `${BASE_URL}/tools/${category.id}`,
      lastModified: CONTENT_UPDATE,
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    })),
  ];

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/about`,
      lastModified: CONTENT_UPDATE,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: CONTENT_UPDATE,
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/privacy`,
      lastModified: CONTENT_UPDATE,
      changeFrequency: 'monthly' as const,
      priority: 0.3,
    },
    { url: `${BASE_URL}/terms`, lastModified: REVIEW_DATE, changeFrequency: 'monthly' as const, priority: 0.3 },
    {
      url: `${BASE_URL}/editorial-policy`,
      lastModified: CONTENT_UPDATE,
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/changelog`,
      lastModified: new Date(`${CHANGELOG_LAST_MODIFIED}T00:00:00+09:00`),
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/guides`,
      lastModified: CONTENT_UPDATE,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    },
    ...[
      ...guides.map((g) => '/guides/' + g.id),
      '/cases',
      '/compare',
      '/plan',
      '/plan/timeline',
      ...plans.map(p => '/plan/' + p.id),
      ...casebook.map((c) => '/cases/' + c.slug),
    ].map((path) => ({
      url: BASE_URL + path,
      lastModified: CONTENT_UPDATE,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];

  return [
    {
      url: BASE_URL,
      lastModified: CONTENT_UPDATE,
      changeFrequency: 'weekly' as const,
      priority: 1.0,
    },
    ...staticPages,
    ...hubPages,
    ...toolUrls,
  ];
}
