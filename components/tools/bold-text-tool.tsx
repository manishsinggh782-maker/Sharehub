'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bold,
  Check,
  ClipboardPaste,
  Copy,
  Download,
  Eraser,
  Eye,
  Heart,
  Italic,
  Search,
  Sparkles,
  Strikethrough,
  Underline,
} from 'lucide-react';
import {
  BOLD_GENERATOR_STYLES,
  stripUnicodeStyling,
  transformByStyleId,
  type BoldStyleCategory,
} from '@/lib/unicode-styles';
import { cn } from '@/lib/utils';

type FilterTab = 'all' | BoldStyleCategory | 'favorites';
type PreviewPlatform = 'none' | 'linkedin' | 'instagram' | 'x';

const FAV_STORAGE_KEY = 'sharetara_bold_favs';
const RECENT_STORAGE_KEY = 'sharetara_bold_recent';

const QUICK_PRESETS = [
  { label: 'LinkedIn Hook', text: 'Stop scrolling — 3 lessons from 2026 you need in 2027' },
  { label: 'Instagram Bio', text: 'Digital Creator · New York · Links below' },
  { label: 'Promo Banner', text: 'FLASH SALE — 40% OFF Ends Tonight!' },
  { label: 'New Year 2027', text: 'Happy New Year 2027!' },
];

const CATEGORY_TABS: Array<{ id: FilterTab; label: string }> = [
  { id: 'all', label: 'All Styles' },
  { id: 'bold', label: 'Bold' },
  { id: 'bold-italic', label: 'Bold Italic' },
  { id: 'italic', label: 'Italic' },
  { id: 'combos', label: 'Underline & Strike' },
  { id: 'display', label: 'Boxed & Framed' },
  { id: 'favorites', label: 'Favorites' },
];

function toTitleCase(input: string): string {
  return input.replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());
}

export function BoldTextGeneratorTool() {
  const [input, setInput] = useState('Bold Text Generator Copy & Paste');
  const [filter, setFilter] = useState<FilterTab>('all');
  const [styleQuery, setStyleQuery] = useState('');
  const [previewPlatform, setPreviewPlatform] = useState<PreviewPlatform>('linkedin');
  const [previewStyleId, setPreviewStyleId] = useState<string>('sans-bold');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [recentCopies, setRecentCopies] = useState<string[]>([]);
  const [selectionHint, setSelectionHint] = useState<string>('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    try {
      const savedFavs = JSON.parse(localStorage.getItem(FAV_STORAGE_KEY) || '[]') as string[];
      const savedRecent = JSON.parse(localStorage.getItem(RECENT_STORAGE_KEY) || '[]') as string[];
      Promise.resolve().then(() => {
        if (Array.isArray(savedFavs)) setFavorites(savedFavs);
        if (Array.isArray(savedRecent)) setRecentCopies(savedRecent.slice(0, 6));
      });
    } catch {
      // Ignore storage errors
    }
  }, []);

  const flashHint = (msg: string) => {
    setSelectionHint(msg);
    setTimeout(() => {
      setSelectionHint((prev) => (prev === msg ? '' : prev));
    }, 2400);
  };

  const copyText = async (text: string, key: string, saveToRecent = true) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }

    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1800);

    if (saveToRecent && text.trim()) {
      const trimmed = text.length > 60 ? `${text.slice(0, 60)}…` : text;
      setRecentCopies((prev) => {
        const next = [trimmed, ...prev.filter((item) => item !== trimmed)].slice(0, 6);
        try {
          localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // Ignore storage errors
        }
        return next;
      });
    }
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem(FAV_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  /** Apply inline Unicode formatting to highlighted words inside the composer (or entire text) */
  const applyInlineStyle = (styleId: string | 'plain') => {
    const el = textareaRef.current;
    if (!el) return;

    const start = el.selectionStart ?? 0;
    const end = el.selectionEnd ?? 0;
    const hasSelection = end > start;

    const before = hasSelection ? input.slice(0, start) : '';
    const target = hasSelection ? input.slice(start, end) : input;
    const after = hasSelection ? input.slice(end) : '';

    const baseTarget = stripUnicodeStyling(target);
    const transformed = styleId === 'plain' ? baseTarget : transformByStyleId(baseTarget, styleId);
    const nextValue = `${before}${transformed}${after}`;
    setInput(nextValue);

    requestAnimationFrame(() => {
      el.focus();
      if (hasSelection) {
        el.setSelectionRange(before.length, before.length + transformed.length);
      }
    });

    flashHint(
      hasSelection
        ? `Formatted selected text as ${styleId === 'plain' ? 'plain text' : styleId}`
        : `Converted entire composer to ${styleId === 'plain' ? 'plain text' : styleId}`
    );
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setInput(text);
        flashHint('Pasted from clipboard.');
      }
    } catch {
      flashHint('Use Ctrl/Cmd + V inside the text box to paste.');
    }
  };

  const baseSource = input || 'Bold Text Generator';
  const charCount = Array.from(input).length;
  const wordCount = input.trim() ? input.trim().split(/\s+/).length : 0;

  const visibleStyles = useMemo(() => {
    const q = styleQuery.trim().toLowerCase();
    return BOLD_GENERATOR_STYLES.filter((st) => {
      const catOk =
        filter === 'all'
          ? true
          : filter === 'favorites'
            ? favorites.includes(st.id)
            : st.category === filter;
      const qOk =
        !q ||
        st.name.toLowerCase().includes(q) ||
        st.bestFor.toLowerCase().includes(q) ||
        st.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [filter, favorites, styleQuery]);

  const previewText = useMemo(() => {
    return transformByStyleId(baseSource, previewStyleId);
  }, [baseSource, previewStyleId]);

  const previewStyleMeta =
    BOLD_GENERATOR_STYLES.find((s) => s.id === previewStyleId) ?? BOLD_GENERATOR_STYLES[0];

  const copyAllShown = () => {
    const text = visibleStyles
      .map((s) => `${s.name}:\n${s.transform(baseSource)}`)
      .join('\n\n');
    copyText(text, 'copy-all', false);
  };

  const downloadTxt = () => {
    const content = visibleStyles
      .map((s) => `${s.name} (${s.bestFor})\n${s.transform(baseSource)}`)
      .join('\n\n────────────────────────\n\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sharetara-bold-text-styles.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-[#131622]">
      {/* Input & Mixed-Format Composer */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="bold-text-input"
            className="text-xs font-semibold text-slate-800 dark:text-slate-200"
          >
            Enter Text or Highlight Any Word to Mix Bold &amp; Italic
          </label>
          <div className="flex flex-wrap gap-1.5">
            {QUICK_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => setInput(preset.text)}
                className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-[#0b0d14] dark:text-slate-300"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Inline Selection Formatting Toolbar */}
        <div className="flex flex-wrap items-center gap-1.5 rounded-t-xl border border-b-0 border-slate-200 bg-slate-50/90 px-2.5 py-2 dark:border-slate-700 dark:bg-[#0b0d14]">
          <button
            type="button"
            onClick={() => applyInlineStyle('sans-bold')}
            title="Bold Sans selected text"
            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-bold text-slate-800 hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-[#131622] dark:text-slate-100"
          >
            <Bold className="h-3.5 w-3.5" />
            <span>Bold</span>
          </button>
          <button
            type="button"
            onClick={() => applyInlineStyle('sans-italic')}
            title="Italic selected text"
            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs italic font-semibold text-slate-800 hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-[#131622] dark:text-slate-100"
          >
            <Italic className="h-3.5 w-3.5" />
            <span>Italic</span>
          </button>
          <button
            type="button"
            onClick={() => applyInlineStyle('sans-bi')}
            title="Bold Italic selected text"
            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-bold italic text-slate-800 hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-[#131622] dark:text-slate-100"
          >
            <span>B+I</span>
          </button>
          <button
            type="button"
            onClick={() => applyInlineStyle('bold-underline')}
            title="Bold Underline selected text"
            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800 hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-[#131622] dark:text-slate-100"
          >
            <Underline className="h-3.5 w-3.5" />
            <span>Underline</span>
          </button>
          <button
            type="button"
            onClick={() => applyInlineStyle('bold-strike')}
            title="Bold Strikethrough selected text"
            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800 hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-[#131622] dark:text-slate-100"
          >
            <Strikethrough className="h-3.5 w-3.5" />
            <span>Strike</span>
          </button>
          <button
            type="button"
            onClick={() => applyInlineStyle('plain')}
            title="Reset selected text to normal plain text"
            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 hover:border-slate-400 dark:border-slate-700 dark:bg-[#131622] dark:text-slate-300"
          >
            <span>Plain</span>
          </button>

          <div className="ml-auto flex flex-wrap items-center gap-1">
            <button
              type="button"
              onClick={() => setInput((v) => v.toUpperCase())}
              className="rounded-md px-2 py-1 text-[11px] font-mono font-semibold text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              UPPER
            </button>
            <button
              type="button"
              onClick={() => setInput((v) => v.toLowerCase())}
              className="rounded-md px-2 py-1 text-[11px] font-mono font-semibold text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              lower
            </button>
            <button
              type="button"
              onClick={() => setInput((v) => toTitleCase(v))}
              className="rounded-md px-2 py-1 text-[11px] font-mono font-semibold text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Title
            </button>
            <button
              type="button"
              onClick={handlePaste}
              title="Paste from clipboard"
              className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-slate-700 hover:border-indigo-400 dark:border-slate-700 dark:bg-[#131622] dark:text-slate-200"
            >
              <ClipboardPaste className="h-3 w-3" />
              <span>Paste</span>
            </button>
            <button
              type="button"
              onClick={() => copyText(input, 'composer-copy')}
              title="Copy composer text"
              className="inline-flex items-center gap-1 rounded-md bg-indigo-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-indigo-700"
            >
              {copiedKey === 'composer-copy' ? (
                <Check className="h-3 w-3" />
              ) : (
                <Copy className="h-3 w-3" />
              )}
              <span>{copiedKey === 'composer-copy' ? 'Copied' : 'Copy'}</span>
            </button>
            <button
              type="button"
              onClick={() => setInput('')}
              title="Clear input"
              className="inline-flex items-center justify-center rounded-md border border-slate-200 bg-white p-1 text-slate-500 hover:text-rose-600 dark:border-slate-700 dark:bg-[#131622]"
            >
              <Eraser className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <textarea
          ref={textareaRef}
          id="bold-text-input"
          rows={3}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type or paste any text to generate bold, italic, and bold-italic Unicode fonts..."
          className="w-full rounded-b-xl border border-slate-200 bg-white px-4 py-3 text-base leading-relaxed text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-[#0b0d14] dark:text-white"
        />

        {/* Character & Platform Fit Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
          <div className="flex flex-wrap items-center gap-3 font-mono tabular-nums">
            <span>{charCount} chars</span>
            <span>{wordCount} words</span>
            <span
              className={cn(
                charCount <= 150 ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'
              )}
            >
              IG Bio: {charCount}/150
            </span>
            <span
              className={cn(
                charCount <= 210 ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'
              )}
            >
              LinkedIn Fold: {charCount}/210
            </span>
          </div>
          {selectionHint && (
            <span className="font-medium text-indigo-600 dark:text-indigo-400">{selectionHint}</span>
          )}
        </div>
      </div>

      {/* Live Social Platform Preview Card */}
      <div className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-[#0b0d14]/80">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
            <Eye className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>Live Social Preview</span>
            <span className="font-normal text-slate-500 dark:text-slate-400">
              ({previewStyleMeta.name})
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-1">
            {(
              [
                ['linkedin', 'LinkedIn'],
                ['instagram', 'Instagram Bio'],
                ['x', 'X / Post'],
                ['none', 'Hide'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setPreviewPlatform(id)}
                className={cn(
                  'rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors',
                  previewPlatform === id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-[#131622] dark:text-slate-300 dark:hover:bg-slate-800'
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {previewPlatform !== 'none' && (
          <div className="mt-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-[#131622]">
            {previewPlatform === 'linkedin' && (
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                    ST
                  </div>
                  <div className="leading-tight">
                    <p className="text-xs font-bold text-slate-900 dark:text-white">
                      Alex Morgan · Creator
                    </p>
                    <p className="text-[11px] text-slate-500">Digital Strategy · 2m · 🌐</p>
                  </div>
                </div>
                <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-900 dark:text-slate-100">
                  {previewText}
                </p>
                <p className="text-[11px] text-slate-400">
                  👍 142 · 28 comments · Repost
                </p>
              </div>
            )}

            {previewPlatform === 'instagram' && (
              <div className="space-y-2 max-w-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-indigo-600 text-xs font-bold text-white">
                    ST
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">
                      @sharetara.studio
                    </p>
                    <p className="text-[11px] text-slate-500">128 posts · 14.2K followers</p>
                  </div>
                </div>
                <p className="whitespace-pre-wrap break-words text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                  {previewText}
                </p>
              </div>
            )}

            {previewPlatform === 'x' && (
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-[11px] font-bold text-white dark:bg-slate-200 dark:text-slate-900">
                    ST
                  </div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">
                    ShareTara{' '}
                    <span className="font-normal text-slate-500">@sharetara · 1m</span>
                  </p>
                </div>
                <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-900 dark:text-slate-100">
                  {previewText}
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Recently Copied Bar */}
      {recentCopies.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 border-y border-slate-200 py-2.5 dark:border-slate-800">
          <span className="text-[11px] font-semibold text-slate-500">Recent:</span>
          {recentCopies.map((item, idx) => (
            <button
              key={`${idx}-${item}`}
              type="button"
              onClick={() => copyText(item, `recent-${idx}`, false)}
              className="max-w-[200px] truncate rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-xs text-slate-700 hover:border-indigo-400 dark:border-slate-800 dark:bg-[#0b0d14] dark:text-slate-200"
              title="Click to copy again"
            >
              {copiedKey === `recent-${idx}` ? 'Copied!' : item}
            </button>
          ))}
        </div>
      )}

      {/* Filter Tabs + Search + Bulk Actions */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={cn(
                'rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors',
                filter === tab.id
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-[#0b0d14] dark:text-slate-300 dark:hover:bg-slate-800'
              )}
            >
              {tab.id === 'favorites' ? `Favorites (${favorites.length})` : tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-400" />
            <input
              type="search"
              value={styleQuery}
              onChange={(e) => setStyleQuery(e.target.value)}
              placeholder="Filter styles..."
              aria-label="Filter bold text styles"
              className="w-36 rounded-lg border border-slate-200 bg-white py-1.5 pl-8 pr-2 text-xs dark:border-slate-700 dark:bg-[#0b0d14]"
            />
          </div>
          <button
            type="button"
            onClick={copyAllShown}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-indigo-400 dark:border-slate-700 dark:text-slate-200"
          >
            {copiedKey === 'copy-all' ? (
              <Check className="h-3.5 w-3.5 text-emerald-500" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            <span>{copiedKey === 'copy-all' ? 'Copied All!' : 'Copy All'}</span>
          </button>
          <button
            type="button"
            onClick={downloadTxt}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-indigo-400 dark:border-slate-700 dark:text-slate-200"
          >
            <Download className="h-3.5 w-3.5" />
            <span>TXT</span>
          </button>
        </div>
      </div>

      {/* Results List */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {visibleStyles.map((st) => {
          const transformed = st.transform(baseSource);
          const isFav = favorites.includes(st.id);
          const isCopied = copiedKey === st.id;
          return (
            <div
              key={st.id}
              className={cn(
                'flex flex-col justify-between gap-3 rounded-xl border p-4 transition-colors',
                previewStyleId === st.id
                  ? 'border-indigo-400 bg-indigo-50/30 dark:border-indigo-600/70 dark:bg-indigo-950/20'
                  : 'border-slate-200 bg-slate-50/50 hover:border-indigo-300 dark:border-slate-800 dark:bg-[#0b0d14]'
              )}
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-slate-800 dark:text-white">
                      {st.name}
                    </span>
                    <span className="text-[10px] font-medium text-indigo-600 dark:text-indigo-400">
                      {st.bestFor}
                    </span>
                  </div>
                  <button
                    type="button"
                    aria-label={isFav ? 'Remove style from favorites' : 'Save style to favorites'}
                    onClick={() => toggleFavorite(st.id)}
                    className="rounded-md p-1 text-slate-400 hover:text-rose-500"
                  >
                    <Heart className={cn('h-4 w-4', isFav && 'fill-rose-500 text-rose-500')} />
                  </button>
                </div>
                <p className="break-words text-base leading-relaxed text-slate-900 dark:text-slate-100 select-all">
                  {transformed}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-slate-200/70 pt-2.5 dark:border-slate-800/70">
                <button
                  type="button"
                  onClick={() => {
                    setPreviewStyleId(st.id);
                    if (previewPlatform === 'none') setPreviewPlatform('linkedin');
                  }}
                  className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>Preview</span>
                </button>
                <div className="flex items-center gap-1.5">
                  <span className="hidden sm:inline text-[10px] text-slate-400">
                    {st.supportsDigits ? 'A–Z · 0–9' : 'A–Z'}
                  </span>
                  <button
                    type="button"
                    onClick={() => copyText(transformed, st.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
                  >
                    {isCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{isCopied ? 'Copied!' : 'Copy'}</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {visibleStyles.length === 0 && (
          <div className="col-span-full rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500 dark:border-slate-700">
            No matching styles found. Switch tabs or clear your search filter.
          </div>
        )}
      </div>

      {/* Accessibility Tip */}
      <div className="flex items-start gap-2.5 rounded-xl border border-indigo-200/70 bg-indigo-50/40 p-3.5 text-xs text-slate-700 dark:border-indigo-900/50 dark:bg-indigo-950/20 dark:text-slate-300">
        <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
        <p className="leading-relaxed">
          <strong>Pro Tip for LinkedIn &amp; Instagram:</strong> Use Bold Sans or Bold Italic Sans
          only on headlines, key takeaways, or short bio titles so posts stay easy to read and
          screen-reader friendly across iOS, Android, Windows, and macOS.
        </p>
      </div>
    </div>
  );
}
