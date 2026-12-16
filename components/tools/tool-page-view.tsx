import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CheckCircle2, ChevronRight, ShieldCheck } from 'lucide-react';
import { getToolBySlug } from '@/data/tools';
import { getTemplatesForTool } from '@/data/templates';
import { SITE_NAME, SITE_URL } from '@/lib/site-config';
import {
  buildLanguageAlternates,
  buildToolLocalizedSeo,
  LANGUAGE_MAP,
  localizedPath,
  SUPPORTED_LANGUAGES,
  UI_COPY,
  type SupportedLang,
} from '@/lib/i18n';
import { ToolRenderer } from '@/components/tools/tool-renderer';
import { ToolCard } from '@/components/tool-card';
import { TemplateThumbnail } from '@/components/studio/template-thumbnail';
import { AdBanner } from '@/components/ad-banner';
import { ToolHeadingText } from '@/components/localized-text';

export function buildToolPageMetadata(
  slug: string,
  lang: SupportedLang,
  isLocalizedRoute: boolean
): Metadata {
  const tool = getToolBySlug(slug);
  if (!tool) return {};

  const localized = buildToolLocalizedSeo(tool, lang);
  const ogLocale = LANGUAGE_MAP[lang].ogLocale;
  const canonicalPath = isLocalizedRoute ? `/${lang}/tools/${tool.slug}` : `/tools/${tool.slug}`;

  return {
    title: localized.title,
    description: localized.description,
    keywords: localized.keywords,
    alternates: buildLanguageAlternates(`/tools/${tool.slug}`, 'path', lang, isLocalizedRoute),
    openGraph: {
      title: `${localized.title} — ${SITE_NAME}`,
      description: localized.description,
      url: `${SITE_URL}${canonicalPath}`,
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

export function ToolPageView({
  slug,
  lang,
  isLocalizedRoute = false,
  initialTemplateId,
}: {
  slug: string;
  lang: SupportedLang;
  isLocalizedRoute?: boolean;
  initialTemplateId?: string;
}) {
  const tool = getToolBySlug(slug);
  if (!tool) notFound();

  const localizedSeo = buildToolLocalizedSeo(tool, lang);
  const pagePath = isLocalizedRoute ? `/${lang}/tools/${tool.slug}` : `/tools/${tool.slug}`;
  const pageUrl = `${SITE_URL}${pagePath}`;

  const relatedTools = tool.relatedToolSlugs
    .map((s) => getToolBySlug(s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const relatedTemplates = getTemplatesForTool(tool.slug).slice(0, 4);

  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: localizedSeo.name,
    url: pageUrl,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'All',
    inLanguage: isLocalizedRoute ? lang : [...SUPPORTED_LANGUAGES],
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
      {
        '@type': 'ListItem',
        position: 1,
        name: SITE_NAME,
        item: `${SITE_URL}${localizedPath('/', lang) === '/' ? '' : localizedPath('/', lang)}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: UI_COPY[lang].tool.allTools,
        item: `${SITE_URL}${localizedPath('/tools', lang)}`,
      },
      { '@type': 'ListItem', position: 3, name: localizedSeo.name, item: pageUrl },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang,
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
        <Link href={localizedPath('/', lang)} className="hover:text-indigo-600 dark:hover:text-indigo-400">
          {SITE_NAME}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <Link
          href={localizedPath('/tools', lang)}
          className="hover:text-indigo-600 dark:hover:text-indigo-400"
        >
          <ToolHeadingText kind="allTools" serverLang={lang} />
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="font-medium text-slate-900 dark:text-white">{localizedSeo.name}</span>
      </nav>

      {/* 1. Tool Name and H1 */}
      <header className="space-y-2">
        <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
          {localizedSeo.categoryLabel} · <ToolHeadingText kind="browserBased" serverLang={lang} />
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {localizedSeo.name}
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          {localizedSeo.shortDescription}
        </p>
      </header>

      {/* Top Ad Placement */}
      <AdBanner slot={`tool-top-${tool.slug}`} variant="top" />

      {/* 2. Functional Tool Interface */}
      <section aria-label={`${localizedSeo.name} Interactive Workspace`}>
        <ToolRenderer tool={tool} initialTemplateId={initialTemplateId} />
      </section>

      {/* Mid Ad Placement */}
      <AdBanner slot={`tool-mid-${tool.slug}`} variant="mid" />

      {/* Editorial & SEO Guidance Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 pt-2">
        <div className="space-y-10 lg:col-span-8">
          {/* 3. About This Tool */}
          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              <ToolHeadingText kind="about" toolName={localizedSeo.name} serverLang={lang} />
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
              <ToolHeadingText kind="howToUse" toolName={localizedSeo.name} serverLang={lang} />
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

          {/* In-Content Ad Placement */}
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

        {/* Sidebar */}
        <aside className="space-y-6 lg:col-span-4">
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

          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                <ToolHeadingText kind="relatedTemplates" serverLang={lang} />
              </h2>
              <Link
                href={localizedPath('/templates', lang)}
                className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
              >
                <ToolHeadingText kind="browseAll" serverLang={lang} />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {relatedTemplates.map((tpl) => (
                <Link
                  key={tpl.id}
                  href={`${localizedPath('/studio', lang)}?template=${tpl.id}`}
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
              <ToolCard key={rt.slug} tool={rt} serverLang={lang} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
