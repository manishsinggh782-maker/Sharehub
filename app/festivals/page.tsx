import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { FestivalStudioClient } from '@/components/festivals/festival-studio';
import type { CountryCode } from '@/data/holidays';
import { SITE_NAME, SITE_URL } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'International Festival & Holiday Card Studio',
  description:
    'Live countdowns, regional holiday dates, and customizable greeting card templates for the United States, Canada, United Kingdom, Australia, New Zealand, Ireland, Germany, and France.',
  alternates: { canonical: '/festivals' },
  openGraph: {
    title: `International Festival & Holiday Card Studio — ${SITE_NAME}`,
    description:
      'Live countdowns, accurate holiday calendars, and regional card makers across North America, Europe, and Oceania.',
    url: `${SITE_URL}/festivals`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `International Festival & Holiday Studio — ${SITE_NAME}`,
    description:
      'Regional holiday calendars & custom card makers for US, Canada, UK, Australia, NZ, Ireland, Germany, and France.',
  },
};

const VALID_CODES = new Set<CountryCode>(['US', 'CA', 'GB', 'AU', 'NZ', 'IE', 'DE', 'FR']);

export default async function FestivalsPage({
  searchParams,
}: {
  searchParams: Promise<{ country?: string }>;
}) {
  const params = await searchParams;
  const code = params.country?.toUpperCase() as CountryCode | undefined;
  const initialCountry = code && VALID_CODES.has(code) ? code : 'ALL';

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'International Festival & Holiday Studio',
    url: `${SITE_URL}/festivals`,
    description:
      'Live upcoming holiday calendar and custom card makers for USA, Canada, UK, Australia, New Zealand, Ireland, Germany, and France.',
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

      <div className="space-y-2">
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          International Festival &amp; Holiday Studio
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          Explore accurate upcoming public holidays and cultural celebrations across the USA, Canada, UK, Australia, New Zealand, Ireland, Germany, and France—and launch a matching card maker in one click.
        </p>
      </div>

      <FestivalStudioClient initialCountry={initialCountry} />
    </main>
  );
}
