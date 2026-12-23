'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  Clock,
  Globe2,
  Layers,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  ALL_TOOLS,
  getPopularTools,
  getRecentlyAddedTools,
  TOOL_CATEGORIES,
  type ToolCategoryId,
} from '@/data/tools';
import { ALL_TEMPLATES } from '@/data/templates';
import { getUpcomingHolidays, type CountryCode } from '@/data/holidays';
import { INTERNATIONAL_COUNTRIES } from '@/lib/site-config';
import { localizedPath, UI_COPY, type SupportedLang } from '@/lib/i18n';
import { getLocalizedToolMeta } from '@/lib/tool-i18n';
import { CATEGORY_LABELS_BY_LANG } from '@/lib/tool-i18n-europe';
import { useLanguage } from '@/components/language-provider';
import { ToolCard } from '@/components/tool-card';
import { TemplateThumbnail } from '@/components/studio/template-thumbnail';
import { AdBanner } from '@/components/ad-banner';
import { CmKamalFeaturedCard } from '@/components/cm-kamal-featured-card';
import { cn } from '@/lib/utils';

const SSR_SAFE_BASELINE_DATE = new Date(2026, 11, 17);

const HOME_FAQS = [
  {
    q: 'Does ShareTara upload my photos or designs to a server?',
    a: 'No. Every card editor, photo collage, image resizer, and text utility runs locally inside your web browser. Your personal photos, WiFi QR codes, and drafts stay strictly on your own device.',
  },
  {
    q: 'Are all 290+ templates genuinely editable?',
    a: 'Yes. Every template is built from layered text blocks, shapes, backgrounds, borders, stickers, and photo slots. You can move layers, swap fonts, upload personal photos, and change any color.',
  },
  {
    q: 'Which international holidays and countries does ShareTara cover?',
    a: 'ShareTara is built for international users across the United States, Canada, United Kingdom, Switzerland, Netherlands, Sweden, Australia, New Zealand, Ireland, Germany, France, and Indonesia—including Swiss National Day & Basler Fasnacht, Dutch Koningsdag & Sinterklaas, Swedish Midsommar & Saint Lucia, UK Mothering Sunday, Canadian vs. US Thanksgiving, ANZAC Day, Bastille Day, Indonesian Idul Fitri, Lunar New Year, and St. Patrick’s Day.',
  },
  {
    q: 'Which file formats can I download from the Card Studio?',
    a: 'You can export lossless PNG, compressed JPG, print-ready PDF, animated celebration GIFs, and browser-recorded animated video clips where supported—with zero watermarks.',
  },
  {
    q: 'Can I use ShareTara on my iPhone, iPad, or Android device?',
    a: 'Yes. Every tool, puzzle, and canvas studio adapts cleanly to mobile touchscreens, tablets, laptops, and wide desktop monitors.',
  },
];

const CM_KAMAL_SEARCH_TOKENS = [
  'cm kamal',
  'kamal',
  'yojana',
  'yojna',
  'mahila',
  'atmanirbhar',
  'up scheme',
  '20000',
  'official website',
  'eligibility',
];

export function HomeClient({ initialLang }: { initialLang?: SupportedLang }) {
  const { lang, setLang, t: contextCopy } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ToolCategoryId | 'all'>('all');
  const [selectedCountry, setSelectedCountry] = useState<CountryCode | 'ALL'>('ALL');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [nowMs, setNowMs] = useState<number | null>(null);

  useEffect(() => {
    if (initialLang && initialLang !== lang) {
      Promise.resolve().then(() => setLang(initialLang));
    }
  }, [initialLang, lang, setLang]);

  useEffect(() => {
    Promise.resolve().then(() => setNowMs(Date.now()));
    const timer = setInterval(() => setNowMs(Date.now()), 60000);
    return () => clearInterval(timer);
  }, []);

  const activeLang = initialLang && nowMs === null ? initialLang : lang;
  const t = initialLang && nowMs === null ? UI_COPY[initialLang] : contextCopy;

  const popularTools = useMemo(() => getPopularTools(), []);
  const recentTools = useMemo(() => getRecentlyAddedTools(), []);

  const matchesCmKamalSearch = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return false;
    return CM_KAMAL_SEARCH_TOKENS.some((tok) => tok.includes(q) || q.includes(tok));
  }, [searchQuery]);

  const filteredTools = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_TOOLS.filter((tool) => {
      const catOk = selectedCategory === 'all' || tool.category === selectedCategory;
      if (!q) return catOk;
      const meta = getLocalizedToolMeta(tool, activeLang);
      const qOk =
        tool.name.toLowerCase().includes(q) ||
        tool.shortDescription.toLowerCase().includes(q) ||
        tool.categoryLabel.toLowerCase().includes(q) ||
        meta.name.toLowerCase().includes(q) ||
        meta.shortDescription.toLowerCase().includes(q) ||
        meta.categoryLabel.toLowerCase().includes(q) ||
        meta.keywords.some((kw) => kw.toLowerCase().includes(q));
      return catOk && qOk;
    });
  }, [searchQuery, selectedCategory, activeLang]);

  const upcomingHolidays = useMemo(
    () =>
      getUpcomingHolidays(
        selectedCountry,
        nowMs === null ? SSR_SAFE_BASELINE_DATE : new Date(nowMs)
      ).slice(0, 8),
    [selectedCountry, nowMs]
  );

  const festivalCardTools = useMemo(
    () => ALL_TOOLS.filter((tool) => tool.category === 'festival-cards').slice(0, 8),
    []
  );
  const imageTools = useMemo(
    () => ALL_TOOLS.filter((tool) => tool.category === 'image-tools'),
    []
  );
  const socialTools = useMemo(
    () => ALL_TOOLS.filter((tool) => tool.category === 'social-design'),
    []
  );
  const textTools = useMemo(
    () => ALL_TOOLS.filter((tool) => tool.category === 'text-formatting'),
    []
  );
  const generatorTools = useMemo(
    () => ALL_TOOLS.filter((tool) => tool.category === 'generators-fun'),
    []
  );

  const trendingTemplates = useMemo(() => {
    const picks = [0, 41, 66, 96, 116, 131, 151, 206];
    return picks.map((i) => ALL_TEMPLATES[i]).filter(Boolean);
  }, []);

  const newYearSpotlight = useMemo(
    () => ALL_TEMPLATES.find((tpl) => tpl.category === 'New Year') ?? ALL_TEMPLATES[0],
    []
  );

  const newYearCountdown = useMemo(() => {
    if (nowMs === null) return { days: 15, hours: 6, mins: 0 };
    const target = new Date('2027-01-01T00:00:00').getTime();
    const diff = Math.max(0, target - nowMs);
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    return { days, hours, mins };
  }, [nowMs]);

  const withLang = (path: string) => {
    const [base, query] = path.split('?');
    const prefixed = localizedPath(base, activeLang);
    return query ? `${prefixed}?${query}` : prefixed;
  };

  return (
    <main className="pb-20">
      {/* 1B. SEASONAL HOME BANNER — NEW YEAR 2027 & HOLIDAY STUDIO */}
      <section className="border-b border-indigo-200/60 bg-gradient-to-r from-[#0f1021] via-[#1c1a3e] to-[#2e1065] text-white dark:border-slate-800">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-7 sm:px-6 lg:grid-cols-12 lg:py-9 lg:px-8">
          <div className="space-y-4 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-amber-300">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{t.banner.spotlight}</span>
              </span>
              <span className="text-indigo-200/70" aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 font-mono text-indigo-100 tabular-nums">
                <Clock className="h-3.5 w-3.5 text-amber-300" />
                {nowMs === null
                  ? t.banner.countdownFallback
                  : `${newYearCountdown.days}d ${newYearCountdown.hours}h ${newYearCountdown.mins}m ${t.banner.countdownUntil}`}
              </span>
            </div>

            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {t.banner.title}
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-indigo-100/90">
              {t.banner.desc}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={withLang('/tools/new-year-card-maker')}
                className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-2.5 text-xs sm:text-sm font-bold text-slate-950 shadow-sm transition-colors hover:bg-amber-300"
              >
                <span>{t.banner.ctaNewYear}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={withLang('/tools/international-festival-card-maker')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                International Festivals
              </Link>
              <Link
                href={withLang('/tools/christmas-card-maker')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                {t.banner.ctaChristmas}
              </Link>
              <Link
                href={withLang('/festivals')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 px-4 py-2.5 text-xs sm:text-sm font-medium text-indigo-100 transition-colors hover:border-white/40 hover:text-white"
              >
                {t.banner.ctaCalendar}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4">
            {newYearSpotlight && (
              <Link
                href={withLang(`/studio?template=${newYearSpotlight.id}`)}
                className="group flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm transition-colors hover:border-amber-300/60 hover:bg-white/15"
              >
                <div className="w-24 shrink-0 overflow-hidden rounded-xl border border-white/20 shadow-md">
                  <TemplateThumbnail template={newYearSpotlight} />
                </div>
                <div className="min-w-0 space-y-1">
                  <p className="text-[11px] font-semibold text-amber-300">
                    {t.banner.featured}
                  </p>
                  <p className="truncate font-display text-sm font-bold text-white">
                    {newYearSpotlight.title}
                  </p>
                  <p className="text-xs text-indigo-100/80 line-clamp-2">
                    {t.banner.tapToOpen}
                  </p>
                  <span className="inline-flex items-center gap-1 pt-1 text-xs font-semibold text-amber-300 group-hover:underline">
                    {t.banner.customizeCard} <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* 2. HERO SECTION */}
      <section className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0b0d14]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-16 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="space-y-6 lg:col-span-7"
          >
            <p className="text-xs font-semibold tracking-wider text-indigo-600 dark:text-indigo-400">
              {t.hero.tagline}
            </p>
            <h1 className="font-display text-4xl font-bold tracking-tight text-slate-900 text-balance sm:text-5xl dark:text-white">
              {t.hero.title}
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {t.hero.desc}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href={withLang('/studio')}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={withLang('/tools')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-indigo-400 dark:border-slate-700 dark:bg-[#131622] dark:text-slate-100"
              >
                <span>
                  {t.hero.secondaryCta} ({ALL_TOOLS.length})
                </span>
              </Link>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-slate-500 dark:text-slate-400">
              <span>
                {ALL_TOOLS.length} {t.hero.workingTools}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {ALL_TEMPLATES.length}+ {t.hero.editableTemplates}
              </span>
              <span aria-hidden="true">·</span>
              <span>{t.hero.exports}</span>
              <span aria-hidden="true">·</span>
              <span>{t.hero.localPrivacy}</span>
            </div>
          </motion.div>

          {/* Hero Visual Studio Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm dark:border-slate-800 dark:bg-[#131622]">
              <div className="grid grid-cols-2 gap-3">
                {trendingTemplates.slice(0, 4).map((tpl) => (
                  <Link
                    key={tpl.id}
                    href={withLang(`/studio?template=${tpl.id}`)}
                    className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition-transform duration-150 hover:-translate-y-0.5 dark:border-slate-800 dark:bg-[#0b0d14]"
                  >
                    <TemplateThumbnail template={tpl} />
                    <div className="p-2">
                      <p className="truncate text-xs font-semibold text-slate-900 dark:text-white">
                        {tpl.title}
                      </p>
                      <p className="truncate text-[11px] text-slate-500">{tpl.category}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-16 px-4 pt-10 sm:px-6 lg:px-8">
        <AdBanner slot="home-top" variant="top" />

        {/* 2B. FEATURED GOVERNMENT SCHEME PORTAL GUIDE — CM KAMAL YOJANA 2026 */}
        <CmKamalFeaturedCard variant="full" />

        {/* 3. SEARCH ALL TOOLS */}
        <section id="search-tools" className="space-y-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                {t.home.searchTitle}
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {t.home.searchDesc}
              </p>
            </div>
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.home.searchPlaceholder}
                aria-label={t.home.searchTitle}
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 shadow-xs focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-[#131622] dark:text-white"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={cn(
                'rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors',
                selectedCategory === 'all'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:border-indigo-400 dark:border-slate-800 dark:bg-[#131622] dark:text-slate-300'
              )}
            >
              {t.home.allLabel} ({ALL_TOOLS.length})
            </button>
            {TOOL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={cn(
                  'rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors',
                  selectedCategory === cat.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:border-indigo-400 dark:border-slate-800 dark:bg-[#131622] dark:text-slate-300'
                )}
              >
                {activeLang === 'en'
                  ? cat.label
                  : CATEGORY_LABELS_BY_LANG[activeLang]?.[cat.id] ?? cat.label}
              </button>
            ))}
          </div>

          {(searchQuery.trim() !== '' || selectedCategory !== 'all') && (
            <div className="space-y-4">
              {matchesCmKamalSearch && <CmKamalFeaturedCard variant="compact" />}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {filteredTools.map((tool) => (
                  <ToolCard key={tool.slug} tool={tool} serverLang={activeLang} />
                ))}
                {filteredTools.length === 0 && !matchesCmKamalSearch && (
                  <p className="col-span-full rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-[#131622]">
                    {t.home.noMatch}
                  </p>
                )}
              </div>
            </div>
          )}
        </section>

        {/* 4. POPULAR TOOLS */}
        <section className="space-y-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                {t.home.popularTitle}
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {t.home.popularDesc}
              </p>
            </div>
            <Link
              href={withLang('/tools')}
              className="text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400 whitespace-nowrap"
            >
              {t.home.viewAllTools}
            </Link>
          </div>
          <CmKamalFeaturedCard variant="compact" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {popularTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} serverLang={activeLang} />
            ))}
          </div>
        </section>

        {/* 5. FESTIVAL CARD STUDIO */}
        <section className="space-y-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                {t.home.festivalTitle}
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {t.home.festivalDesc}
              </p>
            </div>
            <Link
              href={withLang('/festivals')}
              className="text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400 whitespace-nowrap"
            >
              {t.home.openFestivalStudio}
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {festivalCardTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} serverLang={activeLang} />
            ))}
          </div>
        </section>

        {/* 6. UPCOMING INTERNATIONAL FESTIVALS */}
        <section className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#131622]">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                <CalendarClock className="h-4 w-4" />
                <span>{t.home.liveCalendar}</span>
              </div>
              <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                {t.home.upcomingTitle}
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {t.home.upcomingDesc}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(['ALL', 'US', 'CA', 'GB', 'CH', 'NL', 'SE', 'AU', 'NZ', 'IE', 'DE', 'FR', 'ID'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setSelectedCountry(code)}
                  className={cn(
                    'rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors',
                    selectedCountry === code
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-[#0b0d14] dark:text-slate-300'
                  )}
                >
                  {code === 'ALL' ? t.home.allRegions : code}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {upcomingHolidays.map((h) => (
              <div
                key={h.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 p-4 dark:border-slate-800"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>
                      {h.countryName} · {h.formattedDate}
                    </span>
                    <span className="font-mono font-semibold text-indigo-600 tabular-nums dark:text-indigo-400">
                      {h.daysUntil === 0 ? t.home.today : `${t.home.inDays} ${h.daysUntil}d`}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-base font-semibold text-slate-900 dark:text-white">
                    <Link
                      href={withLang(`/festivals/${h.id}`)}
                      className="hover:text-indigo-600 dark:hover:text-indigo-400"
                    >
                      {h.name}
                    </Link>
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {h.regionalNote}
                  </p>
                  <p className="mt-2 rounded-lg bg-slate-50 px-2.5 py-1.5 text-[11px] italic text-slate-600 line-clamp-2 dark:bg-[#0b0d14] dark:text-slate-300">
                    “{h.greetingText}”
                  </p>
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-2">
                  <Link
                    href={withLang(`/festivals/${h.id}`)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                  >
                    {t.home.createCard}: {h.name} <ArrowRight className="h-3 w-3" />
                  </Link>
                  <Link
                    href={withLang(`/studio?category=${encodeURIComponent(h.templateCategory)}&greeting=${encodeURIComponent(h.greetingText)}`)}
                    className="text-xs font-medium text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
                  >
                    Prefill Greeting →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 7. GREETING CARD MAKER SPOTLIGHT */}
        <section className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-indigo-200 bg-indigo-50/50 p-6 sm:p-10 lg:grid-cols-12 dark:border-indigo-900/60 dark:bg-indigo-950/20">
          <div className="space-y-4 lg:col-span-7">
            <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              {t.home.spotlightTag}
            </p>
            <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              {t.home.spotlightTitle}
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {t.home.spotlightDesc}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href={withLang('/studio')}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                {t.home.launchStudio} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={withLang('/templates')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:border-indigo-400 dark:border-slate-700 dark:bg-[#131622] dark:text-white"
              >
                {t.home.browseTemplates} ({ALL_TEMPLATES.length}+)
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 lg:col-span-5 text-xs">
            {[
              '7-Tab Studio Workflow',
              'Local Photo Upload & Crop',
              'Layers, Lock & Snap Guides',
              'Undo / Redo & JSON Save',
              'PNG, JPG, PDF & GIF Export',
              'QR Code RSVP Insertion',
            ].map((feat) => (
              <div
                key={feat}
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-3 font-medium text-slate-800 dark:border-slate-800 dark:bg-[#131622] dark:text-slate-200"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 8. IMAGE EDITING TOOLS */}
        <section className="space-y-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              {t.home.imageTitle}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {t.home.imageDesc}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {imageTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} serverLang={activeLang} />
            ))}
          </div>
        </section>

        {/* 9. SOCIAL MEDIA DESIGN TOOLS */}
        <section className="space-y-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              {t.home.socialTitle}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {t.home.socialDesc}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {socialTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} serverLang={activeLang} />
            ))}
          </div>
        </section>

        <AdBanner slot="home-mid" variant="mid" />

        {/* 10. TEXT AND UTILITY TOOLS */}
        <section className="space-y-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              {t.home.textTitle}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {t.home.textDesc}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {textTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} serverLang={activeLang} />
            ))}
          </div>
        </section>

        {/* 11. RANDOM GENERATORS & GAMES */}
        <section className="space-y-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              {t.home.generatorsTitle}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {t.home.generatorsDesc}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {generatorTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} serverLang={activeLang} />
            ))}
          </div>
        </section>

        {/* 12. TRENDING TEMPLATES */}
        <section className="space-y-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                {t.home.trendingTitle}
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {t.home.trendingDesc}
              </p>
            </div>
            <Link
              href={withLang('/templates')}
              className="text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400 whitespace-nowrap"
            >
              {t.home.allTemplatesLink}
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {trendingTemplates.map((tpl) => (
              <Link
                key={tpl.id}
                href={withLang(`/studio?template=${tpl.id}`)}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-150 hover:-translate-y-0.5 hover:border-indigo-400 hover:shadow-md dark:border-slate-800 dark:bg-[#131622]"
              >
                <TemplateThumbnail template={tpl} />
                <div className="p-3">
                  <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                    {tpl.title}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                    {tpl.category} · {tpl.width}×{tpl.height}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 13. RECENTLY ADDED TOOLS */}
        <section className="space-y-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              {t.home.recentTitle}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {t.home.recentDesc}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {recentTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} serverLang={activeLang} />
            ))}
          </div>
        </section>

        {/* 14. INTERNATIONAL COUNTRY CATEGORIES */}
        <section className="space-y-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              {t.home.countriesTitle}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {t.home.countriesDesc}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INTERNATIONAL_COUNTRIES.map((country) => (
              <Link
                key={country.code}
                href={withLang(`/festivals?country=${country.code}`)}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:border-indigo-400 hover:shadow-sm dark:border-slate-800 dark:bg-[#131622]"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>{country.regionLabel}</span>
                    <Globe2 className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                    {country.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {country.description}
                  </p>
                </div>
                <p className="mt-4 text-xs font-medium text-indigo-600 dark:text-indigo-400">
                  {country.highlightOccasions.slice(0, 3).join(' · ')}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* 15. WHY CHOOSE SHARETARA */}
        <section className="space-y-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              {t.home.whyTitle}
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#131622]">
              <ShieldCheck className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
              <h3 className="mt-3 font-display text-lg font-semibold text-slate-900 dark:text-white">
                {t.home.why1Title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {t.home.why1Desc}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#131622]">
              <Layers className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
              <h3 className="mt-3 font-display text-lg font-semibold text-slate-900 dark:text-white">
                {t.home.why2Title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {t.home.why2Desc}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#131622]">
              <Sparkles className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
              <h3 className="mt-3 font-display text-lg font-semibold text-slate-900 dark:text-white">
                {t.home.why3Title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {t.home.why3Desc}
              </p>
            </div>
          </div>
        </section>

        {/* 16. FAQ */}
        <section className="space-y-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                {t.home.faqTitle}
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {t.home.faqDesc}
              </p>
            </div>
            <Link
              href={withLang('/faq')}
              className="text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400 whitespace-nowrap"
            >
              {t.home.viewFullFaq}
            </Link>
          </div>
          <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-[#131622]">
            {HOME_FAQS.map((item, idx) => {
              const open = openFaqIdx === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFaqIdx(open ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                  >
                    <span className="font-display text-sm font-semibold text-slate-900 sm:text-base dark:text-white">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 shrink-0 text-slate-500 transition-transform duration-150',
                        open && 'rotate-180'
                      )}
                    />
                  </button>
                  {open && (
                    <div className="px-6 pb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
