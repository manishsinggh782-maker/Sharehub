'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CalendarClock, Globe2, Info } from 'lucide-react';
import { getUpcomingHolidays, type CountryCode } from '@/data/holidays';
import { INTERNATIONAL_COUNTRIES } from '@/lib/site-config';
import { cn } from '@/lib/utils';

export function FestivalStudioClient({ initialCountry = 'ALL' }: { initialCountry?: CountryCode | 'ALL' }) {
  const [country, setCountry] = useState<CountryCode | 'ALL'>(initialCountry);
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  const holidays = useMemo(() => {
    const list = getUpcomingHolidays(country);
    if (categoryFilter === 'All') return list;
    return list.filter((h) => h.category === categoryFilter);
  }, [country, categoryFilter]);

  const activeCountryInfo = INTERNATIONAL_COUNTRIES.find((c) => c.code === country);

  return (
    <div className="space-y-8">
      {/* Country Selector */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-[#131622]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
            <Globe2 className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
            <span>Filter by Country / Region</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setCountry('ALL')}
              className={cn(
                'rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors',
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
                  'rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors',
                  country === c.code
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-[#0b0d14] dark:text-slate-300'
                )}
              >
                {c.shortName}
              </button>
            ))}
          </div>
        </div>

        {activeCountryInfo && (
          <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 text-xs leading-relaxed text-slate-700 dark:border-indigo-900/60 dark:bg-indigo-950/20 dark:text-slate-300">
            <p className="font-semibold text-slate-900 dark:text-white">
              {activeCountryInfo.name} · {activeCountryInfo.regionLabel}
            </p>
            <p className="mt-1">{activeCountryInfo.description}</p>
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-1.5">
          {['All', 'National', 'Seasonal', 'Family', 'Cultural', 'Shopping'].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={cn(
                'rounded-lg px-2.5 py-1 text-xs font-medium',
                categoryFilter === cat
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                  : 'border border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-400'
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Holiday Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {holidays.map((h) => (
          <div
            key={h.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#131622]"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span>
                  {h.countryName} · {h.category} · {h.formattedDate}
                </span>
                <span className="inline-flex items-center gap-1 font-mono font-semibold text-indigo-600 tabular-nums dark:text-indigo-400">
                  <CalendarClock className="h-3.5 w-3.5" />
                  {h.daysUntil === 0 ? 'Today' : `${h.daysUntil} days left`}
                </span>
              </div>

              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {h.name}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {h.description}
              </p>
              <p className="flex items-start gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-500" />
                <span>{h.regionalNote}</span>
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
              <span className="text-xs text-slate-500">Rule: {h.dateLabel}</span>
              <Link
                href={`/tools/${h.toolSlug}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
              >
                Open Card Maker <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
