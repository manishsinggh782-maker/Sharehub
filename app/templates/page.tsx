import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { TemplateGallery } from '@/components/templates/template-gallery';
import { ALL_TEMPLATES } from '@/data/templates';
import { SITE_NAME, SITE_URL } from '@/lib/site-config';

export const metadata: Metadata = {
  title: `${ALL_TEMPLATES.length}+ Editable Card & Invitation Templates`,
  description:
    'Browse 250+ original, multi-layer editable templates for New Year 2027, Christmas, Birthday, Valentine’s Day, Boxing Day, Thanksgiving, Halloween, Easter, Graduation, and Weddings.',
  alternates: { canonical: '/templates' },
  openGraph: {
    title: `${ALL_TEMPLATES.length}+ Editable Card & Invitation Templates — ${SITE_NAME}`,
    description:
      'Browse multi-layer editable templates for international holidays, birthdays, weddings, and social graphics.',
    url: `${SITE_URL}/templates`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${ALL_TEMPLATES.length}+ Editable Card & Invitation Templates — ${SITE_NAME}`,
    description:
      'Open any editable greeting card or holiday design directly inside ShareTara Studio.',
  },
};

export default function TemplatesPage() {
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `${ALL_TEMPLATES.length}+ Editable Card & Design Templates`,
    url: `${SITE_URL}/templates`,
    description:
      'Curated international library of multi-layer editable greeting card and invitation templates.',
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE_NAME, item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Editable Templates', item: `${SITE_URL}/templates` },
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
        <span className="font-medium text-slate-900 dark:text-white">Editable Templates</span>
      </nav>

      <div className="space-y-2">
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Editable Card &amp; Design Templates ({ALL_TEMPLATES.length})
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          Every template opens directly in ShareTara Studio with customizable text blocks, replaceable photo frames, shapes, patterns, and local PNG/JPG/PDF/GIF export.
        </p>
      </div>

      <TemplateGallery />
    </main>
  );
}
