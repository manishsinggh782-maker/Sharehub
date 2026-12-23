'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { ALL_TOOLS, TOOL_CATEGORIES, type ToolCategoryId } from '@/data/tools';
import { ToolCard } from '@/components/tool-card';
import { CmKamalFeaturedCard } from '@/components/cm-kamal-featured-card';
import { useLanguage } from '@/components/language-provider';
import { getLocalizedToolMeta } from '@/lib/tool-i18n';
import { CATEGORY_LABELS_BY_LANG } from '@/lib/tool-i18n-europe';
import { UI_COPY, type SupportedLang } from '@/lib/i18n';
import { cn } from '@/lib/utils';

const CM_KAMAL_SEARCH_TOKENS = [
  'cm kamal',
  'kamal',
  'yojana',
  'yojna',
  'mahila',
  'atmanirbhar',
  'up scheme',
  '20000',
  'official website',
  'eligibility',
];

export function ToolsDirectory({
  initialQuery = '',
  serverLang = 'en',
}: {
  initialQuery?: string;
  serverLang?: SupportedLang;
}) {
  const { lang, t: contextT } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    Promise.resolve().then(() => setMounted(true));
  }, []);

  const activeLang = mounted ? lang : serverLang;
  const t = mounted ? contextT : UI_COPY[serverLang];
  const [query, setQuery] = useState(initialQuery);
  const [cat, setCat] = useState<ToolCategoryId | 'all'>('all');

  const getCategoryLabel = (catId: ToolCategoryId, fallback: string) =>
    activeLang === 'en' ? fallback : CATEGORY_LABELS_BY_LANG[activeLang]?.[catId] ?? fallback;

  const matchesCmKamal = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return false;
    return CM_KAMAL_SEARCH_TOKENS.some((tok) => tok.includes(q) || q.includes(tok));
  }, [query]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_TOOLS.filter((tool) => {
      const catOk = cat === 'all' || tool.category === cat;
      if (!q) return catOk;
      const meta = getLocalizedToolMeta(tool, activeLang);
      const qOk =
        tool.name.toLowerCase().includes(q) ||
        tool.shortDescription.toLowerCase().includes(q) ||
        tool.categoryLabel.toLowerCase().includes(q) ||
        meta.name.toLowerCase().includes(q) ||
        meta.shortDescription.toLowerCase().includes(q) ||
        meta.categoryLabel.toLowerCase().includes(q) ||
        meta.keywords.some((kw) => kw.toLowerCase().includes(q));
      return catOk && qOk;
    });
  }, [query, cat, activeLang]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.home.searchPlaceholder}
            aria-label={t.home.searchTitle}
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 dark:border-slate-800 dark:bg-[#131622] dark:text-white"
          />
        </div>
        <span className="text-xs font-mono text-slate-500 tabular-nums">
          {filtered.length} / {ALL_TOOLS.length}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setCat('all')}
          className={cn(
            'rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors',
            cat === 'all'
              ? 'bg-indigo-600 text-white'
              : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-[#131622] dark:text-slate-300'
          )}
        >
          {t.home.allLabel} ({ALL_TOOLS.length})
        </button>
        {TOOL_CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCat(c.id)}
            className={cn(
              'rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors',
              cat === c.id
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-[#131622] dark:text-slate-300'
            )}
          >
            {getCategoryLabel(c.id, c.label)}
          </button>
        ))}
      </div>

      {cat === 'all' && query.trim() === '' ? (
        <div className="space-y-12">
          <CmKamalFeaturedCard variant="compact" />
          {TOOL_CATEGORIES.map((category) => {
            const list = ALL_TOOLS.filter((tItem) => tItem.category === category.id);
            return (
              <section key={category.id} className="space-y-4">
                <div>
                  <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    {getCategoryLabel(category.id, category.label)}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    {category.description}
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {list.map((tool) => (
                    <ToolCard key={tool.slug} tool={tool} serverLang={serverLang} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <div className="space-y-4">
          {matchesCmKamal && <CmKamalFeaturedCard variant="compact" />}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {filtered.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} serverLang={serverLang} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
