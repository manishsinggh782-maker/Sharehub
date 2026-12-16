'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Search, ArrowRight } from 'lucide-react';
import { FAQ_ITEMS, type FaqCategory } from '@/data/faqs';
import { cn } from '@/lib/utils';

const CATEGORIES: ('All' | FaqCategory)[] = [
  'All',
  'Card Studio & Exports',
  'International Holidays',
  'Tools & Editing',
  'Privacy & AdSense Policy',
];

export function FaqClient() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | FaqCategory>('All');
  const [openKey, setOpenKey] = useState<string>(FAQ_ITEMS[0]?.question ?? '');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const catOk = category === 'All' || item.category === category;
      const qOk =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [query, category]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions (e.g. GIF, 2027, AdSense, privacy, Canada)..."
            aria-label="Search frequently asked questions"
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 dark:border-slate-800 dark:bg-[#131622] dark:text-white"
          />
        </div>
        <span className="text-xs font-mono text-slate-500 tabular-nums">
          {filtered.length} of {FAQ_ITEMS.length} answers
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={cn(
              'rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors',
              category === cat
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:border-indigo-400 dark:border-slate-800 dark:bg-[#131622] dark:text-slate-300'
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-[#131622]">
        {filtered.map((item) => {
          const isOpen = openKey === item.question;
          return (
            <div key={item.question}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenKey(isOpen ? '' : item.question)}
                className="flex w-full items-start justify-between gap-4 px-6 py-4 text-left"
              >
                <div className="space-y-1">
                  <p className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
                    {item.category}
                  </p>
                  <h2 className="font-display text-sm font-semibold text-slate-900 sm:text-base dark:text-white">
                    {item.question}
                  </h2>
                </div>
                <ChevronDown
                  className={cn(
                    'mt-1 h-4 w-4 shrink-0 text-slate-500 transition-transform duration-150',
                    isOpen && 'rotate-180'
                  )}
                />
              </button>
              {isOpen && (
                <div className="px-6 pb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
        {filtered.length === 0 && (
          <p className="p-8 text-center text-sm text-slate-500">
            No questions matched &ldquo;{query}&rdquo;. Try another keyword or browse all categories.
          </p>
        )}
      </div>

      <section className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-6 sm:p-8 dark:border-indigo-900/60 dark:bg-indigo-950/20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Need direct assistance or policy documentation?
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Review our Privacy Policy, Cookie Policy, Terms, or contact support@pdftara.com anytime.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/privacy-policy"
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:border-indigo-400 dark:border-slate-700 dark:bg-[#131622] dark:text-white"
            >
              Privacy Policy
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
            >
              Contact Support <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
