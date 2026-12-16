import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { StudioPageClient } from '@/components/studio/studio-page-client';
import { SITE_NAME, SITE_URL } from '@/lib/site-config';

export const metadata: Metadata = {
  title: `Greeting Card & Design Studio`,
  description:
    'Design custom New Year 2027 & holiday greeting cards, invitations, posters, and social graphics with 250+ editable templates, tap-to-open reveals, local photo uploads, and PNG/JPG/PDF/GIF export.',
  alternates: { canonical: '/studio' },
  openGraph: {
    title: `Greeting Card & Design Studio — ${SITE_NAME}`,
    description:
      'Design animated tap-to-open greeting cards, invitations, and holiday posters with PNG, JPG, PDF, GIF & video export.',
    url: `${SITE_URL}/studio`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `Greeting Card & Design Studio — ${SITE_NAME}`,
    description:
      'Customize 250+ multi-layer holiday card templates locally in your browser.',
  },
};

export default async function StudioPage({
  searchParams,
}: {
  searchParams: Promise<{ template?: string; category?: string }>;
}) {
  const params = await searchParams;

  const studioSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: `${SITE_NAME} Greeting Card Studio`,
    url: `${SITE_URL}/studio`,
    applicationCategory: 'DesignApplication',
    operatingSystem: 'All',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE_NAME, item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Greeting Card Studio', item: `${SITE_URL}/studio` },
    ],
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([studioSchema, breadcrumbSchema]) }}
      />

      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
        <Link href="/" className="hover:text-indigo-600 dark:hover:text-indigo-400">
          {SITE_NAME}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="font-medium text-slate-900 dark:text-white">Greeting Card Studio</span>
      </nav>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Greeting Card &amp; Design Studio
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Browse 250+ editable templates, upload local photos, edit every layer, and download PNG, JPG, PDF, GIF, or Video.
          </p>
        </div>
      </div>

      <StudioPageClient
        initialTemplateId={params.template}
        initialCategory={params.category}
      />
    </main>
  );
}
