import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BadgeIndianRupee,
  Building2,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  Landmark,
} from 'lucide-react';

const GUIDE_HREF = '/cm-kamal-yojana-2026';
const OFFICIAL_PORTAL = 'https://cmkamal.up.gov.in/';

export function CmKamalFeaturedCard({
  variant = 'full',
}: {
  variant?: 'full' | 'compact';
}) {
  if (variant === 'compact') {
    return (
      <div className="rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50/70 via-white to-amber-50/40 p-5 shadow-sm dark:border-indigo-900/60 dark:from-[#13162a] dark:via-[#111420] dark:to-[#171422]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
              <Landmark className="h-4 w-4" />
              <span>UP Government Scheme Guide &amp; Eligibility Tool</span>
            </div>
            <h2 className="font-display text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
              CM Kamal Yojana 2026 — Official Portal Link &amp; Apply Guide
            </h2>
            <p className="max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Mukhyamantri Karmasheel Atmanirbhar Mahila Labh Yojana (UP): Rs. 20,000 direct grant in 2 installments, Rs. 5–10 lakh collateral-free business loan support, 6-step eligibility checker, required documents checklist, and direct redirect to{' '}
              <span className="font-semibold text-slate-900 dark:text-white">cmkamal.up.gov.in</span>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              href={GUIDE_HREF}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
            >
              <span>Open Guide &amp; Checker</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={OFFICIAL_PORTAL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 transition-colors hover:border-indigo-400 hover:text-indigo-700 dark:border-slate-700 dark:bg-[#131622] dark:text-slate-100"
            >
              <span>Official Website</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section
      aria-labelledby="cm-kamal-home-heading"
      className="rounded-3xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50/75 via-white to-amber-50/40 p-6 shadow-sm sm:p-8 dark:border-indigo-900/60 dark:from-[#121629] dark:via-[#111420] dark:to-[#181523]"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-3 lg:max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
            <Landmark className="h-4 w-4" />
            <span>Featured Government Scheme Resource · Uttar Pradesh 2026</span>
          </div>
          <h2
            id="cm-kamal-home-heading"
            className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
          >
            CM Kamal Yojana 2026: Official Website, Benefits &amp; Online Apply Guide
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            Everything you need to know about the{' '}
            <strong className="text-slate-900 dark:text-white">
              Mukhyamantri Karmasheel Atmanirbhar Mahila Labh Yojana (CM Kamal Yojana)
            </strong>
            : verify your eligibility in seconds, review required Aadhaar/Voter ID/Bank documents, read the 6-step apply process, and jump directly to the official UP portal{' '}
            <strong className="text-slate-900 dark:text-white">cmkamal.up.gov.in</strong>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0 lg:pt-2">
          <Link
            href={GUIDE_HREF}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
          >
            <span>Open Full Guide</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={OFFICIAL_PORTAL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-indigo-400 hover:text-indigo-700 dark:border-slate-700 dark:bg-[#131622] dark:text-slate-100"
          >
            <span>cmkamal.up.gov.in</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200/90 bg-white/90 p-4 dark:border-slate-800 dark:bg-[#111420]/90">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            <BadgeIndianRupee className="h-4 w-4" />
            <span>Direct Government Grant</span>
          </div>
          <p className="mt-1.5 font-display text-lg font-bold text-slate-900 dark:text-white">
            Rs. 20,000 Total
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            Two equal DBT installments of Rs. 10,000 each after approval and training/loan milestones.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/90 bg-white/90 p-4 dark:border-slate-800 dark:bg-[#111420]/90">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-700 dark:text-amber-400">
            <Building2 className="h-4 w-4" />
            <span>Business Credit Facility</span>
          </div>
          <p className="mt-1.5 font-display text-lg font-bold text-slate-900 dark:text-white">
            Rs. 5 – 10 Lakh Loan
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            Access collateral-free, interest-subsidized bank loans plus free micro-enterprise training.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/90 bg-white/90 p-4 dark:border-slate-800 dark:bg-[#111420]/90">
          <div className="flex items-center gap-2 text-xs font-semibold text-indigo-700 dark:text-indigo-400">
            <CheckCircle2 className="h-4 w-4" />
            <span>Eligibility Criteria</span>
          </div>
          <p className="mt-1.5 font-display text-lg font-bold text-slate-900 dark:text-white">
            UP Women (18–60 yrs)
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            Permanent UP residents listed in UP voter roll; excludes regular salaried govt employees.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/90 bg-white/90 p-4 dark:border-slate-800 dark:bg-[#111420]/90">
          <div className="flex items-center gap-2 text-xs font-semibold text-sky-700 dark:text-sky-400">
            <FileCheck2 className="h-4 w-4" />
            <span>Interactive Tools</span>
          </div>
          <p className="mt-1.5 font-display text-lg font-bold text-slate-900 dark:text-white">
            Checker &amp; Documents
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            Test eligibility, tick off Aadhaar, EPIC Voter ID, Family ID &amp; Bank Passbook before applying.
          </p>
        </div>
      </div>
    </section>
  );
}
