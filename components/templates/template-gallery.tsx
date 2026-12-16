'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Heart, Search } from 'lucide-react';
import { ALL_TEMPLATES, TEMPLATE_CATEGORIES } from '@/data/templates';
import { getFavoriteTemplateIds, toggleFavoriteTemplateId } from '@/lib/studio-storage';
import { TemplateThumbnail } from '@/components/studio/template-thumbnail';
import { useLanguage } from '@/components/language-provider';
import { localizedPath } from '@/lib/i18n';
import { cn } from '@/lib/utils';

export function TemplateGallery() {
  const { lang } = useLanguage();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [visibleCount, setVisibleCount] = useState(32);

  useEffect(() => {
    Promise.resolve().then(() => setFavoriteIds(getFavoriteTemplateIds()));
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ALL_TEMPLATES.filter((t) => {
      const catOk =
        category === 'All'
          ? true
          : category === 'Favorites'
          ? favoriteIds.includes(t.id)
          : t.category === category;
      const qOk =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.styleTag.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [search, category, favoriteIds]);

  const displayed = filtered.slice(0, visibleCount);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setVisibleCount(32);
            }}
            placeholder={`Search ${ALL_TEMPLATES.length}+ templates by occasion, palette, or font...`}
            aria-label="Search templates"
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 dark:border-slate-800 dark:bg-[#131622] dark:text-white"
          />
        </div>
        <p className="text-xs font-mono text-slate-500 tabular-nums">
          Showing {displayed.length} of {filtered.length} editable templates
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {['All', 'Favorites', ...TEMPLATE_CATEGORIES].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => {
              setCategory(cat);
              setVisibleCount(32);
            }}
            className={cn(
              'rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors',
              category === cat
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:border-indigo-400 dark:border-slate-800 dark:bg-[#131622] dark:text-slate-300'
            )}
          >
            {cat === 'Favorites' ? `Favorites (${favoriteIds.length})` : cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {displayed.map((tpl) => {
          const isFav = favoriteIds.includes(tpl.id);
          return (
            <div
              key={tpl.id}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-150 hover:-translate-y-0.5 hover:border-indigo-400 hover:shadow-md dark:border-slate-800 dark:bg-[#131622]"
            >
              <Link href={`${localizedPath('/studio', lang)}?template=${tpl.id}`} className="flex-1">
                <TemplateThumbnail template={tpl} />
                <div className="p-3.5">
                  <p className="truncate text-sm font-semibold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                    {tpl.title}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                    {tpl.category} · {tpl.styleTag}
                  </p>
                </div>
              </Link>
              <button
                type="button"
                aria-label={isFav ? 'Remove from favorites' : 'Save template to favorites'}
                onClick={() => setFavoriteIds(toggleFavoriteTemplateId(tpl.id))}
                className="absolute right-2 top-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-sm hover:text-rose-600 dark:bg-slate-900/90 dark:text-slate-200"
              >
                <Heart className={cn('h-4 w-4', isFav && 'fill-rose-500 text-rose-500')} />
              </button>
            </div>
          );
        })}
      </div>

      {displayed.length < filtered.length && (
        <div className="flex justify-center pt-4">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + 32)}
            className="rounded-xl border border-slate-200 bg-white px-6 py-2.5 text-sm font-semibold text-slate-800 hover:border-indigo-400 dark:border-slate-800 dark:bg-[#131622] dark:text-white"
          >
            Load More Templates ({filtered.length - displayed.length} remaining)
          </button>
        </div>
      )}
    </div>
  );
}
