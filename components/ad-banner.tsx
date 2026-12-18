'use client';

import React, { useEffect, useRef } from 'react';
import { useLanguage } from '@/components/language-provider';
import { ADSENSE_CLIENT, ADSENSE_SLOT } from '@/lib/site-config';
import { cn } from '@/lib/utils';

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

interface AdBannerProps {
  /** Logical placement identifier (e.g. "tool-top-christmas-card-maker") */
  slot: string;
  /** Numeric Google AdSense data-ad-slot override (defaults to ADSENSE_SLOT) */
  adSlot?: string;
  variant?: 'top' | 'mid' | 'in-content' | 'sidebar';
  className?: string;
}

export function AdBanner({
  slot,
  adSlot = ADSENSE_SLOT,
  variant = 'in-content',
  className,
}: AdBannerProps) {
  const { t } = useLanguage();
  const insRef = useRef<HTMLModElement>(null);
  const pushedRef = useRef(false);

  useEffect(() => {
    const el = insRef.current;
    if (!el || pushedRef.current) return;

    // Avoid duplicate pushes under React Strict Mode or client re-renders
    if (el.getAttribute('data-adsbygoogle-status') || el.getAttribute('data-ad-pushed') === 'true') {
      pushedRef.current = true;
      return;
    }

    pushedRef.current = true;
    el.setAttribute('data-ad-pushed', 'true');

    const pushAd = () => {
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch {
        // Ignore transient AdSense push errors before script readiness or ad blockers
      }
    };

    const rafId = window.requestAnimationFrame(pushAd);
    return () => window.cancelAnimationFrame(rafId);
  }, [slot, adSlot]);

  const minHeightClass =
    variant === 'top'
      ? 'min-h-[96px] sm:min-h-[112px]'
      : variant === 'sidebar'
        ? 'min-h-[250px]'
        : 'min-h-[90px] sm:min-h-[104px]';

  return (
    <aside
      aria-label={t.ad.label}
      data-ad-placement={slot}
      className={cn(
        'w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-50/80 px-2.5 pt-2 pb-2.5 dark:border-slate-800/80 dark:bg-[#0d101b]',
        className
      )}
    >
      <p className="mb-1.5 text-center text-[10px] font-semibold tracking-[0.18em] text-slate-400 dark:text-slate-500">
        {t.ad.label}
      </p>

      <div className={cn('relative flex w-full items-center justify-center overflow-hidden', minHeightClass)}>
        <ins
          ref={insRef}
          className="adsbygoogle"
          style={{ display: 'block', width: '100%' }}
          data-ad-client={ADSENSE_CLIENT}
          data-ad-slot={adSlot}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    </aside>
  );
}
