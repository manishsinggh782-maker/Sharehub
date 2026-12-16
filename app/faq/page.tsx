import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { FaqClient } from '@/components/faq-client';
import { FAQ_ITEMS } from '@/data/faqs';
import { SITE_NAME, SITE_URL } from '@/lib/site-config';

export const metadata: Metadata = {
  title: `Frequently Asked Questions (FAQ) — ${SITE_NAME}`,
  description:
    'Find answers about ShareTara’s New Year 2027 & festival card maker, editable templates, PNG/JPG/PDF/GIF exports, browser-local privacy, and Google AdSense cookie policies.',
  alternates: { canonical: '/faq' },
  openGraph: {
    title: `Frequently Asked Questions — ${SITE_NAME}`,
    description:
      'Answers covering ShareTara Card Studio, 250+ editable templates, international holiday dates, offline privacy, and advertising transparency.',
    url: `${SITE_URL}/faq`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `Frequently Asked Questions — ${SITE_NAME}`,
    description:
      'Answers covering ShareTara Card Studio, international holiday tools, browser privacy, and policy compliance.',
  },
};

export default function FaqPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE_NAME, item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'FAQ', item: `${SITE_URL}/faq` },
    ],
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([faqSchema, breadcrumbSchema]),
        }}
      />

      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
        <Link href="/" className="hover:text-indigo-600 dark:hover:text-indigo-400">
          {SITE_NAME}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="font-medium text-slate-900 dark:text-white">FAQ</span>
      </nav>

      <header className="space-y-2 border-b border-slate-200 pb-6 dark:border-slate-800">
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Frequently Asked Questions
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          Everything you need to know about designing New Year 2027 &amp; holiday cards, exporting GIF/PDF/PNG files, international calendars, local browser privacy, and advertising policies on {SITE_NAME}.
        </p>
      </header>

      <FaqClient />
    </main>
  );
}
