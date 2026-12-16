import React from 'react';
import type { Metadata } from 'next';
import { HomeClient } from '@/components/home/home-client';
import { FAQ_ITEMS } from '@/data/faqs';
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/site-config';

export const metadata: Metadata = {
  title: `${SITE_NAME} – International Creative Studio & 46+ Utility Tools`,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: `${SITE_NAME} – International Creative Studio & 46+ Utility Tools`,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} – International Creative Studio & 46+ Utility Tools`,
    description: SITE_DESCRIPTION,
  },
};

export default function HomePage() {
  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: SITE_NAME,
    url: SITE_URL,
    applicationCategory: 'DesignApplication',
    operatingSystem: 'All',
    description: SITE_DESCRIPTION,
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
      <HomeClient />
    </>
  );
}
