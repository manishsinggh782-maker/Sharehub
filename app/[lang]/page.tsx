import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { HomeClient } from '@/components/home/home-client';
import { FAQ_ITEMS } from '@/data/faqs';
import {
  isSupportedLang,
  LANGUAGE_MAP,
  SEO_BY_LANG,
  SUPPORTED_LANGUAGES,
  type SupportedLang,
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
  const { lang: rawLang } = await params;
  if (!isSupportedLang(rawLang)) return {};

  const lang: SupportedLang = rawLang;
  const seo = SEO_BY_LANG[lang];
  const languages: Record<string, string> = { 'x-default': SITE_URL };
  for (const code of SUPPORTED_LANGUAGES) {
    languages[code] = `${SITE_URL}/${code}`;
  }

  return {
    title: {
      absolute: seo.homeTitle,
    },
    description: seo.homeDescription,
    keywords: seo.homeKeywords,
    alternates: {
      canonical: `/${lang}`,
      languages,
    },
    openGraph: {
      title: seo.homeTitle,
      description: seo.homeDescription,
      url: `${SITE_URL}/${lang}`,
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

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  if (!isSupportedLang(rawLang)) notFound();

  const lang: SupportedLang = rawLang;
  const seo = SEO_BY_LANG[lang];

  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: SITE_NAME,
    url: `${SITE_URL}/${lang}`,
    applicationCategory: 'DesignApplication',
    operatingSystem: 'All',
    inLanguage: lang,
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
    inLanguage: lang,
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
