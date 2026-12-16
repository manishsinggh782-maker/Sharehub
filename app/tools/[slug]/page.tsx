import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CheckCircle2, ChevronRight, ShieldCheck } from 'lucide-react';
import { ALL_TOOLS, getToolBySlug } from '@/data/tools';
import { getTemplatesForTool } from '@/data/templates';
import { SITE_NAME, SITE_URL } from '@/lib/site-config';
import {
  buildLanguageAlternates,
  buildToolLocalizedSeo,
  LANGUAGE_MAP,
  normalizeLang,
  SUPPORTED_LANGUAGES,
} from '@/lib/i18n';
import { ToolRenderer } from '@/components/tools/tool-renderer';
import { ToolCard } from '@/components/tool-card';
import { TemplateThumbnail } from '@/components/studio/template-thumbnail';
import { AdBanner } from '@/components/ad-banner';
import { ToolHeadingText } from '@/components/localized-text';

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
  const tool = getToolBySlug(slug);
  if (!tool) return {};

  const lang = normalizeLang(sp.lang);
  const localized = buildToolLocalizedSeo(tool, lang);
  const ogLocale = LANGUAGE_MAP[lang].ogLocale;

  return {
    title: localized.title,
    description: localized.description,
    keywords: localized.keywords,
    alternates: buildLanguageAlternates(`/tools/${tool.slug}`, 'query'),
    openGraph: {
      title: `${localized.title} — ${SITE_NAME}`,
      description: localized.description,
      url:
        lang === 'en'
          ? `${SITE_URL}/tools/${tool.slug}`
          : `${SITE_URL}/tools/${tool.slug}?lang=${lang}`,
      locale: ogLocale,
      alternateLocale: SUPPORTED_LANGUAGES.filter((l) => l !== lang).map(
        (l) => LANGUAGE_MAP[l].ogLocale
      ),
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${localized.title} — ${SITE_NAME}`,
      description: localized.description,
    },
  };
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
  const tool = getToolBySlug(slug);
  if (!tool) notFound();

  const lang = normalizeLang(sp.lang);
  const localizedSeo = buildToolLocalizedSeo(tool, lang);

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
    inLanguage: [...SUPPORTED_LANGUAGES],
    description: localizedSeo.description,
    keywords: localizedSeo.keywords.join(', '),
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
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([softwareSchema, breadcrumbSchema, faqSchema]),
        }}
      />

      {/* Breadcrumb Navigation */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400"
      >
        <Link href={lang === 'en' ? '/' : `/${lang}`} className="hover:text-indigo-600 dark:hover:text-indigo-400">
          {SITE_NAME}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <Link
          href={lang === 'en' ? '/tools' : `/tools?lang=${lang}`}
          className="hover:text-indigo-600 dark:hover:text-indigo-400"
        >
          <ToolHeadingText kind="allTools" serverLang={lang} />
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="font-medium text-slate-900 dark:text-white">{tool.name}</span>
      </nav>

      {/* 1. Tool Name and H1 */}
      <header className="space-y-2">
        <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
          {tool.categoryLabel} · <ToolHeadingText kind="browserBased" serverLang={lang} />
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {tool.name}
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          {tool.shortDescription}
        </p>
      </header>

      {/* Top Ad Placement (above interactive tool workspace, matching reference layout) */}
      <AdBanner slot={`tool-top-${tool.slug}`} variant="top" />

      {/* 2. Functional Tool Interface */}
      <section aria-label={`${tool.name} Interactive Workspace`}>
        <ToolRenderer tool={tool} initialTemplateId={sp.template} />
      </section>

      {/* Mid Ad Placement (below workspace & quick info, above About This Tool) */}
      <AdBanner slot={`tool-mid-${tool.slug}`} variant="mid" />

      {/* Editorial & SEO Guidance Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 pt-2">
        <div className="space-y-10 lg:col-span-8">
          {/* 3. About This Tool */}
          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              <ToolHeadingText kind="about" toolName={tool.name} serverLang={lang} />
            </h2>
            {tool.about.map((para, idx) => (
              <p
                key={idx}
                className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300"
              >
                {para}
              </p>
            ))}
          </section>

          {/* 4 & 5. How to Use + Step-by-Step Instructions */}
          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              <ToolHeadingText kind="howToUse" toolName={tool.name} serverLang={lang} />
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

          {/* In-Content Ad Placement (between How to Use and Main Features, matching reference layout) */}
          <AdBanner slot={`tool-incontent-${tool.slug}`} variant="in-content" />

          {/* 6. Main Features */}
          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              <ToolHeadingText kind="mainFeatures" serverLang={lang} />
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
                <ToolHeadingText kind="commonUseCases" serverLang={lang} />
              </h2>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                {tool.useCases.map((uc, idx) => (
                  <li key={idx}>• {uc}</li>
                ))}
              </ul>
            </section>

            <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#131622]">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                <ToolHeadingText kind="practicalExamples" serverLang={lang} />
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
              <ToolHeadingText kind="faqsHeading" serverLang={lang} />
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

        {/* Sidebar: Privacy + Sidebar Ad + Related Templates */}
        <aside className="space-y-6 lg:col-span-4">
          {/* 12. Privacy Information */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 dark:border-slate-800 dark:bg-[#131622]">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
              <ShieldCheck className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              <h2>
                <ToolHeadingText kind="privacyHeading" serverLang={lang} />
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {tool.privacyNote}
            </p>
          </section>

          <AdBanner slot={`tool-sidebar-${tool.slug}`} variant="sidebar" />

          {/* 11. Related Templates */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                <ToolHeadingText kind="relatedTemplates" serverLang={lang} />
              </h2>
              <Link
                href={lang === 'en' ? '/templates' : `/templates?lang=${lang}`}
                className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
              >
                <ToolHeadingText kind="browseAll" serverLang={lang} />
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
            <ToolHeadingText kind="relatedTools" serverLang={lang} />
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
