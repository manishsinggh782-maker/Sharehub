'use client';

import React, { useEffect, useRef } from 'react';
import { useLanguage } from '@/components/language-provider';
import { cn } from '@/lib/utils';

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

interface AdBannerProps {
  slot: string;
  variant?: 'top' | 'mid' | 'in-content' | 'sidebar';
  className?: string;
}

const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim() || '';

export function AdBanner({ slot, variant = 'in-content', className }: AdBannerProps) {
  const { t } = useLanguage();
  const pushedRef = useRef(false);

  useEffect(() => {
    if (!ADSENSE_CLIENT || pushedRef.current) return;
    pushedRef.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ignore AdSense push errors before script readiness
    }
  }, [slot]);

  const minHeightClass =
    variant === 'top'
      ? 'min-h-[104px] sm:min-h-[120px]'
      : variant === 'sidebar'
        ? 'min-h-[250px]'
        : 'min-h-[90px] sm:min-h-[104px]';

  return (
    <aside
      aria-label={t.ad.label}
      data-ad-slot={slot}
      className={cn(
        'w-full overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-50/90 px-3 pt-2 pb-3 dark:border-slate-800/90 dark:bg-[#0d101b]',
        className
      )}
    >
      <p className="mb-1.5 text-center text-[10px] font-semibold tracking-[0.18em] text-slate-400 dark:text-slate-500">
        {t.ad.label}
      </p>

      {ADSENSE_CLIENT ? (
        <div className={cn('flex w-full items-center justify-center', minHeightClass)}>
          <ins
            className="adsbygoogle block w-full"
            style={{ display: 'block' }}
            data-ad-client={ADSENSE_CLIENT}
            data-ad-slot={slot}
            data-ad-format="auto"
            data-full-width-responsive="true"
          />
        </div>
      ) : (
        <div
          className={cn(
            'flex w-full flex-col items-center justify-center rounded-xl border border-dashed border-slate-300/80 bg-white/80 px-4 py-3 text-center dark:border-slate-700/70 dark:bg-[#131724]/90',
            minHeightClass
          )}
        >
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Google AdSense Responsive Ad Unit
          </span>
          <span className="mt-1 text-[11px] text-slate-400 dark:text-slate-500">
            {t.ad.notice}
          </span>
        </div>
      )}
    </aside>
  );
}
