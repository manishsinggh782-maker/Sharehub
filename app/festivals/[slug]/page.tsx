import React from 'react';
import type { Metadata } from 'next';
import { INTERNATIONAL_HOLIDAYS } from '@/data/holidays';
import { normalizeLang } from '@/lib/i18n';
import { buildFestivalMetadata, FestivalDetailView } from '@/components/festivals/festival-detail-view';

export const dynamicParams = false;

export function generateStaticParams() {
  return INTERNATIONAL_HOLIDAYS.map((h) => ({ slug: h.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return buildFestivalMetadata(slug, normalizeLang(undefined), false);
}

export default async function FestivalDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <FestivalDetailView slug={slug} lang="en" isLocalizedRoute={false} />;
}
