import React from 'react';
import type { Metadata } from 'next';
import { ALL_TOOLS } from '@/data/tools';
import { normalizeLang } from '@/lib/i18n';
import { buildToolPageMetadata, ToolPageView } from '@/components/tools/tool-page-view';

export function generateStaticParams() {
  return ALL_TOOLS.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sp = await searchParams;
  const lang = normalizeLang(sp.lang);
  return buildToolPageMetadata(slug, lang, false);
}

export default async function ToolDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ template?: string; lang?: string }>;
}) {
  const { slug } = await params;
  const sp = await searchParams;
  const lang = normalizeLang(sp.lang);

  return (
    <ToolPageView
      slug={slug}
      lang={lang}
      isLocalizedRoute={false}
      initialTemplateId={sp.template}
    />
  );
}
