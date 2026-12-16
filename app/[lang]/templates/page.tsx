import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import { TemplateGallery } from '@/components/templates/template-gallery';
import { AdBanner } from '@/components/ad-banner';
import { PageHeadingText } from '@/components/localized-text';
import { ALL_TEMPLATES } from '@/data/templates';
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
    title: seo.templatesTitle,
    description: seo.templatesDescription,
    keywords: seo.templatesKeywords,
    alternates: buildLanguageAlternates('/templates', 'path', lang, true),
    openGraph: {
      title: `${seo.templatesTitle} — ${SITE_NAME}`,
      description: seo.templatesDescription,
      url: `${SITE_URL}/${lang}/templates`,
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

export default async function LocalizedTemplatesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isSupportedLang(lang)) notFound();

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `${ALL_TEMPLATES.length}+ Editable Card & Design Templates`,
    url: `${SITE_URL}/${lang}/templates`,
    inLanguage: lang,
    description:
      'Curated international library of multi-layer editable greeting card and invitation templates.',
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE_NAME, item: `${SITE_URL}/${lang}` },
      { '@type': 'ListItem', position: 2, name: 'Editable Templates', item: `${SITE_URL}/${lang}/templates` },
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
        <span className="font-medium text-slate-900 dark:text-white">Editable Templates</span>
      </nav>

      <PageHeadingText page="templates" countSuffix={`(${ALL_TEMPLATES.length})`} serverLang={lang} />

      <AdBanner slot="templates-top" variant="top" />

      <TemplateGallery />
    </main>
  );
}
