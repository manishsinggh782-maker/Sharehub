'use client';

import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  ExternalLink,
  RotateCcw,
  ShieldAlert,
  XCircle,
} from 'lucide-react';

const OFFICIAL_URL = 'https://cmkamal.up.gov.in/';

interface EligibilityQuestion {
  id: string;
  label: string;
  detail: string;
  requiredValue: boolean;
}

const QUESTIONS: EligibilityQuestion[] = [
  {
    id: 'gender',
    label: 'Applicant is a woman',
    detail: 'The scheme is dedicated exclusively to women entrepreneurs in Uttar Pradesh.',
    requiredValue: true,
  },
  {
    id: 'age',
    label: 'Age is between 18 and 60 years',
    detail: 'Applicants must fall within the eligible adult age group of 18 to 60 years.',
    requiredValue: true,
  },
  {
    id: 'resident',
    label: 'Permanent resident of Uttar Pradesh',
    detail: 'You must reside permanently in Uttar Pradesh (urban or rural).',
    requiredValue: true,
  },
  {
    id: 'voter',
    label: 'Name in UP Voter List (or Form-6 applied)',
    detail: 'Valid Voter ID (EPIC) number or Form-6 reference receipt is needed during registration.',
    requiredValue: true,
  },
  {
    id: 'govtJob',
    label: 'Not a regular government employee',
    detail: 'Regular salaried government employees are excluded from applying.',
    requiredValue: true,
  },
  {
    id: 'bank',
    label: 'Active Aadhaar-linked bank account',
    detail: 'Required for Direct Benefit Transfer (DBT) of the Rs. 20,000 grant installments.',
    requiredValue: true,
  },
];

const DOC_CHECKLIST = [
  { id: 'aadhaar', title: 'Aadhaar Card', note: 'Linked with an active mobile number for OTP e-KYC.' },
  { id: 'voter-id', title: 'UP Voter ID (EPIC) or Form-6 Receipt', note: 'Confirms voter list inclusion in Uttar Pradesh.' },
  { id: 'bank-passbook', title: 'Bank Passbook / Account Details', note: 'Active savings account seeded with Aadhaar for DBT.' },
  { id: 'family-id', title: 'UP Family ID Details', note: 'Ensure family records match portal verification fields.' },
  { id: 'photo', title: 'Passport-Size Photograph', note: 'Recent clear color photograph for profile or CSC form.' },
  { id: 'mobile', title: 'Registered Mobile Number', note: 'Active SIM for OTP verification and SMS status updates.' },
];

export function OfficialLinkCopyButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(OFFICIAL_URL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored in restricted clipboard contexts
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-[#131622] dark:text-slate-100 dark:hover:bg-[#1a1f30]"
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          <span>Link Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4 text-slate-500 dark:text-slate-400" />
          <span>Copy Official URL</span>
        </>
      )}
    </button>
  );
}

export function EligibilityChecker() {
  const [answers, setAnswers] = useState<Record<string, boolean>>({});

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === QUESTIONS.length;
  const passedAll = allAnswered && QUESTIONS.every((q) => answers[q.id] === q.requiredValue);
  const failedItems = QUESTIONS.filter((q) => answers[q.id] === false);

  const handleAnswer = (id: string, value: boolean) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  };

  const reset = () => setAnswers({});

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#111420]">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Quick Eligibility Checker
          </h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Answer 6 quick questions to see if you meet the general eligibility criteria. Runs privately in your browser.
          </p>
        </div>
        {answeredCount > 0 && (
          <button
            type="button"
            onClick={reset}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        )}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
        {QUESTIONS.map((q) => {
          const val = answers[q.id];
          return (
            <div
              key={q.id}
              className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-[#0d101b]"
            >
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{q.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {q.detail}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleAnswer(q.id, true)}
                  className={
                    val === true
                      ? 'flex-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white'
                      : 'flex-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-emerald-400 hover:text-emerald-700 dark:border-slate-700 dark:bg-[#131622] dark:text-slate-200'
                  }
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => handleAnswer(q.id, false)}
                  className={
                    val === false
                      ? 'flex-1 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white'
                      : 'flex-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-rose-400 hover:text-rose-700 dark:border-slate-700 dark:bg-[#131622] dark:text-slate-200'
                  }
                >
                  No
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {answeredCount > 0 && (
        <div
          className={
            passedAll
              ? 'mt-5 flex flex-col gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-emerald-900/60 dark:bg-emerald-950/30'
              : failedItems.length > 0
                ? 'mt-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-900/60 dark:bg-amber-950/30'
                : 'mt-5 flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#0d101b]'
          }
        >
          {passedAll ? (
            <>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <div>
                  <p className="text-sm font-bold text-emerald-900 dark:text-emerald-200">
                    You appear to meet the general eligibility requirements
                  </p>
                  <p className="mt-0.5 text-xs text-emerald-800 dark:text-emerald-300/90">
                    Keep your Aadhaar, Voter ID, and bank passbook ready, then verify final eligibility on the official portal.
                  </p>
                </div>
              </div>
              <a
                href={OFFICIAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-800"
              >
                <span>Open cmkamal.up.gov.in</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </>
          ) : failedItems.length > 0 ? (
            <>
              <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
              <div>
                <p className="text-sm font-bold text-amber-900 dark:text-amber-200">
                  One or more criteria may need attention
                </p>
                <p className="mt-0.5 text-xs text-amber-800 dark:text-amber-300/90">
                  Please check: {failedItems.map((item) => item.label).join(', ')}. Final rules and exceptions are confirmed on the official UP portal.
                </p>
              </div>
            </>
          ) : (
            <>
              <ShieldAlert className="h-5 w-5 shrink-0 text-indigo-600 dark:text-indigo-400" />
              <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
                {answeredCount} of {QUESTIONS.length} questions answered. Finish the remaining items to view your quick check result.
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export function DocumentChecklist() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const completed = DOC_CHECKLIST.filter((d) => checked[d.id]).length;

  const toggle = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#111420]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ClipboardCheck className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Interactive Document Checklist
          </h3>
        </div>
        <span className="text-xs font-semibold text-indigo-700 dark:text-indigo-300">
          {completed}/{DOC_CHECKLIST.length} ready
        </span>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {DOC_CHECKLIST.map((doc) => {
          const isChecked = Boolean(checked[doc.id]);
          return (
            <button
              key={doc.id}
              type="button"
              onClick={() => toggle(doc.id)}
              className={
                isChecked
                  ? 'flex items-start gap-3 rounded-xl border border-emerald-300 bg-emerald-50/70 p-3.5 text-left transition-colors dark:border-emerald-800/70 dark:bg-emerald-950/25'
                  : 'flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 text-left transition-colors hover:border-indigo-300 dark:border-slate-800 dark:bg-[#0d101b] dark:hover:border-indigo-700'
              }
            >
              <span
                className={
                  isChecked
                    ? 'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-emerald-600 text-white'
                    : 'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-slate-300 bg-white dark:border-slate-600 dark:bg-[#131622]'
                }
              >
                {isChecked && <Check className="h-3.5 w-3.5" />}
              </span>
              <span>
                <span
                  className={
                    isChecked
                      ? 'block text-sm font-semibold text-emerald-950 line-through dark:text-emerald-200'
                      : 'block text-sm font-semibold text-slate-900 dark:text-white'
                  }
                >
                  {doc.title}
                </span>
                <span className="mt-0.5 block text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {doc.note}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
