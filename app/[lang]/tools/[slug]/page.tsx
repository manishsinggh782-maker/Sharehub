import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ALL_TOOLS } from '@/data/tools';
import { isSupportedLang, SUPPORTED_LANGUAGES } from '@/lib/i18n';
import { buildToolPageMetadata, ToolPageView } from '@/components/tools/tool-page-view';

export const dynamicParams = false;

export function generateStaticParams() {
  return SUPPORTED_LANGUAGES.flatMap((lang) =>
    ALL_TOOLS.map((tool) => ({ lang, slug: tool.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isSupportedLang(lang)) return {};
  return buildToolPageMetadata(slug, lang, true);
}

export default async function LocalizedToolDetailPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!isSupportedLang(lang)) notFound();

  return <ToolPageView slug={slug} lang={lang} isLocalizedRoute />;
}
