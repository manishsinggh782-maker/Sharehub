import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { INTERNATIONAL_HOLIDAYS } from '@/data/holidays';
import { isSupportedLang, SUPPORTED_LANGUAGES } from '@/lib/i18n';
import { buildFestivalMetadata, FestivalDetailView } from '@/components/festivals/festival-detail-view';

export const dynamicParams = false;

export function generateStaticParams() {
  return SUPPORTED_LANGUAGES.flatMap((lang) =>
    INTERNATIONAL_HOLIDAYS.map((h) => ({ lang, slug: h.id }))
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
