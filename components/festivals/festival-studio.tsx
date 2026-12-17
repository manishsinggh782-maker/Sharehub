'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CalendarClock,
  Check,
  Copy,
  Globe2,
  Info,
  Search,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { getUpcomingHolidays, type CountryCode } from '@/data/holidays';
import { ALL_TEMPLATES } from '@/data/templates';
import { useLanguage } from '@/components/language-provider';
import { localizedPath } from '@/lib/i18n';
import { INTERNATIONAL_COUNTRIES } from '@/lib/site-config';
import { cn } from '@/lib/utils';

const SSR_SAFE_BASELINE_DATE = new Date(2026, 11, 16);

function findBestTemplateId(toolSlug: string, templateCategory: string): string {
  const byTool = ALL_TEMPLATES.find((t) => t.toolSlug === toolSlug);
  if (byTool) return byTool.id;
  const byCategory = ALL_TEMPLATES.find((t) => t.category === templateCategory);
  if (byCategory) return byCategory.id;
  return ALL_TEMPLATES[0]?.id ?? 'new-year-card-maker-01';
}

export function FestivalStudioClient({
  initialCountry = 'ALL',
  serverLang = 'en',
}: {
  initialCountry?: CountryCode | 'ALL';
  serverLang?: import('@/lib/i18n').SupportedLang;
}) {
  const { lang: contextLang } = useLanguage();
  const [country, setCountry] = useState<CountryCode | 'ALL'>(initialCountry);
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [liveToday, setLiveToday] = useState<Date | null>(null);

  useEffect(() => {
    Promise.resolve().then(() => setLiveToday(new Date()));
  }, []);

  const lang = liveToday === null ? serverLang : contextLang;

  const allUpcomingForCountry = useMemo(
    () => getUpcomingHolidays(country, liveToday ?? SSR_SAFE_BASELINE_DATE),
    [country, liveToday]
  );

  const holidays = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allUpcomingForCountry.filter((h) => {
      const catOk = categoryFilter === 'All' || h.category === categoryFilter;
      if (!catOk) return false;
      if (!q) return true;
      return (
        h.name.toLowerCase().includes(q) ||
        h.countryName.toLowerCase().includes(q) ||
        h.description.toLowerCase().includes(q) ||
        h.regionalNote.toLowerCase().includes(q) ||
        h.greetingText.toLowerCase().includes(q) ||
        h.category.toLowerCase().includes(q)
      );
    });
  }, [allUpcomingForCountry, categoryFilter, searchQuery]);

  const spotlightHoliday = holidays[0] ?? allUpcomingForCountry[0];
  const activeCountryInfo = INTERNATIONAL_COUNTRIES.find((c) => c.code === country);

  const handleCopyGreeting = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2200);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
  };

  return (
    <div className="space-y-8">
      {/* Spotlight Upcoming Festival Banner */}
      {spotlightHoliday && (
        <section className="rounded-2xl border border-indigo-200/80 bg-gradient-to-br from-[#12142b] via-[#1c1a40] to-[#311467] p-6 text-white shadow-sm sm:p-7 dark:border-indigo-900/60">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="space-y-3 lg:max-w-3xl">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-amber-300">
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Next Upcoming Festival Spotlight</span>
                </span>
                <span className="text-indigo-200/60" aria-hidden="true">·</span>
                <span className="font-mono text-indigo-100 tabular-nums">
                  {spotlightHoliday.countryName} · {spotlightHoliday.formattedDate} ·{' '}
                  {spotlightHoliday.daysUntil === 0
                    ? 'Today'
                    : `${spotlightHoliday.daysUntil} days left`}
                </span>
              </div>

              <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {spotlightHoliday.name}
              </h2>
              <p className="text-sm leading-relaxed text-indigo-100/90">
                {spotlightHoliday.description}
              </p>

              <div className="rounded-xl border border-white/15 bg-white/10 p-3.5 text-sm italic text-indigo-50">
                “{spotlightHoliday.greetingText}”
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap gap-2.5 lg:flex-col">
              <Link
                href={`${localizedPath('/studio', lang)}?template=${findBestTemplateId(
                  spotlightHoliday.toolSlug,
                  spotlightHoliday.templateCategory
                )}&greeting=${encodeURIComponent(spotlightHoliday.greetingText)}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-xs sm:text-sm font-bold text-slate-950 shadow-sm transition-colors hover:bg-amber-300 whitespace-nowrap"
              >
                <Wand2 className="h-4 w-4" />
                <span>Customize Card + Greeting</span>
              </Link>
              <Link
                href={localizedPath(`/tools/${spotlightHoliday.toolSlug}`, lang)}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-white/20 whitespace-nowrap"
              >
                <span>Open {spotlightHoliday.countryName === 'Indonesia' ? 'Card Maker' : 'Festival Maker'}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Search & Country Selector */}
      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-[#131622]">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
            <Globe2 className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
            <span>Filter by Country / Region ({INTERNATIONAL_COUNTRIES.length} Regions)</span>
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search festival, greeting, or country…"
              aria-label="Search international festivals and greetings"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3.5 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-[#0b0d14] dark:text-white"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setCountry('ALL')}
            className={cn(
              'rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap',
              country === 'ALL'
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-[#0b0d14] dark:text-slate-300'
            )}
          >
            All Regions
          </button>
          {INTERNATIONAL_COUNTRIES.map((c) => (
            <button
              key={c.code}
              type="button"
              onClick={() => setCountry(c.code)}
              className={cn(
                'rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap',
                country === c.code
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-[#0b0d14] dark:text-slate-300'
              )}
            >
              {c.shortName}
            </button>
          ))}
        </div>

        {activeCountryInfo && (
          <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 text-xs leading-relaxed text-slate-700 dark:border-indigo-900/60 dark:bg-indigo-950/20 dark:text-slate-300">
            <p className="font-semibold text-slate-900 dark:text-white">
              {activeCountryInfo.name} · {activeCountryInfo.regionLabel}
            </p>
            <p className="mt-1">{activeCountryInfo.description}</p>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {['All', 'National', 'Seasonal', 'Family', 'Cultural', 'Shopping'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={cn(
                  'rounded-lg px-2.5 py-1 text-xs font-medium whitespace-nowrap',
                  categoryFilter === cat
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                    : 'border border-slate-200 text-slate-600 hover:border-indigo-400 dark:border-slate-700 dark:text-slate-400'
                )}
              >
                {cat}
              </button>
            ))}
          </div>
          <span className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
            Showing {holidays.length} festival{holidays.length === 1 ? '' : 's'}
          </span>
        </div>
      </div>

      {/* Holiday Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {holidays.map((h) => {
          const tplId = findBestTemplateId(h.toolSlug, h.templateCategory);
          const studioHref = `${localizedPath('/studio', lang)}?template=${tplId}&greeting=${encodeURIComponent(
            h.greetingText
          )}`;
          const isCopied = copiedId === h.id;

          return (
            <div
              key={h.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-indigo-300 dark:border-slate-800 dark:bg-[#131622] dark:hover:border-indigo-700"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>
                    {h.countryName} · {h.category} · {h.formattedDate}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono font-semibold text-indigo-600 tabular-nums dark:text-indigo-400 whitespace-nowrap">
                    <CalendarClock className="h-3.5 w-3.5" />
                    {h.daysUntil === 0 ? 'Today' : `${h.daysUntil} days left`}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  <Link
                    href={localizedPath(`/festivals/${h.id}`, lang)}
                    className="hover:text-indigo-600 dark:hover:text-indigo-400"
                  >
                    {h.name}
                  </Link>
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {h.description}
                </p>

                {/* Ready Greeting Card Box */}
                <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3 dark:border-slate-800 dark:bg-[#0b0d14]">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                      Ready Greeting Wish
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyGreeting(h.id, h.greetingText)}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-700 transition-colors hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-[#131622] dark:text-slate-200 whitespace-nowrap"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-500" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy Greeting</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs italic leading-relaxed text-slate-700 dark:text-slate-300">
                    “{h.greetingText}”
                  </p>
                </div>

                <p className="flex items-start gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-500" />
                  <span>{h.regionalNote}</span>
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3.5 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <Link
                    href={localizedPath(`/festivals/${h.id}`, lang)}
                    className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400 whitespace-nowrap"
                  >
                    Wishes &amp; Guide
                  </Link>
                  <Link
                    href={localizedPath(`/tools/${h.toolSlug}`, lang)}
                    className="text-xs font-medium text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 whitespace-nowrap"
                  >
                    Maker Tool
                  </Link>
                </div>
                <Link
                  href={studioHref}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-700 whitespace-nowrap"
                >
                  <span>Customize Card + Greeting</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          );
        })}

        {holidays.length === 0 && (
          <div className="col-span-full rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-[#131622] dark:text-slate-400">
            No international festivals match your current filter. Try clearing the search box or choosing All Regions.
          </div>
        )}
      </div>
    </div>
  );
}
