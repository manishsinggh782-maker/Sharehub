import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Calendar, ChevronRight, Globe2, Info, Sparkles, Wand2 } from 'lucide-react';
import { getHolidayById, INTERNATIONAL_HOLIDAYS } from '@/data/holidays';
import { getTemplatesForTool } from '@/data/templates';
import { getToolBySlug } from '@/data/tools';
import {
  buildLanguageAlternates,
  LANGUAGE_MAP,
  localizedPath,
  SUPPORTED_LANGUAGES,
  type SupportedLang,
} from '@/lib/i18n';
import { getFestivalLocalizedSeo } from '@/lib/festival-seo';
import { SITE_NAME, SITE_URL } from '@/lib/site-config';
import { AdBanner } from '@/components/ad-banner';
import { TemplateThumbnail } from '@/components/studio/template-thumbnail';
import { FestivalGreetingsClient } from '@/components/festivals/festival-greetings-client';

export function buildFestivalMetadata(
  slug: string,
  lang: SupportedLang,
  isLocalizedRoute: boolean
): Metadata {
  const holiday = getHolidayById(slug);
  if (!holiday) return {};

  const seo = getFestivalLocalizedSeo(holiday, lang);
  const path = `/festivals/${holiday.id}`;
  const canonicalUrl = isLocalizedRoute ? `${SITE_URL}/${lang}${path}` : `${SITE_URL}${path}`;

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: buildLanguageAlternates(path, 'path', lang, isLocalizedRoute),
    openGraph: {
      title: `${seo.title} | ${SITE_NAME}`,
      description: seo.description,
      url: canonicalUrl,
      locale: LANGUAGE_MAP[lang].ogLocale,
      alternateLocale: SUPPORTED_LANGUAGES.filter((l) => l !== lang).map(
        (l) => LANGUAGE_MAP[l].ogLocale
      ),
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${seo.title} | ${SITE_NAME}`,
      description: seo.description,
    },
  };
}

export function FestivalDetailView({
  slug,
  lang,
  isLocalizedRoute,
}: {
  slug: string;
  lang: SupportedLang;
  isLocalizedRoute: boolean;
}) {
  const holiday = getHolidayById(slug);
  if (!holiday) notFound();

  const seo = getFestivalLocalizedSeo(holiday, lang);
  const tool = getToolBySlug(holiday.toolSlug);
  const templates = getTemplatesForTool(holiday.toolSlug).slice(0, 6);
  const defaultTemplateId = templates[0]?.id ?? 'new-year-card-maker-01';
  const siblingHolidays = INTERNATIONAL_HOLIDAYS.filter(
    (h) => h.country === holiday.country && h.id !== holiday.id
  ).slice(0, 6);

  const baselineYear = 2027;
  const computed = holiday.computeDate(baselineYear);
  const canonicalUrl = isLocalizedRoute
    ? `${SITE_URL}/${lang}/festivals/${holiday.id}`
    : `${SITE_URL}/festivals/${holiday.id}`;

  const eventSchema = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: holiday.name,
    description: seo.description,
    startDate: computed.toISOString().split('T')[0],
    eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
    location: {
      '@type': 'Country',
      name: holiday.countryName,
    },
    organizer: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    url: canonicalUrl,
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: SITE_NAME,
        item: isLocalizedRoute ? `${SITE_URL}/${lang}` : SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Festival Studio',
        item: isLocalizedRoute ? `${SITE_URL}/${lang}/festivals` : `${SITE_URL}/festivals`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: holiday.name,
        item: canonicalUrl,
      },
    ],
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([eventSchema, breadcrumbSchema]) }}
      />

      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400"
      >
        <Link href={localizedPath('/', lang)} className="hover:text-indigo-600 dark:hover:text-indigo-400">
          {SITE_NAME}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <Link href={localizedPath('/festivals', lang)} className="hover:text-indigo-600 dark:hover:text-indigo-400">
          Festival Studio
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="font-medium text-slate-900 dark:text-white">{holiday.name}</span>
      </nav>

      {/* Hero Header */}
      <section className="rounded-3xl border border-indigo-200/80 bg-gradient-to-br from-[#0f1021] via-[#1c1a40] to-[#2f1160] p-6 text-white shadow-sm sm:p-10 dark:border-indigo-900/60">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="space-y-4 lg:max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-amber-300">
              <span className="inline-flex items-center gap-1.5">
                <Globe2 className="h-3.5 w-3.5" />
                <span>{holiday.countryName}</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 text-indigo-100">
                <Calendar className="h-3.5 w-3.5 text-amber-300" />
                <span>{holiday.dateLabel}</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-indigo-200">{holiday.category}</span>
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {seo.heading}
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-indigo-100/90">
              {seo.subheading}
            </p>
            <p className="inline-flex items-start gap-2 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs text-indigo-100">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
              <span>{holiday.regionalNote}</span>
            </p>
          </div>

          <div className="flex shrink-0 flex-col gap-3">
            <Link
              href={`${localizedPath('/studio', lang)}?template=${defaultTemplateId}&greeting=${encodeURIComponent(
                seo.customWishes[0] ?? ''
              )}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-md transition-colors hover:bg-amber-300 whitespace-nowrap"
            >
              <Wand2 className="h-4 w-4" />
              <span>{seo.ctaLabel}</span>
            </Link>
            {tool && (
              <Link
                href={localizedPath(`/tools/${tool.slug}`, lang)}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/20 whitespace-nowrap"
              >
                <span>Open {tool.name}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </div>
      </section>

      <AdBanner slot="festival-detail-top" variant="top" />

      {/* Copyable Greetings & Countdown */}
      <FestivalGreetingsClient
        wishes={seo.customWishes}
        wishesHeading={seo.greetingsHeading}
        studioBaseTemplateId={defaultTemplateId}
        lang={lang}
        ctaLabel={seo.ctaLabel}
        holidayYearDates={{
          year: computed.getFullYear(),
          month: computed.getMonth(),
          day: computed.getDate(),
        }}
      />

      {/* Editable Templates for this Festival */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              <span>Editable Templates for {holiday.name}</span>
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Click any card template below to customize fonts, upload your own photos, and export watermark-free PNG, PDF, or animated GIF locally.
            </p>
          </div>
          <Link
            href={localizedPath('/templates', lang)}
            className="text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400 whitespace-nowrap"
          >
            All Templates →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {templates.map((tpl) => (
            <Link
              key={tpl.id}
              href={`${localizedPath('/studio', lang)}?template=${tpl.id}&greeting=${encodeURIComponent(
                seo.customWishes[0] ?? ''
              )}`}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:-translate-y-0.5 hover:border-indigo-400 hover:shadow-md dark:border-slate-800 dark:bg-[#131622]"
            >
              <TemplateThumbnail template={tpl} />
              <div className="p-2.5">
                <p className="truncate text-xs font-semibold text-slate-900 dark:text-white">
                  {tpl.title}
                </p>
                <p className="mt-0.5 truncate text-[11px] text-slate-500 dark:text-slate-400">
                  {tpl.styleTag}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <AdBanner slot="festival-detail-mid" variant="mid" />

      {/* More Festivals in this Country */}
      {siblingHolidays.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              More {holiday.countryName} Celebrations &amp; Card Makers
            </h2>
            <Link
              href={`${localizedPath('/festivals', lang)}?country=${holiday.country}`}
              className="text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400 whitespace-nowrap"
            >
              View All {holiday.countryName} →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {siblingHolidays.map((sib) => (
              <Link
                key={sib.id}
                href={localizedPath(`/festivals/${sib.id}`, lang)}
                className="rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-indigo-400 dark:border-slate-800 dark:bg-[#131622]"
              >
                <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  {sib.dateLabel} · {sib.category}
                </p>
                <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                  {sib.name}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">
                  {sib.description}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
