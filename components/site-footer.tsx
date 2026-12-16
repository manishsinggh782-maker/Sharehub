import React from 'react';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { BrandLogo } from '@/components/brand-logo';
import { INTERNATIONAL_COUNTRIES, LEGAL_LINKS, SITE_TAGLINE } from '@/lib/site-config';

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0b0d14]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <BrandLogo />
            </Link>
            <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
              {SITE_TAGLINE}
            </p>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              An international creative studio and browser-based utility suite built for everyday celebrations, design, and formatting across North America, Europe, and Oceania.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <ShieldCheck className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
              <span>100% browser-based processing · No file uploads</span>
            </div>
          </div>

          {/* Creative Studios */}
          <div>
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
              Creative Studios
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/studio" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Greeting Card Studio
                </Link>
              </li>
              <li>
                <Link href="/festivals" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  International Festival Studio
                </Link>
              </li>
              <li>
                <Link href="/templates" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  250+ Editable Templates
                </Link>
              </li>
              <li>
                <Link href="/tools/christmas-card-maker" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Christmas Card Maker
                </Link>
              </li>
              <li>
                <Link href="/tools/birthday-card-maker" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Birthday Card Maker
                </Link>
              </li>
              <li>
                <Link href="/tools/photo-collage-maker" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Photo Collage Maker
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Utilities */}
          <div>
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
              Popular Utilities
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/tools" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  All 45+ Tools
                </Link>
              </li>
              <li>
                <Link href="/tools/qr-code-generator" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  QR Code Generator
                </Link>
              </li>
              <li>
                <Link href="/tools/fancy-text-generator" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Fancy Text Generator
                </Link>
              </li>
              <li>
                <Link href="/tools/discord-timestamp-builder" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Discord Timestamp Builder
                </Link>
              </li>
              <li>
                <Link href="/tools/digital-coloring-book" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Digital Coloring Book
                </Link>
              </li>
              <li>
                <Link href="/tools/teacher-worksheet-studio" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Teacher Worksheet Studio
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Regions */}
          <div>
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
              Company & Legal
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              {LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-4 border-t border-slate-200/70 dark:border-slate-800/70">
              <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Supported Regions
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {INTERNATIONAL_COUNTRIES.map((c) => c.shortName).join(' · ')}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center dark:border-slate-800 dark:text-slate-400">
          <p>© {currentYear} ShareTara (sharetara.pdftara.com). All rights reserved.</p>
          <p>Create. Customize. Share. · Zero server uploads</p>
        </div>
      </div>
    </footer>
  );
}
