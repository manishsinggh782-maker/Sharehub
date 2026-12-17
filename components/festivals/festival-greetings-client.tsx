'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { CalendarClock, Check, Copy, Sparkles, Wand2 } from 'lucide-react';
import { localizedPath, type SupportedLang } from '@/lib/i18n';

export function FestivalGreetingsClient({
  wishes,
  wishesHeading,
  studioBaseTemplateId,
  lang,
  ctaLabel,
  holidayYearDates,
}: {
  wishes: string[];
  wishesHeading: string;
  studioBaseTemplateId: string;
  lang: SupportedLang;
  ctaLabel: string;
  holidayYearDates: { month: number; day: number; year: number };
}) {
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [daysLeft, setDaysLeft] = useState<number | null>(null);

  useEffect(() => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const target = new Date(holidayYearDates.year, holidayYearDates.month, holidayYearDates.day);
    if (target.getTime() < today.getTime()) {
      target.setFullYear(holidayYearDates.year + 1);
    }
    const diff = Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    Promise.resolve().then(() => setDaysLeft(diff));
  }, [holidayYearDates.day, holidayYearDates.month, holidayYearDates.year]);

  const copyWish = async (idx: number, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIdx(idx);
      setTimeout(() => {
        setCopiedIdx((prev) => (prev === idx ? null : prev));
      }, 2200);
    } catch {
      // Ignore if clipboard access is blocked
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
          <span>{wishesHeading}</span>
        </h2>
        {daysLeft !== null && (
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-50 px-3 py-1 font-mono text-xs font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 tabular-nums">
            <CalendarClock className="h-3.5 w-3.5" />
            {daysLeft === 0 ? 'Today!' : `${daysLeft} days until celebration`}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {wishes.map((wish, idx) => {
          const studioHref = `${localizedPath('/studio', lang)}?template=${studioBaseTemplateId}&greeting=${encodeURIComponent(
            wish
          )}`;
          const isCopied = copiedIdx === idx;
          return (
            <div
              key={idx}
              className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#131622]"
            >
              <p className="text-sm italic leading-relaxed text-slate-700 dark:text-slate-200">
                “{wish}”
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => copyWish(idx, wish)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:text-slate-200"
                >
                  {isCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Wish</span>
                    </>
                  )}
                </button>
                <Link
                  href={studioHref}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
                >
                  <Wand2 className="h-3.5 w-3.5" />
                  <span>{ctaLabel}</span>
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
