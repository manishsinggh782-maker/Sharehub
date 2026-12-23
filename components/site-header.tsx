'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { ArrowRight, Check, ChevronDown, Globe, Menu, Moon, Sun, X } from 'lucide-react';
import { BrandLogo } from '@/components/brand-logo';
import { useTheme } from '@/components/theme-provider';
import { useLanguage } from '@/components/language-provider';
import {
  isSupportedLang,
  LANGUAGE_LIST,
  LANGUAGE_MAP,
  localizedPath,
  stripLangPrefix,
  type SupportedLang,
} from '@/lib/i18n';
import { cn } from '@/lib/utils';

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLangMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const navItems = [
    { label: t.nav.tools, href: '/tools' },
    { label: t.nav.studio, href: '/studio' },
    { label: t.nav.templates, href: '/templates' },
    { label: t.nav.festivals, href: '/festivals' },
    { label: 'CM Kamal 2026', href: '/cm-kamal-yojana-2026' },
    { label: t.nav.faq, href: '/faq' },
    { label: t.nav.about, href: '/about' },
  ];

  const basePathname = stripLangPrefix(pathname || '/');
  const localizedSections = new Set(['/', '/tools', '/studio', '/templates', '/festivals', '/faq']);
  const supportsLocalizedSubpath =
    localizedSections.has(basePathname) ||
    basePathname.startsWith('/tools/') ||
    basePathname.startsWith('/festivals/');

  const handleSelectLanguage = (next: SupportedLang) => {
    setLang(next);
    setLangMenuOpen(false);
    setMobileOpen(false);

    const params = new URLSearchParams(searchParams?.toString() ?? '');
    params.delete('lang');
    const qs = params.toString();

    if (supportsLocalizedSubpath) {
      const targetPath = localizedPath(basePathname, next);
      router.push(qs ? `${targetPath}?${qs}` : targetPath);
      return;
    }

    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const homeHref = localizedPath('/', lang);
  const currentMeta = LANGUAGE_MAP[lang];
  const isNavItemActive = (href: string) =>
    href === '/' ? basePathname === '/' : basePathname.startsWith(href);

  const navTarget = (href: string) =>
    href === '/about' || href === '/cm-kamal-yojana-2026' ? href : localizedPath(href, lang);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#0b0d14]/95">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 sm:gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <Link
          href={homeHref}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-md whitespace-nowrap shrink-0"
          aria-label="ShareTara Home"
        >
          <BrandLogo />
        </Link>

        {/* Zone 2: Single-line navigation links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-5">
          {navItems.map((item) => {
            const active = isNavItemActive(item.href);
            return (
              <Link
                key={item.href}
                href={navTarget(item.href)}
                className={cn(
                  'text-sm font-medium transition-colors whitespace-nowrap shrink-0 hover:text-indigo-600 dark:hover:text-indigo-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-sm py-1',
                  active
                    ? 'text-indigo-600 dark:text-indigo-400 underline underline-offset-8 decoration-2'
                    : 'text-slate-600 dark:text-slate-300'
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher + Theme Toggle + Primary Action */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* 6-Language Switcher Dropdown */}
          <div ref={langDropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setLangMenuOpen((prev) => !prev)}
              aria-haspopup="listbox"
              aria-expanded={langMenuOpen}
              aria-label={`${t.nav.language}: ${currentMeta.nativeName}`}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-[#131622] dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <Globe className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>{currentMeta.shortLabel}</span>
              <ChevronDown className={cn('h-3 w-3 transition-transform', langMenuOpen && 'rotate-180')} />
            </button>

            {langMenuOpen && (
              <div
                role="listbox"
                aria-label={t.nav.language}
                className="absolute right-0 mt-2 w-52 overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl dark:border-slate-800 dark:bg-[#131622]"
              >
                {LANGUAGE_LIST.map((item) => {
                  const selected = item.code === lang;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => handleSelectLanguage(item.code)}
                      className={cn(
                        'flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs transition-colors',
                        selected
                          ? 'bg-indigo-50 text-indigo-700 font-semibold dark:bg-indigo-950/60 dark:text-indigo-300'
                          : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/70'
                      )}
                    >
                      <span className="flex items-center gap-2">
                        <span className="font-mono text-[11px] font-bold text-indigo-600 dark:text-indigo-400">
                          {item.shortLabel}
                        </span>
                        <span>{item.nativeName}</span>
                      </span>
                      {selected && <Check className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-[#131622] dark:text-slate-200 dark:hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <Link
            href={localizedPath('/studio', lang)}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <span>{t.nav.openStudio}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-[#131622] dark:text-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden dark:border-slate-800 dark:bg-[#0b0d14]">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = isNavItemActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={navTarget(item.href)}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium transition-colors',
                    active
                      ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/60'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}

            {/* Quick Language Strip inside Mobile Menu */}
            <div className="mt-2 border-t border-slate-200 pt-3 dark:border-slate-800">
              <p className="px-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                {t.nav.language} ({LANGUAGE_LIST.length} International Languages)
              </p>
              <div className="mt-2 grid grid-cols-3 gap-1.5">
                {LANGUAGE_LIST.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => handleSelectLanguage(item.code)}
                    className={cn(
                      'flex items-center justify-center gap-1 rounded-lg border px-2 py-2 text-xs font-semibold transition-colors',
                      lang === item.code
                        ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                        : 'border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-[#131622] dark:text-slate-300'
                    )}
                  >
                    <span>{item.shortLabel}</span>
                    <span className="truncate font-normal opacity-80">{item.nativeName}</span>
                  </button>
                ))}
              </div>
            </div>

            <Link
              href={localizedPath('/studio', lang)}
              onClick={() => setMobileOpen(false)}
              className="mt-3 flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              <span>{t.nav.openCardStudio}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
