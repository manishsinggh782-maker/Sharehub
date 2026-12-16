import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { ToolsDirectory } from '@/components/tools/tools-directory';
import { AdBanner } from '@/components/ad-banner';
import { PageHeadingText } from '@/components/localized-text';
import { ALL_TOOLS } from '@/data/tools';
import {
  buildLanguageAlternates,
  LANGUAGE_MAP,
  normalizeLang,
  SEO_BY_LANG,
  SUPPORTED_LANGUAGES,
} from '@/lib/i18n';
import { SITE_NAME, SITE_URL } from '@/lib/site-config';

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  const lang = normalizeLang(sp.lang);
  const seo = SEO_BY_LANG[lang];

  return {
    title: seo.toolsTitle,
    description: seo.toolsDescription,
    keywords: seo.toolsKeywords,
    alternates: buildLanguageAlternates('/tools', 'query'),
    openGraph: {
      title: `${seo.toolsTitle} — ${SITE_NAME}`,
      description: seo.toolsDescription,
      url: lang === 'en' ? `${SITE_URL}/tools` : `${SITE_URL}/tools?lang=${lang}`,
      locale: LANGUAGE_MAP[lang].ogLocale,
      alternateLocale: SUPPORTED_LANGUAGES.filter((l) => l !== lang).map(
        (l) => LANGUAGE_MAP[l].ogLocale
      ),
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${seo.toolsTitle} — ${SITE_NAME}`,
      description: seo.toolsDescription,
    },
  };
}

export default async function ToolsIndexPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; lang?: string }>;
}) {
  const sp = await searchParams;
  const lang = normalizeLang(sp.lang);
  const seo = SEO_BY_LANG[lang];

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `${SITE_NAME} Creative & Utility Tools Directory`,
    url: `${SITE_URL}/tools`,
    inLanguage: [...SUPPORTED_LANGUAGES],
    description: seo.toolsDescription,
  };
  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: ALL_TOOLS.slice(0, 25).map((tool, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: tool.name,
      url: `${SITE_URL}/tools/${tool.slug}`,
    })),
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE_NAME, item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Tools', item: `${SITE_URL}/tools` },
    ],
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([collectionSchema, itemListSchema, breadcrumbSchema]),
        }}
      />

      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
        <Link href="/" className="hover:text-indigo-600 dark:hover:text-indigo-400">
          {SITE_NAME}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="font-medium text-slate-900 dark:text-white">All Tools</span>
      </nav>

      <PageHeadingText page="tools" countSuffix={`(${ALL_TOOLS.length})`} />

      <AdBanner slot="tools-directory-top" variant="top" />

      <ToolsDirectory initialQuery={sp.q ?? ''} />
    </main>
  );
}
