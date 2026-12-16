import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { LEGAL_LINKS, SITE_NAME, SITE_URL } from '@/lib/site-config';

export function LegalPageLayout({
  title,
  subtitle,
  path,
  schemaType = 'WebPage',
  lastUpdated = 'December 2026',
  children,
}: {
  title: string;
  subtitle: string;
  path?: string;
  schemaType?: 'WebPage' | 'AboutPage' | 'ContactPage';
  lastUpdated?: string;
  children: React.ReactNode;
}) {
  const pageUrl = path ? `${SITE_URL}${path}` : SITE_URL;
  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': schemaType,
    name: `${title} — ${SITE_NAME}`,
    description: subtitle,
    url: pageUrl,
    isPartOf: {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE_NAME, item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: title, item: pageUrl },
    ],
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([pageSchema, breadcrumbSchema]),
        }}
      />

      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
        <Link href="/" className="hover:text-indigo-600 dark:hover:text-indigo-400">
          {SITE_NAME}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="font-medium text-slate-900 dark:text-white">{title}</span>
      </nav>

      <header className="space-y-2 border-b border-slate-200 pb-6 dark:border-slate-800">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
          Updated {lastUpdated}
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {title}
        </h1>
        <p className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          {subtitle}
        </p>
      </header>

      <article className="space-y-6 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
        {children}
      </article>

      <aside className="border-t border-slate-200 pt-6 dark:border-slate-800">
        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
          ShareTara Information &amp; Legal Pages
        </p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs">
          {LEGAL_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="font-medium text-indigo-600 hover:underline dark:text-indigo-400"
            >
              {l.label}
            </Link>
          ))}
        </div>
      </aside>
    </main>
  );
}
