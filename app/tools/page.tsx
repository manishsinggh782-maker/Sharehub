import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { ToolsDirectory } from '@/components/tools/tools-directory';
import { ALL_TOOLS } from '@/data/tools';
import { SITE_NAME, SITE_URL } from '@/lib/site-config';

export const metadata: Metadata = {
  title: `All ${ALL_TOOLS.length} Creative & Utility Tools`,
  description: `Browse all ${ALL_TOOLS.length} browser-based tools on ShareTara: holiday card makers, photo collages, image compressor, social formatters, QR codes, games, and worksheets.`,
  alternates: { canonical: '/tools' },
  openGraph: {
    title: `All ${ALL_TOOLS.length} Creative & Utility Tools — ${SITE_NAME}`,
    description: `Explore ${ALL_TOOLS.length} free browser-based design, image, social, QR, game, and worksheet tools.`,
    url: `${SITE_URL}/tools`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `All ${ALL_TOOLS.length} Creative & Utility Tools — ${SITE_NAME}`,
    description: `Every browser-based tool on ${SITE_NAME}, completely free and local.`,
  },
};

export default async function ToolsIndexPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const sp = await searchParams;

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `${SITE_NAME} Creative & Utility Tools Directory`,
    url: `${SITE_URL}/tools`,
    description: metadata.description,
  };
  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: ALL_TOOLS.slice(0, 25).map((tool, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: tool.name,
      url: `${SITE_URL}/tools/${tool.slug}`,
    })),
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE_NAME, item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Tools', item: `${SITE_URL}/tools` },
    ],
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([collectionSchema, itemListSchema, breadcrumbSchema]),
        }}
      />

      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
        <Link href="/" className="hover:text-indigo-600 dark:hover:text-indigo-400">
          {SITE_NAME}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="font-medium text-slate-900 dark:text-white">All Tools</span>
      </nav>

      <div className="space-y-2">
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          All Creative &amp; Utility Tools ({ALL_TOOLS.length})
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          Every ShareTara tool runs directly in your browser without file uploads, watermarks, or forced signups.
        </p>
      </div>

      <ToolsDirectory initialQuery={sp.q ?? ''} />
    </main>
  );
}
