'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { BrandLogo } from '@/components/brand-logo';
import { GdprBadge } from '@/components/gdpr-badge';
import { useLanguage } from '@/components/language-provider';
import { LANGUAGE_LIST, localizedPath } from '@/lib/i18n';
import { INTERNATIONAL_COUNTRIES, LEGAL_LINKS, SITE_TAGLINE } from '@/lib/site-config';

export function SiteFooter() {
  const { lang, setLang, t } = useLanguage();
  const currentYear = 2026;

  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0b0d14]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href={localizedPath('/', lang)} className="inline-block">
              <BrandLogo />
            </Link>
            <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
              {SITE_TAGLINE}
            </p>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {t.footer.description}
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <ShieldCheck className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
              <span>{t.footer.privacyBadge}</span>
            </div>
          </div>

          {/* Creative Studios */}
          <div>
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
              {t.footer.creativeStudios}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link href={localizedPath('/studio', lang)} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Greeting Card Studio
                </Link>
              </li>
              <li>
                <Link href={localizedPath('/festivals', lang)} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  International Festival Studio
                </Link>
              </li>
              <li>
                <Link href={localizedPath('/templates', lang)} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  290+ Editable Templates
                </Link>
              </li>
              <li>
                <Link href={localizedPath('/tools/new-year-card-maker', lang)} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  New Year 2027 Card Maker
                </Link>
              </li>
              <li>
                <Link href={localizedPath('/tools/international-festival-card-maker', lang)} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  International Festival Card Maker
                </Link>
              </li>
              <li>
                <Link href={localizedPath('/tools/christmas-card-maker', lang)} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Christmas Card Maker
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Utilities */}
          <div>
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
              {t.footer.popularUtilities}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link href={localizedPath('/tools', lang)} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  All 50+ Tools
                </Link>
              </li>
              <li>
                <Link href={localizedPath('/tools/qr-code-generator', lang)} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  QR Code Generator
                </Link>
              </li>
              <li>
                <Link href={localizedPath('/tools/bold-text-generator', lang)} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Bold Text Generator
                </Link>
              </li>
              <li>
                <Link href={localizedPath('/tools/fancy-text-generator', lang)} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Fancy Text Generator
                </Link>
              </li>
              <li>
                <Link href={localizedPath('/tools/discord-timestamp-builder', lang)} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Discord Timestamp Builder
                </Link>
              </li>
              <li>
                <Link href={localizedPath('/tools/digital-coloring-book', lang)} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Digital Coloring Book
                </Link>
              </li>
              <li>
                <Link href={localizedPath('/tools/teacher-worksheet-studio', lang)} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Teacher Worksheet Studio
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal, Languages & Regions */}
          <div>
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
              {t.footer.companyLegal}
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              {LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href === '/faq' ? localizedPath('/faq', lang) : link.href}
                    className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/cm-kamal-yojana-2026"
                  className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                >
                  CM Kamal Yojana 2026
                </Link>
              </li>
            </ul>
            <div className="mt-6 pt-4 border-t border-slate-200/70 dark:border-slate-800/70 space-y-3">
              <div>
                <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  {t.footer.supportedRegions}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {INTERNATIONAL_COUNTRIES.map((c) => c.shortName).join(' · ')}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  {t.nav.language}
                </p>
                <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-xs">
                  {LANGUAGE_LIST.map((item) => (
                    <Link
                      key={item.code}
                      href={localizedPath('/', item.code)}
                      onClick={() => setLang(item.code)}
                      className={
                        lang === item.code
                          ? 'font-semibold text-indigo-600 dark:text-indigo-400 underline underline-offset-4'
                          : 'text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400'
                      }
                    >
                      {item.nativeName}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center dark:border-slate-800 dark:text-slate-400">
          <div className="space-y-1">
            <p>© {currentYear} ShareTara (www.sharetara.pdftara.com). {t.footer.rightsReserved}</p>
            <p>{t.footer.zeroUploads}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <GdprBadge />
          </div>
        </div>
      </div>
    </footer>
  );
}
