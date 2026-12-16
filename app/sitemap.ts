import type { MetadataRoute } from 'next';
import { ALL_TOOLS } from '@/data/tools';
import { LEGAL_LINKS, SITE_URL } from '@/lib/site-config';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const primaryRoutes = ['/', '/studio', '/templates', '/festivals', '/tools', '/faq'];
  const primarySet = new Set(primaryRoutes);

  const entries: MetadataRoute.Sitemap = [
    ...primaryRoutes.map((route) => ({
      url: route === '/' ? SITE_URL : `${SITE_URL}${route}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: route === '/' ? 1.0 : route === '/faq' ? 0.85 : 0.9,
    })),
    ...ALL_TOOLS.map((tool) => ({
      url: `${SITE_URL}/tools/${tool.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    })),
    ...LEGAL_LINKS.filter((link) => !primarySet.has(link.href)).map((link) => ({
      url: `${SITE_URL}${link.href}`,
      lastModified: now,
      changeFrequency: 'yearly' as const,
      priority: 0.5,
    })),
  ];

  return entries;
}
