import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import { FestivalStudioClient } from '@/components/festivals/festival-studio';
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
    title: seo.festivalsTitle,
    description: seo.festivalsDescription,
    keywords: seo.festivalsKeywords,
    alternates: buildLanguageAlternates('/festivals', 'path', lang, true),
    openGraph: {
      title: `${seo.festivalsTitle} — ${SITE_NAME}`,
      description: seo.festivalsDescription,
      url: `${SITE_URL}/${lang}/festivals`,
      locale: LANGUAGE_MAP[lang].ogLocale,
      alternateLocale: SUPPORTED_LANGUAGES.filter((l) => l !== lang).map(
        (l) => LANGUAGE_MAP[l].ogLocale
      ),
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${seo.festivalsTitle} — ${SITE_NAME}`,
      description: seo.festivalsDescription,
    },
  };
}

export default async function LocalizedFestivalsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isSupportedLang(lang)) notFound();

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'International Festival & Holiday Studio',
    url: `${SITE_URL}/${lang}/festivals`,
    inLanguage: lang,
    description:
      'Live upcoming international holiday calendar, ready greetings, and custom card makers for USA, Canada, UK, Switzerland, Netherlands, Sweden, Australia, New Zealand, Ireland, Germany, France, and Indonesia.',
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE_NAME, item: `${SITE_URL}/${lang}` },
      { '@type': 'ListItem', position: 2, name: 'Festival Studio', item: `${SITE_URL}/${lang}/festivals` },
    ],
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([collectionSchema, breadcrumbSchema]) }}
      />

      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
        <Link href={localizedPath('/', lang)} className="hover:text-indigo-600 dark:hover:text-indigo-400">
          {SITE_NAME}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="font-medium text-slate-900 dark:text-white">Festival Studio</span>
      </nav>

      <PageHeadingText page="festivals" serverLang={lang} />

      <AdBanner slot="festivals-top" variant="top" />

      <FestivalStudioClient initialCountry="ALL" serverLang={lang} />
    </main>
  );
}
