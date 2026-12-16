import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CheckCircle2, ChevronRight, ShieldCheck } from 'lucide-react';
import { ALL_TOOLS, getToolBySlug } from '@/data/tools';
import { getTemplatesForTool } from '@/data/templates';
import { SITE_NAME, SITE_URL } from '@/lib/site-config';
import { ToolRenderer } from '@/components/tools/tool-renderer';
import { ToolCard } from '@/components/tool-card';
import { TemplateThumbnail } from '@/components/studio/template-thumbnail';

export function generateStaticParams() {
  return ALL_TOOLS.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return {};

  return {
    title: tool.seoTitle,
    description: tool.seoDescription,
    alternates: {
      canonical: `/tools/${tool.slug}`,
    },
    openGraph: {
      title: tool.seoTitle,
      description: tool.seoDescription,
      url: `${SITE_URL}/tools/${tool.slug}`,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: tool.seoTitle,
      description: tool.seoDescription,
    },
  };
}

export default async function ToolDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ template?: string }>;
}) {
  const { slug } = await params;
  const sp = await searchParams;
  const tool = getToolBySlug(slug);
  if (!tool) notFound();

  const relatedTools = tool.relatedToolSlugs
    .map((s) => getToolBySlug(s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const relatedTemplates = getTemplatesForTool(tool.slug).slice(0, 4);

  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: tool.name,
    url: `${SITE_URL}/tools/${tool.slug}`,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'All',
    description: tool.seoDescription,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE_NAME, item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Tools', item: `${SITE_URL}/tools` },
      { '@type': 'ListItem', position: 3, name: tool.name, item: `${SITE_URL}/tools/${tool.slug}` },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: tool.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([softwareSchema, breadcrumbSchema, faqSchema]),
        }}
      />

      {/* 13. Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
        <Link href="/" className="hover:text-indigo-600 dark:hover:text-indigo-400">
          {SITE_NAME}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <Link href="/tools" className="hover:text-indigo-600 dark:hover:text-indigo-400">
          Tools
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="font-medium text-slate-900 dark:text-white">{tool.name}</span>
      </nav>

      {/* 1. Tool Name and H1 */}
      <header className="space-y-2">
        <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
          {tool.categoryLabel} · 100% Browser-Based
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {tool.name}
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          {tool.shortDescription}
        </p>
      </header>

      {/* 2. Functional Tool Interface */}
      <section aria-label={`${tool.name} Interactive Workspace`}>
        <ToolRenderer tool={tool} initialTemplateId={sp.template} />
      </section>

      {/* Editorial & SEO Guidance Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 pt-4">
        <div className="space-y-10 lg:col-span-8">
          {/* 3. About This Tool */}
          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              About {tool.name}
            </h2>
            {tool.about.map((para, idx) => (
              <p key={idx} className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                {para}
              </p>
            ))}
          </section>

          {/* 4 & 5. How to Use + Step-by-Step Instructions */}
          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              How to Use {tool.name}
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {tool.howToUseIntro}
            </p>
            <ol className="space-y-3">
              {tool.steps.map((step, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700 dark:border-slate-800 dark:bg-[#131622] dark:text-slate-300"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white tabular-nums">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* 6. Main Features */}
          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Main Features
            </h2>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {tool.features.map((feat, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700 dark:border-slate-800 dark:bg-[#131622] dark:text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 7 & 8. Use Cases & Examples */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#131622]">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Common Use Cases
              </h2>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                {tool.useCases.map((uc, idx) => (
                  <li key={idx}>• {uc}</li>
                ))}
              </ul>
            </section>

            <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#131622]">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Practical Examples
              </h2>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                {tool.examples.map((ex, idx) => (
                  <li key={idx}>• {ex}</li>
                ))}
              </ul>
            </section>
          </div>

          {/* 9. Frequently Asked Questions */}
          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Frequently Asked Questions
            </h2>
            <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-[#131622]">
              {tool.faqs.map((faq, idx) => (
                <div key={idx} className="p-5 space-y-1.5">
                  <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                    {faq.question}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar: Privacy + Related Templates */}
        <aside className="space-y-6 lg:col-span-4">
          {/* 12. Privacy Information */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 dark:border-slate-800 dark:bg-[#131622]">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
              <ShieldCheck className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              <h2>Privacy &amp; Local Processing</h2>
            </div>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {tool.privacyNote}
            </p>
          </section>

          {/* 11. Related Templates */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Related Templates
              </h2>
              <Link
                href="/templates"
                className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
              >
                Browse all
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {relatedTemplates.map((tpl) => (
                <Link
                  key={tpl.id}
                  href={`/studio?template=${tpl.id}`}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white hover:border-indigo-400 dark:border-slate-800 dark:bg-[#131622]"
                >
                  <TemplateThumbnail template={tpl} />
                  <p className="truncate p-2 text-xs font-semibold text-slate-900 dark:text-white">
                    {tpl.title}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        </aside>
      </div>

      {/* 10. Related Tools */}
      {relatedTools.length > 0 && (
        <section className="space-y-5 border-t border-slate-200 pt-10 dark:border-slate-800">
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Related Tools
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {relatedTools.map((rt) => (
              <ToolCard key={rt.slug} tool={rt} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
