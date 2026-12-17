import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { FestivalStudioClient } from '@/components/festivals/festival-studio';
import { AdBanner } from '@/components/ad-banner';
import { PageHeadingText } from '@/components/localized-text';
import type { CountryCode } from '@/data/holidays';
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
    title: seo.festivalsTitle,
    description: seo.festivalsDescription,
    keywords: seo.festivalsKeywords,
    alternates: buildLanguageAlternates('/festivals', 'path', lang, false),
    openGraph: {
      title: `${seo.festivalsTitle} — ${SITE_NAME}`,
      description: seo.festivalsDescription,
      url: `${SITE_URL}/festivals`,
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

const VALID_CODES = new Set<CountryCode>([
  'US',
  'CA',
  'GB',
  'CH',
  'NL',
  'SE',
  'AU',
  'NZ',
  'IE',
  'DE',
  'FR',
  'ID',
]);

export default async function FestivalsPage({
  searchParams,
}: {
  searchParams: Promise<{ country?: string; lang?: string }>;
}) {
  const params = await searchParams;
  const code = params.country?.toUpperCase() as CountryCode | undefined;
  const initialCountry = code && VALID_CODES.has(code) ? code : 'ALL';

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'International Festival & Holiday Studio',
    url: `${SITE_URL}/festivals`,
    inLanguage: [...SUPPORTED_LANGUAGES],
    description:
      'Live upcoming international holiday calendar, ready greetings, and custom card makers for USA, Canada, UK, Switzerland, Netherlands, Sweden, Australia, New Zealand, Ireland, Germany, France, and Indonesia.',
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE_NAME, item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Festival Studio', item: `${SITE_URL}/festivals` },
    ],
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([collectionSchema, breadcrumbSchema]) }}
      />

      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
        <Link href="/" className="hover:text-indigo-600 dark:hover:text-indigo-400">
          {SITE_NAME}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="font-medium text-slate-900 dark:text-white">Festival Studio</span>
      </nav>

      <PageHeadingText page="festivals" />

      <AdBanner slot="festivals-top" variant="top" />

      <FestivalStudioClient initialCountry={initialCountry} />
    </main>
  );
}
