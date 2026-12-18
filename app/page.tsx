import React from 'react';
import type { Metadata } from 'next';
import { HomeClient } from '@/components/home/home-client';
import { FAQ_ITEMS } from '@/data/faqs';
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
    title: {
      absolute: seo.homeTitle,
    },
    description: seo.homeDescription,
    keywords: seo.homeKeywords,
    alternates: buildLanguageAlternates('/', 'home'),
    openGraph: {
      title: seo.homeTitle,
      description: seo.homeDescription,
      url: SITE_URL,
      locale: LANGUAGE_MAP[lang].ogLocale,
      alternateLocale: SUPPORTED_LANGUAGES.filter((l) => l !== lang).map(
        (l) => LANGUAGE_MAP[l].ogLocale
      ),
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.homeTitle,
      description: seo.homeDescription,
    },
  };
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const sp = await searchParams;
  const lang = normalizeLang(sp.lang);
  const seo = SEO_BY_LANG[lang];

  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: SITE_NAME,
    url: SITE_URL,
    applicationCategory: 'DesignApplication',
    operatingSystem: 'All',
    inLanguage: [...SUPPORTED_LANGUAGES],
    description: seo.homeDescription,
    keywords: seo.homeKeywords.join(', '),
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.slice(0, 6).map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([webAppSchema, faqSchema]) }}
      />
      <HomeClient initialLang={lang} />
    </>
  );
}
