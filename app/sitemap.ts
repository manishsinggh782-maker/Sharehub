import type { MetadataRoute } from 'next';
import { INTERNATIONAL_HOLIDAYS } from '@/data/holidays';
import { ALL_TOOLS } from '@/data/tools';
import { SUPPORTED_LANGUAGES } from '@/lib/i18n';
import { LEGAL_LINKS, SITE_URL } from '@/lib/site-config';

function buildPathAlternates(path: string) {
  const clean = path === '/' ? '' : path;
  const languages: Record<string, string> = {
    'x-default': `${SITE_URL}${clean}`,
  };
  for (const lang of SUPPORTED_LANGUAGES) {
    languages[lang] = `${SITE_URL}/${lang}${clean}`;
  }
  return { languages };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const hubRoutes = ['/studio', '/templates', '/festivals', '/tools', '/faq'];
  const hubSet = new Set(['/', ...hubRoutes]);

  const entries: MetadataRoute.Sitemap = [
    // Root English homepage + all 7 localized homepages
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
      alternates: buildPathAlternates('/'),
    },
    ...SUPPORTED_LANGUAGES.map((lang) => ({
      url: `${SITE_URL}/${lang}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.95,
      alternates: buildPathAlternates('/'),
    })),

    // Primary hubs (root + all 7 languages)
    ...hubRoutes.flatMap((route) => {
      const alternates = buildPathAlternates(route);
      const priority = route === '/faq' ? 0.85 : 0.9;
      return [
        {
          url: `${SITE_URL}${route}`,
          lastModified: now,
          changeFrequency: 'weekly' as const,
          priority,
          alternates,
        },
        ...SUPPORTED_LANGUAGES.map((lang) => ({
          url: `${SITE_URL}/${lang}${route}`,
          lastModified: now,
          changeFrequency: 'weekly' as const,
          priority: 0.85,
          alternates,
        })),
      ];
    }),

    // Every tool (root + all 7 language URLs per tool)
    ...ALL_TOOLS.flatMap((tool) => {
      const toolPath = `/tools/${tool.slug}`;
      const alternates = buildPathAlternates(toolPath);
      return [
        {
          url: `${SITE_URL}${toolPath}`,
          lastModified: now,
          changeFrequency: 'weekly' as const,
          priority: 0.85,
          alternates,
        },
        ...SUPPORTED_LANGUAGES.map((lang) => ({
          url: `${SITE_URL}/${lang}${toolPath}`,
          lastModified: now,
          changeFrequency: 'weekly' as const,
          priority: 0.8,
          alternates,
        })),
      ];
    }),

    // Every individual festival page (root + all 7 language URLs per festival)
    ...INTERNATIONAL_HOLIDAYS.flatMap((holiday) => {
      const festivalPath = `/festivals/${holiday.id}`;
      const alternates = buildPathAlternates(festivalPath);
      return [
        {
          url: `${SITE_URL}${festivalPath}`,
          lastModified: now,
          changeFrequency: 'weekly' as const,
          priority: 0.82,
          alternates,
        },
        ...SUPPORTED_LANGUAGES.map((lang) => ({
          url: `${SITE_URL}/${lang}${festivalPath}`,
          lastModified: now,
          changeFrequency: 'weekly' as const,
          priority: 0.78,
          alternates,
        })),
      ];
    }),

    // Dedicated high-intent guide pages
    {
      url: `${SITE_URL}/cm-kamal-yojana-2026`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },

    // Policy & info pages
    ...LEGAL_LINKS.filter((link) => !hubSet.has(link.href)).map((link) => ({
      url: `${SITE_URL}${link.href}`,
      lastModified: now,
      changeFrequency: 'yearly' as const,
      priority: 0.5,
    })),
  ];

  return entries;
}
