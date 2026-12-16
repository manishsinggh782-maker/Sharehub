'use client';

import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { ALL_TOOLS, TOOL_CATEGORIES, type ToolCategoryId } from '@/data/tools';
import { ToolCard } from '@/components/tool-card';
import { cn } from '@/lib/utils';

export function ToolsDirectory({ initialQuery = '' }: { initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [cat, setCat] = useState<ToolCategoryId | 'all'>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_TOOLS.filter((t) => {
      const catOk = cat === 'all' || t.category === cat;
      const qOk =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.shortDescription.toLowerCase().includes(q) ||
        t.categoryLabel.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [query, cat]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter tools by name or use case..."
            aria-label="Filter all ShareTara tools"
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 dark:border-slate-800 dark:bg-[#131622] dark:text-white"
          />
        </div>
        <span className="text-xs font-mono text-slate-500 tabular-nums">
          {filtered.length} of {ALL_TOOLS.length} tools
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
          All Categories ({ALL_TOOLS.length})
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
            {c.label}
          </button>
        ))}
      </div>

      {cat === 'all' && query.trim() === '' ? (
        <div className="space-y-12">
          {TOOL_CATEGORIES.map((category) => {
            const list = ALL_TOOLS.filter((t) => t.category === category.id);
            return (
              <section key={category.id} className="space-y-4">
                <div>
                  <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    {category.label}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    {category.description}
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {list.map((tool) => (
                    <ToolCard key={tool.slug} tool={tool} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {filtered.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      )}
    </div>
  );
}
