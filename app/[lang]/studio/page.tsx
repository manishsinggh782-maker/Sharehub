import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import { StudioPageClient } from '@/components/studio/studio-page-client';
import { AdBanner } from '@/components/ad-banner';
import { PageHeadingText } from '@/components/localized-text';
import {
  buildLanguageAlternates,
  isSupportedLang,
  LANGUAGE_MAP,
  localizedPath,
  SEO_BY_LANG,
  SUPPORTED_LANGUAGES,
} from '@/lib/i18n';
import { SITE_NAME, SITE_URL } from '@/lib/site-config';

export const dynamicParams = false;

export function generateStaticParams() {
  return SUPPORTED_LANGUAGES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isSupportedLang(lang)) return {};
  const seo = SEO_BY_LANG[lang];

  return {
    title: seo.studioTitle,
    description: seo.studioDescription,
    keywords: seo.studioKeywords,
    alternates: buildLanguageAlternates('/studio', 'path', lang, true),
    openGraph: {
      title: `${seo.studioTitle} — ${SITE_NAME}`,
      description: seo.studioDescription,
      url: `${SITE_URL}/${lang}/studio`,
      locale: LANGUAGE_MAP[lang].ogLocale,
      alternateLocale: SUPPORTED_LANGUAGES.filter((l) => l !== lang).map(
        (l) => LANGUAGE_MAP[l].ogLocale
      ),
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${seo.studioTitle} — ${SITE_NAME}`,
      description: seo.studioDescription,
    },
  };
}

export default async function LocalizedStudioPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isSupportedLang(lang)) notFound();

  const studioSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: `${SITE_NAME} Greeting Card Studio`,
    url: `${SITE_URL}/${lang}/studio`,
    applicationCategory: 'DesignApplication',
    operatingSystem: 'All',
    inLanguage: lang,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE_NAME, item: `${SITE_URL}/${lang}` },
      { '@type': 'ListItem', position: 2, name: 'Greeting Card Studio', item: `${SITE_URL}/${lang}/studio` },
    ],
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([studioSchema, breadcrumbSchema]) }}
      />

      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
        <Link href={localizedPath('/', lang)} className="hover:text-indigo-600 dark:hover:text-indigo-400">
          {SITE_NAME}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="font-medium text-slate-900 dark:text-white">Greeting Card Studio</span>
      </nav>

      <PageHeadingText page="studio" serverLang={lang} />

      <AdBanner slot="studio-top" variant="top" />

      <StudioPageClient />

      <AdBanner slot="studio-bottom" variant="mid" />
    </main>
  );
}
