'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { ToolDefinition } from '@/data/tools';
import { ToolIcon } from '@/components/tool-icon';
import { useLanguage } from '@/components/language-provider';
import { localizedPath, UI_COPY, type SupportedLang } from '@/lib/i18n';
import { getLocalizedToolMeta } from '@/lib/tool-i18n';

export function ToolCard({
  tool,
  serverLang = 'en',
}: {
  tool: ToolDefinition;
  serverLang?: SupportedLang;
}) {
  const { lang, t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    Promise.resolve().then(() => setMounted(true));
  }, []);

  const activeLang = mounted ? lang : serverLang;
  const openLabel = mounted ? t.tool.openTool : UI_COPY[serverLang].tool.openTool;
  const meta = getLocalizedToolMeta(tool, activeLang);
  const href = localizedPath(`/tools/${tool.slug}`, activeLang);

  return (
    <Link
      href={href}
      className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-indigo-400 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-slate-800 dark:bg-[#131622] dark:hover:border-indigo-500"
    >
      <div className="flex items-start gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition-colors group-hover:bg-indigo-600 group-hover:text-white dark:bg-indigo-950/60 dark:text-indigo-400 dark:group-hover:bg-indigo-500 dark:group-hover:text-white">
          <ToolIcon name={tool.iconName} className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {meta.categoryLabel}
          </p>
          <h3 className="mt-1 font-display text-base font-semibold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
            {meta.name}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {meta.shortDescription}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-end border-t border-slate-100 pt-3 dark:border-slate-800/70">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
          {openLabel}
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
