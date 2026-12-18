import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { INTERNATIONAL_HOLIDAYS } from '@/data/holidays';
import { isSupportedLang, SUPPORTED_LANGUAGES } from '@/lib/i18n';
import { buildFestivalMetadata, FestivalDetailView } from '@/components/festivals/festival-detail-view';

export const dynamicParams = true;
export const revalidate = 86400;

const PRIORITY_SLUGS = new Set(
  INTERNATIONAL_HOLIDAYS.filter(
    (h) =>
      h.toolSlug === 'new-year-card-maker' ||
      h.toolSlug === 'christmas-card-maker' ||
      h.toolSlug === 'boxing-day-card-maker' ||
      h.country === 'CH' ||
      h.country === 'NL' ||
      h.country === 'SE'
  ).map((h) => h.id)
);

export function generateStaticParams() {
  return SUPPORTED_LANGUAGES.flatMap((lang) =>
    INTERNATIONAL_HOLIDAYS.filter((h) => PRIORITY_SLUGS.has(h.id)).map((h) => ({
      lang,
      slug: h.id,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isSupportedLang(lang)) return {};
  return buildFestivalMetadata(slug, lang, true);
}

export default async function LocalizedFestivalDetailPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!isSupportedLang(lang)) notFound();
  return <FestivalDetailView slug={slug} lang={lang} isLocalizedRoute />;
}
