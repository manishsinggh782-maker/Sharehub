import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { TemplateGallery } from '@/components/templates/template-gallery';
import { AdBanner } from '@/components/ad-banner';
import { PageHeadingText } from '@/components/localized-text';
import { ALL_TEMPLATES } from '@/data/templates';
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
    title: seo.templatesTitle,
    description: seo.templatesDescription,
    keywords: seo.templatesKeywords,
    alternates: buildLanguageAlternates('/templates', 'query'),
    openGraph: {
      title: `${seo.templatesTitle} — ${SITE_NAME}`,
      description: seo.templatesDescription,
      url: lang === 'en' ? `${SITE_URL}/templates` : `${SITE_URL}/templates?lang=${lang}`,
      locale: LANGUAGE_MAP[lang].ogLocale,
      alternateLocale: SUPPORTED_LANGUAGES.filter((l) => l !== lang).map(
        (l) => LANGUAGE_MAP[l].ogLocale
      ),
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${seo.templatesTitle} — ${SITE_NAME}`,
      description: seo.templatesDescription,
    },
  };
}

export default function TemplatesPage() {
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `${ALL_TEMPLATES.length}+ Editable Card & Design Templates`,
    url: `${SITE_URL}/templates`,
    inLanguage: [...SUPPORTED_LANGUAGES],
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

      <PageHeadingText page="templates" countSuffix={`(${ALL_TEMPLATES.length})`} />

      <AdBanner slot="templates-top" variant="top" />

      <TemplateGallery />
    </main>
  );
}
