'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Check, Lock, ShieldCheck, SlidersHorizontal, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const GDPR_STORAGE_KEY = 'sharetara_gdpr_consent';

interface ConsentState {
  essential: true;
  advertising: boolean;
  savedAt: string;
}

export function GdprBadge() {
  const [open, setOpen] = useState(false);
  const [adsAllowed, setAdsAllowed] = useState(true);
  const [savedNotice, setSavedNotice] = useState(false);
  const [consentStatus, setConsentStatus] = useState<'default' | 'accepted' | 'minimal'>('default');

  useEffect(() => {
    try {
      const raw = localStorage.getItem(GDPR_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<ConsentState>;
        const allowAds = parsed.advertising !== false;
        Promise.resolve().then(() => {
          setAdsAllowed(allowAds);
          setConsentStatus(allowAds ? 'accepted' : 'minimal');
        });
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const saveConsent = (advertising: boolean) => {
    const next: ConsentState = {
      essential: true,
      advertising,
      savedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(GDPR_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage failures
    }
    setAdsAllowed(advertising);
    setConsentStatus(advertising ? 'accepted' : 'minimal');
    setSavedNotice(true);
    setTimeout(() => {
      setSavedNotice(false);
      setOpen(false);
    }, 900);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="GDPR Compliant — Manage privacy and cookie preferences"
        className="group inline-flex items-center gap-2.5 rounded-xl border border-blue-200/90 bg-gradient-to-r from-[#003399] to-[#1e3a8a] px-3 py-1.5 text-left text-white shadow-sm transition-all hover:from-[#002b80] hover:to-[#1d4ed8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-blue-700/60"
      >
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-amber-300/80 bg-[#002266] text-amber-300">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
        </span>
        <span className="flex flex-col leading-tight">
          <span className="flex items-center gap-1 text-[11px] font-bold tracking-wider text-white">
            <span>GDPR</span>
            <span className="rounded bg-amber-300/20 px-1 py-0.2 text-[9px] font-semibold text-amber-200">
              EU · UK
            </span>
          </span>
          <span className="text-[10px] text-blue-100/90 group-hover:text-white">
            {consentStatus === 'minimal' ? 'Essential Only' : 'Privacy & Consent'}
          </span>
        </span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gdpr-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-[#131622]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#003399] text-amber-300">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2
                    id="gdpr-modal-title"
                    className="font-display text-base font-bold text-slate-900 dark:text-white"
                  >
                    GDPR & Privacy Settings
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    ShareTara (www.sharetara.pdftara.com)
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close privacy settings"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              All greeting card editing, photos, and utility processing stay 100% inside your
              browser with zero server uploads. Choose how cookies are used for Google AdSense
              advertising across EU, EEA, UK, and international regions.
            </p>

            <div className="mt-4 space-y-2.5">
              <div className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-[#0b0d14]">
                <div className="flex items-start gap-2.5">
                  <Lock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <div>
                    <p className="text-xs font-semibold text-slate-900 dark:text-white">
                      Essential Local Storage
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Theme, language, saved drafts &amp; favorites. Always active.
                    </p>
                  </div>
                </div>
                <span className="shrink-0 rounded-md bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                  Required
                </span>
              </div>

              <label className="flex cursor-pointer items-start justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 transition-colors hover:border-indigo-300 dark:border-slate-800 dark:bg-[#0b0d14] dark:hover:border-indigo-700">
                <div className="flex items-start gap-2.5">
                  <SlidersHorizontal className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
                  <div>
                    <p className="text-xs font-semibold text-slate-900 dark:text-white">
                      Google AdSense Cookies
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Supports free access to all 50+ tools and Auto Ads.
                    </p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={adsAllowed}
                  onChange={(e) => setAdsAllowed(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                />
              </label>
            </div>

            {savedNotice && (
              <div className="mt-3 flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                <Check className="h-3.5 w-3.5" />
                <span>Preferences saved locally on this device.</span>
              </div>
            )}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400">
                <Link
                  href="/privacy-policy"
                  onClick={() => setOpen(false)}
                  className="hover:text-indigo-600 dark:hover:text-indigo-400 underline underline-offset-2"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/cookie-policy"
                  onClick={() => setOpen(false)}
                  className="hover:text-indigo-600 dark:hover:text-indigo-400 underline underline-offset-2"
                >
                  Cookie Policy
                </Link>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => saveConsent(false)}
                  className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Reject Ads
                </button>
                <button
                  type="button"
                  onClick={() => saveConsent(adsAllowed)}
                  className={cn(
                    'rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700'
                  )}
                >
                  Save Choices
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
