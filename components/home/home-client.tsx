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
import { INTERNATIONAL_COUNTRIES, SITE_TAGLINE } from '@/lib/site-config';
import { ToolCard } from '@/components/tool-card';
import { TemplateThumbnail } from '@/components/studio/template-thumbnail';
import { cn } from '@/lib/utils';

const HOME_FAQS = [
  {
    q: 'Does ShareTara upload my photos or designs to a server?',
    a: 'No. Every card editor, photo collage, image resizer, and text utility runs locally inside your web browser. Your personal photos, WiFi QR codes, and drafts stay strictly on your own device.',
  },
  {
    q: 'Are all 250+ templates genuinely editable?',
    a: 'Yes. Every template is built from layered text blocks, shapes, backgrounds, borders, stickers, and photo slots. You can move layers, swap fonts, upload personal photos, and change any color.',
  },
  {
    q: 'Which international holidays and countries does ShareTara cover?',
    a: 'ShareTara is built specifically for international users across the United States, Canada, United Kingdom, Australia, New Zealand, Ireland, Germany, and France—including regional distinctions such as UK Mothering Sunday, Canadian vs. US Thanksgiving, ANZAC Day, and Boxing Day.',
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

export function HomeClient() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ToolCategoryId | 'all'>('all');
  const [selectedCountry, setSelectedCountry] = useState<CountryCode | 'ALL'>('ALL');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [nowMs, setNowMs] = useState<number | null>(null);

  useEffect(() => {
    Promise.resolve().then(() => setNowMs(Date.now()));
    const timer = setInterval(() => setNowMs(Date.now()), 60000);
    return () => clearInterval(timer);
  }, []);

  const popularTools = useMemo(() => getPopularTools(), []);
  const recentTools = useMemo(() => getRecentlyAddedTools(), []);

  const filteredTools = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_TOOLS.filter((t) => {
      const catOk = selectedCategory === 'all' || t.category === selectedCategory;
      const qOk =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.shortDescription.toLowerCase().includes(q) ||
        t.categoryLabel.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [searchQuery, selectedCategory]);

  const upcomingHolidays = useMemo(
    () => getUpcomingHolidays(selectedCountry).slice(0, 8),
    [selectedCountry]
  );

  const festivalCardTools = useMemo(
    () => ALL_TOOLS.filter((t) => t.category === 'festival-cards').slice(0, 8),
    []
  );
  const imageTools = useMemo(
    () => ALL_TOOLS.filter((t) => t.category === 'image-tools'),
    []
  );
  const socialTools = useMemo(
    () => ALL_TOOLS.filter((t) => t.category === 'social-design'),
    []
  );
  const textTools = useMemo(
    () => ALL_TOOLS.filter((t) => t.category === 'text-formatting'),
    []
  );
  const generatorTools = useMemo(
    () => ALL_TOOLS.filter((t) => t.category === 'generators-fun'),
    []
  );

  const trendingTemplates = useMemo(() => {
    const picks = [0, 41, 66, 96, 116, 131, 151, 206];
    return picks.map((i) => ALL_TEMPLATES[i]).filter(Boolean);
  }, []);

  const newYearSpotlight = useMemo(
    () => ALL_TEMPLATES.find((t) => t.category === 'New Year') ?? ALL_TEMPLATES[0],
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

  return (
    <main className="pb-20">
      {/* 1B. SEASONAL HOME BANNER — NEW YEAR 2027 & HOLIDAY STUDIO */}
      <section className="border-b border-indigo-200/60 bg-gradient-to-r from-[#0f1021] via-[#1c1a3e] to-[#2e1065] text-white dark:border-slate-800">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-7 sm:px-6 lg:grid-cols-12 lg:py-9 lg:px-8">
          <div className="space-y-4 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-amber-300">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5" />
                <span>NEW YEAR 2027 &amp; HOLIDAY SEASON SPOTLIGHT</span>
              </span>
              <span className="text-indigo-200/70" aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 font-mono text-indigo-100 tabular-nums">
                <Clock className="h-3.5 w-3.5 text-amber-300" />
                {nowMs === null
                  ? 'Countdown to January 1, 2027'
                  : `${newYearCountdown.days}d ${newYearCountdown.hours}h ${newYearCountdown.mins}m until 2027`}
              </span>
            </div>

            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Craft Animated New Year 2027 &amp; Holiday Greeting Cards
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-indigo-100/90">
              Customize royal gold &amp; midnight templates with tap-to-open envelope reveals, personal photos, wishes, and instant PNG, JPG, PDF, GIF, or video export—free and 100% browser-private.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/tools/new-year-card-maker"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-2.5 text-xs sm:text-sm font-bold text-slate-950 shadow-sm transition-colors hover:bg-amber-300"
              >
                <span>Open New Year 2027 Maker</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/tools/christmas-card-maker"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                Christmas Card Maker
              </Link>
              <Link
                href="/festivals"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 px-4 py-2.5 text-xs sm:text-sm font-medium text-indigo-100 transition-colors hover:border-white/40 hover:text-white"
              >
                International Calendar
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4">
            {newYearSpotlight && (
              <Link
                href={`/studio?template=${newYearSpotlight.id}`}
                className="group flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm transition-colors hover:border-amber-300/60 hover:bg-white/15"
              >
                <div className="w-24 shrink-0 overflow-hidden rounded-xl border border-white/20 shadow-md">
                  <TemplateThumbnail template={newYearSpotlight} />
                </div>
                <div className="min-w-0 space-y-1">
                  <p className="text-[11px] font-semibold text-amber-300">
                    Featured 2027 Design
                  </p>
                  <p className="truncate font-display text-sm font-bold text-white">
                    {newYearSpotlight.title}
                  </p>
                  <p className="text-xs text-indigo-100/80 line-clamp-2">
                    Tap to open envelope &amp; edit layers in Studio
                  </p>
                  <span className="inline-flex items-center gap-1 pt-1 text-xs font-semibold text-amber-300 group-hover:underline">
                    Customize Card <ArrowRight className="h-3 w-3" />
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
              {SITE_TAGLINE} · USA · Canada · UK · Australia · NZ · Ireland · Europe
            </p>
            <h1 className="font-display text-4xl font-bold tracking-tight text-slate-900 text-balance sm:text-5xl dark:text-white">
              International Creative Studio &amp; Browser Utility Suite
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              Design personalized greeting cards, explore 250+ editable holiday templates, format social posts, and run 45+ creative tools completely inside your browser—with zero server uploads and zero watermarks.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/studio"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600"
              >
                <span>Open Greeting Card Studio</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/tools"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-indigo-400 dark:border-slate-700 dark:bg-[#131622] dark:text-slate-100"
              >
                <span>Explore All {ALL_TOOLS.length} Tools</span>
              </Link>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-slate-500 dark:text-slate-400">
              <span>{ALL_TOOLS.length} Working Tools</span>
              <span aria-hidden="true">·</span>
              <span>{ALL_TEMPLATES.length}+ Editable Templates</span>
              <span aria-hidden="true">·</span>
              <span>PNG, JPG, PDF &amp; GIF Export</span>
              <span aria-hidden="true">·</span>
              <span>100% Local Privacy</span>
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
                    href={`/studio?template=${tpl.id}`}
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

      <div className="mx-auto max-w-7xl space-y-16 px-4 pt-12 sm:px-6 lg:px-8">
        {/* 3. SEARCH ALL TOOLS */}
        <section id="search-tools" className="space-y-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                Search All Tools
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Filter across {ALL_TOOLS.length} browser-based card makers, formatters, generators, and utilities.
              </p>
            </div>
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tools (e.g. Christmas, QR, Discord, Collage)..."
                aria-label="Search all tools"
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
              All ({ALL_TOOLS.length})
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
                {cat.label}
              </button>
            ))}
          </div>

          {(searchQuery.trim() !== '' || selectedCategory !== 'all') && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {filteredTools.map((tool) => (
                <ToolCard key={tool.slug} tool={tool} />
              ))}
              {filteredTools.length === 0 && (
                <p className="col-span-full rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-[#131622]">
                  No tools matched &ldquo;{searchQuery}&rdquo;. Try searching &ldquo;card&rdquo;, &ldquo;QR&rdquo;, or &ldquo;text&rdquo;.
                </p>
              )}
            </div>
          )}
        </section>

        {/* 4. POPULAR TOOLS */}
        <section className="space-y-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                Popular Tools
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Most-used studios and creators’ utilities across North America, Europe, and Oceania.
              </p>
            </div>
            <Link
              href="/tools"
              className="text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400 whitespace-nowrap"
            >
              View all tools →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {popularTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>

        {/* 5. FESTIVAL CARD STUDIO */}
        <section className="space-y-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                Festival Card Studio
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Dedicated card makers for Christmas, New Year, Boxing Day, Thanksgiving, Halloween, Easter, Mother’s Day, and Father’s Day.
              </p>
            </div>
            <Link
              href="/festivals"
              className="text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400 whitespace-nowrap"
            >
              Open Festival Studio →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {festivalCardTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>

        {/* 6. UPCOMING INTERNATIONAL FESTIVALS */}
        <section className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#131622]">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                <CalendarClock className="h-4 w-4" />
                <span>Live Regional Holiday Calendar</span>
              </div>
              <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                Upcoming International Festivals
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Accurate regional dates distinguishing US vs. Canadian Thanksgiving, UK Mothering Sunday, ANZAC Day, and Boxing Day.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(['ALL', 'US', 'CA', 'GB', 'AU', 'NZ', 'IE', 'DE', 'FR'] as const).map((code) => (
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
                  {code === 'ALL' ? 'All Regions' : code}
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
                      {h.daysUntil === 0 ? 'Today' : `In ${h.daysUntil}d`}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-base font-semibold text-slate-900 dark:text-white">
                    {h.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {h.regionalNote}
                  </p>
                </div>
                <div className="mt-3 pt-2">
                  <Link
                    href={`/tools/${h.toolSlug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                  >
                    Create {h.name} Card <ArrowRight className="h-3 w-3" />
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
              Flagship Browser Design Engine
            </p>
            <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              Advanced Greeting Card Maker
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              Edit every layer directly in your browser: upload family photos, arrange shapes and stickers, pair serif and script fonts, toggle shadows and patterns, save drafts locally, and export crisp PNG, JPG, PDF, or animated GIF cards.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/studio"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                Launch Full Studio <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/templates"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:border-indigo-400 dark:border-slate-700 dark:bg-[#131622] dark:text-white"
              >
                Browse {ALL_TEMPLATES.length}+ Templates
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
              Image Editing Tools
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Create multi-photo collages, resize dimensions, and compress PNG/JPG/WebP locally.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {imageTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>

        {/* 9. SOCIAL MEDIA DESIGN TOOLS */}
        <section className="space-y-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              Social Media Design Tools
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Exact-ratio graphics for Instagram Stories, Facebook Covers, Pinterest Pins, YouTube Thumbnails, Posters, and Banners.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {socialTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>

        {/* 10. TEXT AND UTILITY TOOLS */}
        <section className="space-y-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              Text &amp; Utility Tools
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Unicode font converters, LinkedIn &amp; X formatters, Discord timestamps, diff checks, and list cleaners.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {textTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>

        {/* 11. RANDOM GENERATORS & GAMES */}
        <section className="space-y-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              Random Generators &amp; Interactive Games
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Height comparison charts, birthday &amp; nickname generators, word puzzles, and tap-to-fill digital coloring pages.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {generatorTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>

        {/* 12. TRENDING TEMPLATES */}
        <section className="space-y-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                Trending Editable Templates
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Click any template to open its editable layers directly in ShareTara Studio.
              </p>
            </div>
            <Link
              href="/templates"
              className="text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400 whitespace-nowrap"
            >
              All {ALL_TEMPLATES.length}+ templates →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {trendingTemplates.map((tpl) => (
              <Link
                key={tpl.id}
                href={`/studio?template=${tpl.id}`}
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
              Recently Added Tools
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Newest interactive studios, classroom tools, and regional holiday makers.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {recentTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>

        {/* 14. INTERNATIONAL COUNTRY CATEGORIES */}
        <section className="space-y-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              International Country Categories
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Tailored holidays and card templates built specifically for international regions.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INTERNATIONAL_COUNTRIES.map((country) => (
              <Link
                key={country.code}
                href={`/festivals?country=${country.code}`}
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
              Why Choose ShareTara?
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#131622]">
              <ShieldCheck className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
              <h3 className="mt-3 font-display text-lg font-semibold text-slate-900 dark:text-white">
                Zero Server Uploads
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Every photo, card design, image resize, and QR code is processed natively inside your browser. Nothing leaves your device.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#131622]">
              <Layers className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
              <h3 className="mt-3 font-display text-lg font-semibold text-slate-900 dark:text-white">
                250+ Real Editable Layers
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Never static image placeholders—every template opens with draggable text, photo slots, shapes, patterns, and local draft saving.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#131622]">
              <Sparkles className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
              <h3 className="mt-3 font-display text-lg font-semibold text-slate-900 dark:text-white">
                Built for International Dates
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Dedicated calendars and templates for the US, Canada, UK, Australia, New Zealand, Ireland, Germany, and France.
              </p>
            </div>
          </div>
        </section>

        {/* 16. FAQ */}
        <section className="space-y-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                Frequently Asked Questions
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Answers about browser privacy, card exports, templates, and regional holiday dates.
              </p>
            </div>
            <Link
              href="/faq"
              className="text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400 whitespace-nowrap"
            >
              View Complete FAQ &amp; Policy Guide →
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
