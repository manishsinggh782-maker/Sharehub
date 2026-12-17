'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, Plus, Search, Trash2 } from 'lucide-react';
import { transformByStyleId, UNICODE_STYLES } from '@/lib/unicode-styles';
import { cn } from '@/lib/utils';

function useCopyFeedback() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const copy = async (text: string, key = 'default') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
    } catch {
      // ignore clipboard restrictions
    }
  };
  return { copiedKey, copy };
}

// 26. EMOJI EXPLORER
const EMOJI_DATA: { char: string; name: string; cat: string }[] = [
  { char: '😀', name: 'grinning smile happy', cat: 'Smileys' },
  { char: '😊', name: 'smiling warm blush', cat: 'Smileys' },
  { char: '🥳', name: 'party celebration hat', cat: 'Smileys' },
  { char: '😍', name: 'heart eyes love', cat: 'Smileys' },
  { char: '🤩', name: 'star struck excited', cat: 'Smileys' },
  { char: '😂', name: 'laughing tears joy', cat: 'Smileys' },
  { char: '😎', name: 'cool sunglasses', cat: 'Smileys' },
  { char: '🙏', name: 'thank you grateful', cat: 'Smileys' },
  { char: '👏', name: 'clap applause congrats', cat: 'Smileys' },
  { char: '🙌', name: 'celebrate hands raised', cat: 'Smileys' },
  { char: '🎄', name: 'christmas tree holiday', cat: 'Celebrations' },
  { char: '🎁', name: 'gift present box', cat: 'Celebrations' },
  { char: '🎉', name: 'party popper confetti', cat: 'Celebrations' },
  { char: '🎊', name: 'confetti ball', cat: 'Celebrations' },
  { char: '🎂', name: 'birthday cake candles', cat: 'Celebrations' },
  { char: '🎈', name: 'balloon party', cat: 'Celebrations' },
  { char: '🥂', name: 'champagne toast cheers', cat: 'Celebrations' },
  { char: '🎆', name: 'fireworks new year', cat: 'Celebrations' },
  { char: '🎃', name: 'pumpkin halloween', cat: 'Celebrations' },
  { char: '👻', name: 'ghost halloween spooky', cat: 'Celebrations' },
  { char: '🎓', name: 'graduation cap degree', cat: 'Celebrations' },
  { char: '💍', name: 'ring wedding engagement', cat: 'Celebrations' },
  { char: '✨', name: 'sparkles magic stars', cat: 'Nature' },
  { char: '❄️', name: 'snowflake winter cold', cat: 'Nature' },
  { char: '⛄', name: 'snowman winter', cat: 'Nature' },
  { char: '🌸', name: 'cherry blossom spring flower', cat: 'Nature' },
  { char: '🌷', name: 'tulip easter spring', cat: 'Nature' },
  { char: '💐', name: 'bouquet flowers mothers day', cat: 'Nature' },
  { char: '🍂', name: 'autumn fallen leaf thanksgiving', cat: 'Nature' },
  { char: '🍁', name: 'maple leaf canada autumn', cat: 'Nature' },
  { char: '☀️', name: 'sunshine summer bright', cat: 'Nature' },
  { char: '🌈', name: 'rainbow sky', cat: 'Nature' },
  { char: '❤️', name: 'red heart love', cat: 'Hearts' },
  { char: '💜', name: 'purple heart', cat: 'Hearts' },
  { char: '💙', name: 'blue heart', cat: 'Hearts' },
  { char: '🤍', name: 'white heart', cat: 'Hearts' },
  { char: '💖', name: 'sparkling heart', cat: 'Hearts' },
  { char: '☕', name: 'coffee tea warm mug', cat: 'Food' },
  { char: '🥐', name: 'croissant bakery breakfast', cat: 'Food' },
  { char: '🥧', name: 'pie thanksgiving dessert', cat: 'Food' },
  { char: '🍕', name: 'pizza slice', cat: 'Food' },
  { char: '🍓', name: 'strawberry fruit', cat: 'Food' },
  { char: '✈️', name: 'airplane travel flight', cat: 'Travel' },
  { char: '🗺️', name: 'world map travel', cat: 'Travel' },
  { char: '🏔️', name: 'mountain outdoor', cat: 'Travel' },
  { char: '🏖️', name: 'beach umbrella summer', cat: 'Travel' },
  { char: '📸', name: 'camera photo', cat: 'Objects' },
  { char: '🎨', name: 'palette art design', cat: 'Objects' },
  { char: '📌', name: 'pin bookmark pinterest', cat: 'Objects' },
  { char: '💡', name: 'lightbulb idea', cat: 'Objects' },
  { char: '🚀', name: 'rocket launch fast', cat: 'Objects' },
  { char: '🔥', name: 'fire trending hot', cat: 'Objects' },
  { char: '⭐', name: 'star gold favorite', cat: 'Objects' },
  { char: '🕊️', name: 'peace dove', cat: 'Nature' },
];

export function EmojiExplorerTool() {
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('All');
  const [tray, setTray] = useState('');
  const [recent, setRecent] = useState<string[]>([]);
  const { copiedKey, copy } = useCopyFeedback();

  useEffect(() => {
    try {
      const saved = localStorage.getItem('sharetara_recent_emojis');
      if (saved) {
        const parsed = JSON.parse(saved) as string[];
        Promise.resolve().then(() => setRecent(parsed));
      }
    } catch {
      // ignore
    }
  }, []);

  const cats = ['All', 'Smileys', 'Celebrations', 'Nature', 'Hearts', 'Food', 'Travel', 'Objects'];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EMOJI_DATA.filter(
      (e) => (cat === 'All' || e.cat === cat) && (!q || e.name.includes(q) || e.cat.toLowerCase().includes(q))
    );
  }, [query, cat]);

  const handlePick = (char: string) => {
    copy(char, char);
    setTray((prev) => prev + char);
    setRecent((prev) => {
      const next = [char, ...prev.filter((c) => c !== char)].slice(0, 12);
      try {
        localStorage.setItem('sharetara_recent_emojis', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  return (
    <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-[#131622]">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search emojis (e.g. christmas, winter, heart, party)..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm dark:border-slate-700 dark:bg-[#0b0d14]"
          />
        </div>
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={tray}
            onChange={(e) => setTray(e.target.value)}
            placeholder="Composer tray..."
            aria-label="Emoji composer tray"
            className="w-44 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-[#0b0d14]"
          />
          <button
            type="button"
            disabled={!tray}
            onClick={() => copy(tray, 'tray')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            {copiedKey === 'tray' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            Copy Tray
          </button>
          {tray && (
            <button
              type="button"
              aria-label="Clear tray"
              onClick={() => setTray('')}
              className="rounded-xl border border-slate-200 p-2 text-slate-500 hover:text-rose-600 dark:border-slate-700"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {cats.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={cn(
              'rounded-lg px-3 py-1.5 text-xs font-medium transition-colors',
              cat === c
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-[#0b0d14] dark:text-slate-300'
            )}
          >
            {c}
          </button>
        ))}
      </div>

      {recent.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
          <span className="text-xs font-medium text-slate-500">Recent:</span>
          {recent.map((char) => (
            <button
              key={char}
              type="button"
              onClick={() => handlePick(char)}
              className="rounded-lg border border-slate-200 px-2.5 py-1 text-lg hover:bg-slate-50 dark:border-slate-800"
            >
              {char}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-9">
        {filtered.map((item) => {
          const cp = item.char.codePointAt(0)?.toString(16).toUpperCase();
          const copied = copiedKey === item.char;
          return (
            <button
              key={item.char + item.name}
              type="button"
              onClick={() => handlePick(item.char)}
              title={`${item.name} (U+${cp})`}
              className="group flex flex-col items-center justify-center gap-1 rounded-xl border border-slate-200 p-2.5 transition-colors hover:border-indigo-400 hover:bg-indigo-50/40 dark:border-slate-800 dark:hover:bg-indigo-950/20"
            >
              <span className="text-2xl">{item.char}</span>
              <span className="text-[10px] font-mono text-slate-400">
                {copied ? 'Copied' : `U+${cp}`}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// 27. FANCY TEXT GENERATOR
const FANCY_PHRASES = [
  'Happy New Year 2027 ✨',
  'Create. Customize. Share.',
  'Season’s Greetings',
  'ShareTara Studio',
];

const STYLE_CATEGORY_IDS: Record<'All' | 'Sans & Bold' | 'Serif & Script' | 'Decorative', string[]> = {
  All: [],
  'Sans & Bold': ['sans-bold', 'sans-italic', 'sans-bi', 'small-caps', 'mono'],
  'Serif & Script': ['serif-bold', 'serif-italic', 'serif-bi', 'script', 'bold-script'],
  Decorative: ['double', 'fraktur', 'circled', 'fullwidth', 'strikethrough', 'underline'],
};

export function FancyTextTool() {
  const [input, setInput] = useState('Happy New Year 2027 ✨');
  const [styleCat, setStyleCat] = useState<'All' | 'Sans & Bold' | 'Serif & Script' | 'Decorative'>('All');
  const { copiedKey, copy } = useCopyFeedback();

  const visibleStyles = useMemo(() => {
    if (styleCat === 'All') return UNICODE_STYLES;
    const ids = new Set(STYLE_CATEGORY_IDS[styleCat]);
    return UNICODE_STYLES.filter((s) => ids.has(s.id));
  }, [styleCat]);

  const copyAllStyles = () => {
    const source = input || 'ShareTara Studio';
    const compiled = visibleStyles.map((s) => `${s.name}: ${s.transform(source)}`).join('\n');
    copy(compiled, 'all-styles');
  };

  return (
    <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-[#131622]">
      <div>
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="fancy-input" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            Your Text
          </label>
          <div className="flex flex-wrap gap-1.5">
            {FANCY_PHRASES.map((phrase) => (
              <button
                key={phrase}
                type="button"
                onClick={() => setInput(phrase)}
                className="rounded-md border border-slate-200 px-2.5 py-1 text-[11px] font-medium hover:border-indigo-400 dark:border-slate-700"
              >
                {phrase}
              </button>
            ))}
          </div>
        </div>
        <textarea
          id="fancy-input"
          rows={2}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type or paste any phrase..."
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-base dark:border-slate-700 dark:bg-[#0b0d14]"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {(['All', 'Sans & Bold', 'Serif & Script', 'Decorative'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setStyleCat(cat)}
              className={cn(
                'rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors',
                styleCat === cat
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-[#0b0d14] dark:text-slate-300'
              )}
            >
              {cat}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={copyAllStyles}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-indigo-400 dark:border-slate-700 dark:text-slate-200"
        >
          {copiedKey === 'all-styles' ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
          {copiedKey === 'all-styles' ? 'Copied All!' : 'Copy All Shown'}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {visibleStyles.map((style) => {
          const out = style.transform(input || 'ShareTara Studio');
          const copied = copiedKey === style.id;
          return (
            <div
              key={style.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3.5 dark:border-slate-800"
            >
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-slate-500">{style.name}</p>
                <p className="mt-1 truncate text-base text-slate-900 dark:text-white">{out}</p>
              </div>
              <button
                type="button"
                onClick={() => copy(out, style.id)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// 28. INSTAGRAM BIO MAKER
const BIO_TEMPLATES = [
  {
    label: 'Creator',
    text: '✨ Visual storyteller & digital creator\n📍 Toronto · Exploring design & coffee\n👇 Free templates & guides below',
  },
  {
    label: 'Small Business',
    text: '🌿 Handcrafted stationery & seasonal cards\n📦 Shipping across US, CA, UK & AU\n🛍️ Shop the winter collection ↓',
  },
  {
    label: 'Minimalist',
    text: 'Product designer · London\nBuilding thoughtful web tools\nhello@example.com',
  },
  {
    label: 'Photographer',
    text: '📸 Portrait & wedding photographer\n✈️ Available in Sydney & Melbourne\n💌 Bookings open for 2027',
  },
];

export function InstagramBioTool() {
  const [name, setName] = useState('ShareTara Studio');
  const [handle, setHandle] = useState('sharetara.studio');
  const [bio, setBio] = useState(BIO_TEMPLATES[0].text);
  const [website, setWebsite] = useState('sharetara.pdftara.com');
  const { copiedKey, copy } = useCopyFeedback();

  const charCount = Array.from(bio).length;
  const overLimit = charCount > 150;

  return (
    <div className="grid grid-cols-1 gap-6 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm lg:grid-cols-12 dark:border-slate-800 dark:bg-[#131622]">
      <div className="space-y-4 lg:col-span-7">
        <div className="flex flex-wrap gap-1.5">
          {BIO_TEMPLATES.map((tpl) => (
            <button
              key={tpl.label}
              type="button"
              onClick={() => setBio(tpl.text)}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium hover:border-indigo-400 dark:border-slate-700"
            >
              {tpl.label} Preset
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs">
          <label className="space-y-1">
            <span className="font-medium text-slate-600 dark:text-slate-400">Display Name</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-[#0b0d14]"
            />
          </label>
          <label className="space-y-1">
            <span className="font-medium text-slate-600 dark:text-slate-400">Handle</span>
            <input
              type="text"
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-[#0b0d14]"
            />
          </label>
        </div>

        <div>
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-700 dark:text-slate-300">Bio Text</span>
            <span className={cn('font-mono tabular-nums', overLimit ? 'text-rose-600 font-semibold' : 'text-slate-500')}>
              {charCount} / 150 chars
            </span>
          </div>
          <textarea
            rows={5}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-[#0b0d14]"
          />
        </div>

        <div className="flex flex-wrap gap-1.5 text-xs">
          {['✨', '📍', '👇', '💌', '🌿', '📸', '·', '—', '→'].map((sym) => (
            <button
              key={sym}
              type="button"
              onClick={() => setBio((prev) => prev + sym)}
              className="rounded border border-slate-200 px-2.5 py-1 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              <Plus className="inline h-3 w-3 mr-0.5" />
              {sym}
            </button>
          ))}
        </div>

        <label className="block space-y-1 text-xs">
          <span className="font-medium text-slate-600 dark:text-slate-400">Website Link Preview</span>
          <input
            type="text"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-[#0b0d14]"
          />
        </label>

        <button
          type="button"
          onClick={() => copy(bio, 'bio')}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          {copiedKey === 'bio' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {copiedKey === 'bio' ? 'Copied Bio!' : 'Copy Bio With Line Breaks'}
        </button>
      </div>

      {/* Mobile Profile Preview */}
      <div className="flex items-center justify-center rounded-xl bg-slate-100 p-4 lg:col-span-5 dark:bg-[#0b0d14]">
        <div className="w-full max-w-[340px] rounded-2xl border border-slate-200 bg-white p-5 shadow-md dark:border-slate-800 dark:bg-[#131622]">
          <p className="text-xs font-bold text-slate-900 dark:text-white">@{handle}</p>
          <div className="mt-4 flex items-center gap-5">
            <div className="h-16 w-16 shrink-0 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-lg">
              {name.slice(0, 2).toUpperCase()}
            </div>
            <div className="grid grid-cols-3 gap-3 text-center text-xs tabular-nums flex-1">
              <div>
                <p className="font-bold">142</p>
                <p className="text-slate-500">posts</p>
              </div>
              <div>
                <p className="font-bold">4.8K</p>
                <p className="text-slate-500">followers</p>
              </div>
              <div>
                <p className="font-bold">310</p>
                <p className="text-slate-500">following</p>
              </div>
            </div>
          </div>
          <div className="mt-4 space-y-1 text-xs">
            <p className="font-semibold text-slate-900 dark:text-white">{name}</p>
            <p className="whitespace-pre-wrap leading-relaxed text-slate-700 dark:text-slate-300">
              {bio}
            </p>
            {website && (
              <p className="font-medium text-indigo-600 dark:text-indigo-400">{website}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// 29. DISCORD TIMESTAMP BUILDER
export function DiscordTimestampTool() {
  const [dateTimeLocal, setDateTimeLocal] = useState('2027-01-01T12:00');
  const [nowMs, setNowMs] = useState<number | null>(null);
  const { copiedKey, copy } = useCopyFeedback();

  useEffect(() => {
    const d = new Date(Date.now() + 3600 * 1000);
    const pad = (n: number) => String(n).padStart(2, '0');
    const localDefault = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
    Promise.resolve().then(() => {
      setDateTimeLocal(localDefault);
      setNowMs(Date.now());
    });
    const id = setInterval(() => setNowMs(Date.now()), 30000);
    return () => clearInterval(id);
  }, []);

  const targetDate = useMemo(() => {
    const parsed = new Date(dateTimeLocal);
    return Number.isNaN(parsed.getTime()) ? new Date(0) : parsed;
  }, [dateTimeLocal]);

  const unix = Math.floor(targetDate.getTime() / 1000);

  const relativePreview = useMemo(() => {
    if (nowMs === null) return 'in 1 hour';
    const diffSec = Math.round((targetDate.getTime() - nowMs) / 1000);
    const abs = Math.abs(diffSec);
    const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
    if (abs < 60) return rtf.format(diffSec, 'second');
    if (abs < 3600) return rtf.format(Math.round(diffSec / 60), 'minute');
    if (abs < 86400) return rtf.format(Math.round(diffSec / 3600), 'hour');
    return rtf.format(Math.round(diffSec / 86400), 'day');
  }, [targetDate, nowMs]);

  const formats = [
    {
      flag: 't',
      name: 'Short Time',
      preview:
        nowMs === null
          ? '12:00 PM'
          : targetDate.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
    },
    {
      flag: 'T',
      name: 'Long Time',
      preview: nowMs === null ? '12:00:00 PM' : targetDate.toLocaleTimeString('en-US'),
    },
    {
      flag: 'd',
      name: 'Short Date',
      preview: nowMs === null ? '1/1/2027' : targetDate.toLocaleDateString('en-US'),
    },
    {
      flag: 'D',
      name: 'Long Date',
      preview:
        nowMs === null
          ? 'January 1, 2027'
          : targetDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
    },
    {
      flag: 'f',
      name: 'Short Date/Time',
      preview:
        nowMs === null
          ? 'January 1, 2027 at 12:00 PM'
          : targetDate.toLocaleString('en-US', { month: 'long', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' }),
    },
    {
      flag: 'F',
      name: 'Full Date/Time',
      preview:
        nowMs === null
          ? 'Friday, January 1, 2027 at 12:00 PM'
          : targetDate.toLocaleString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' }),
    },
    { flag: 'R', name: 'Relative Countdown', preview: relativePreview },
  ];

  const applyOffset = (minutes: number) => {
    const d = new Date(Date.now() + minutes * 60 * 1000);
    const pad = (n: number) => String(n).padStart(2, '0');
    setDateTimeLocal(
      `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
    );
  };

  return (
    <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-[#131622]">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <label className="space-y-1.5 text-xs">
          <span className="font-semibold text-slate-700 dark:text-slate-300">
            Select Date & Local Time
          </span>
          <input
            type="datetime-local"
            value={dateTimeLocal}
            onChange={(e) => setDateTimeLocal(e.target.value)}
            className="block rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-[#0b0d14]"
          />
        </label>

        <div className="flex flex-wrap gap-1.5 text-xs">
          <button type="button" onClick={() => applyOffset(0)} className="rounded-lg border border-slate-200 px-3 py-2 hover:border-indigo-400 dark:border-slate-700">Now</button>
          <button type="button" onClick={() => applyOffset(60)} className="rounded-lg border border-slate-200 px-3 py-2 hover:border-indigo-400 dark:border-slate-700">+1 Hour</button>
          <button type="button" onClick={() => applyOffset(24 * 60)} className="rounded-lg border border-slate-200 px-3 py-2 hover:border-indigo-400 dark:border-slate-700">+24 Hours</button>
          <button type="button" onClick={() => applyOffset(7 * 24 * 60)} className="rounded-lg border border-slate-200 px-3 py-2 hover:border-indigo-400 dark:border-slate-700">+1 Week</button>
        </div>
      </div>

      <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
        {formats.map((f) => {
          const code = `<t:${unix}:${f.flag}>`;
          return (
            <div key={f.flag} className="flex flex-col gap-2 p-3.5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-900 dark:text-white">{f.name}</p>
                <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">{f.preview}</p>
              </div>
              <div className="flex items-center gap-2">
                <code className="rounded-lg bg-slate-100 px-2.5 py-1.5 font-mono text-xs text-slate-800 dark:bg-[#0b0d14] dark:text-indigo-300">
                  {code}
                </code>
                <button
                  type="button"
                  onClick={() => copy(code, f.flag)}
                  className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
                >
                  {copiedKey === f.flag ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedKey === f.flag ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// 30. LINKEDIN POST FORMATTER
export function LinkedinFormatterTool() {
  const [text, setText] = useState(
    'Most teams underestimate how much clarity matters in a 3-line hook.\n\nHere are three habits we adopted this quarter:\n• Lead with the concrete outcome first\n• Keep paragraphs under two sentences\n• End with a specific question for readers'
  );
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const { copiedKey, copy } = useCopyFeedback();

  const applyStyleToSelection = (styleId: string) => {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    if (start === end) return;
    const selected = text.slice(start, end);
    const transformed = transformByStyleId(selected, styleId);
    setText(text.slice(0, start) + transformed + text.slice(end));
  };

  const foldPreview = text.slice(0, 210);
  const hasMore = text.length > 210;

  return (
    <div className="grid grid-cols-1 gap-6 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm lg:grid-cols-12 dark:border-slate-800 dark:bg-[#131622]">
      <div className="space-y-3 lg:col-span-7">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-medium text-slate-500 mr-1">Highlight text & apply:</span>
          {[
            { id: 'sans-bold', label: 'Bold' },
            { id: 'sans-italic', label: 'Italic' },
            { id: 'sans-bi', label: 'Bold Italic' },
            { id: 'mono', label: 'Monospace' },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => applyStyleToSelection(btn.id)}
              className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold hover:border-indigo-400 dark:border-slate-700"
            >
              {btn.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setText((t) => `${t}\n• `)}
            className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium hover:border-indigo-400 dark:border-slate-700"
          >
            + Bullet
          </button>
        </div>

        <textarea
          ref={textareaRef}
          rows={9}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm leading-relaxed dark:border-slate-700 dark:bg-[#0b0d14]"
        />

        <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
          <span>{text.length} / 3,000 characters</span>
          <button
            type="button"
            onClick={() => copy(text, 'li')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            {copiedKey === 'li' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copiedKey === 'li' ? 'Copied Post!' : 'Copy LinkedIn Post'}
          </button>
        </div>
      </div>

      <div className="rounded-xl bg-slate-100 p-4 lg:col-span-5 dark:bg-[#0b0d14]">
        <p className="mb-2 text-xs font-semibold text-slate-500">Feed Fold Preview (~210 chars)</p>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-[#131622]">
          <div className="flex items-center gap-2.5 mb-3">
            <div className="h-9 w-9 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-bold">
              ST
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900 dark:text-white">Your Name</p>
              <p className="text-[11px] text-slate-500">1h · Edited</p>
            </div>
          </div>
          <p className="whitespace-pre-wrap text-xs leading-relaxed text-slate-800 dark:text-slate-200">
            {foldPreview}
            {hasMore && <span className="font-semibold text-slate-500">...see more</span>}
          </p>
        </div>
      </div>
    </div>
  );
}

// 31. X POST FORMATTER
export function XFormatterTool() {
  const [authorName, setAuthorName] = useState('ShareTara Studio');
  const [authorHandle, setAuthorHandle] = useState('sharetara');
  const [draft, setDraft] = useState(
    'We rebuilt our seasonal card studio so everything runs directly inside your browser—no photo uploads, no watermarks, and instant PDF or GIF exports. You can now design animated New Year 2027 cards with tap-to-open reveals, custom typography, and QR event invitations right from your phone or laptop.'
  );
  const [splitThreads, setSplitThreads] = useState(true);
  const [addNumbering, setAddNumbering] = useState(true);
  const { copiedKey, copy } = useCopyFeedback();

  const countXChars = (str: string) => {
    const urlRegex = /https?:\/\/\S+/g;
    const withoutUrls = str.replace(urlRegex, 'X'.repeat(23));
    return Array.from(withoutUrls).length;
  };

  const posts = useMemo(() => {
    if (!splitThreads) return [draft];
    const words = draft.split(/\s+/).filter(Boolean);
    const chunks: string[] = [];
    let current = '';
    const limit = addNumbering ? 270 : 280;
    for (const w of words) {
      const candidate = current ? `${current} ${w}` : w;
      if (countXChars(candidate) > limit && current) {
        chunks.push(current);
        current = w;
      } else {
        current = candidate;
      }
    }
    if (current) chunks.push(current);
    if (chunks.length === 0) return [''];
    if (addNumbering && chunks.length > 1) {
      return chunks.map((c, idx) => `${c} (${idx + 1}/${chunks.length})`);
    }
    return chunks;
  }, [draft, splitThreads, addNumbering]);

  return (
    <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-[#131622]">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
        <label className="space-y-1">
          <span className="font-medium text-slate-600 dark:text-slate-400">Display Name</span>
          <input
            type="text"
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-[#0b0d14]"
          />
        </label>
        <label className="space-y-1">
          <span className="font-medium text-slate-600 dark:text-slate-400">@Handle</span>
          <input
            type="text"
            value={authorHandle}
            onChange={(e) => setAuthorHandle(e.target.value.replace(/^@/, ''))}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-[#0b0d14]"
          />
        </label>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={splitThreads}
              onChange={(e) => setSplitThreads(e.target.checked)}
              className="rounded accent-indigo-600"
            />
            Auto-split into 280-char thread
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={addNumbering}
              onChange={(e) => setAddNumbering(e.target.checked)}
              className="rounded accent-indigo-600"
            />
            Add (1/N) numbering
          </label>
        </div>
        <span className="text-xs font-mono text-slate-500 tabular-nums">
          Total: {countXChars(draft)} chars · {posts.length} post{posts.length === 1 ? '' : 's'}
        </span>
      </div>

      <textarea
        rows={5}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        placeholder="Write your X post or long thread draft..."
        className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm dark:border-slate-700 dark:bg-[#0b0d14]"
      />

      {/* Thread Card Preview */}
      <div className="space-y-0 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#0b0d14]">
        {posts.map((post, idx) => {
          const len = countXChars(post);
          const hasNext = idx < posts.length - 1;
          return (
            <div key={idx} className="relative flex gap-3 pb-4 last:pb-0">
              <div className="flex flex-col items-center">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                  {authorName.slice(0, 2).toUpperCase() || 'ST'}
                </div>
                {hasNext && <div className="mt-1.5 w-0.5 flex-1 bg-slate-300 dark:bg-slate-700" />}
              </div>
              <div className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-[#131622]">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 truncate text-xs">
                    <span className="font-bold text-slate-900 dark:text-white">{authorName || 'Your Name'}</span>
                    <span className="text-slate-500">@{authorHandle || 'handle'}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => copy(post, `x-${idx}`)}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-indigo-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-indigo-700"
                  >
                    {copiedKey === `x-${idx}` ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    {copiedKey === `x-${idx}` ? 'Copied' : `Copy #${idx + 1}`}
                  </button>
                </div>
                <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-800 dark:text-slate-100">
                  {post}
                </p>
                <p className={cn('mt-2 text-[11px] font-mono tabular-nums', len > 280 ? 'text-rose-600' : 'text-slate-500')}>
                  {len} / 280 characters
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// 32. INVISIBLE TEXT GENERATOR
const INVISIBLE_CHARS = [
  { id: 'braille', name: 'Braille Pattern Blank (Instagram Line Breaks)', code: 'U+2800', char: '\u2800' },
  { id: 'hangul', name: 'Hangul Filler (Blank Names & Messages)', code: 'U+3164', char: '\u3164' },
  { id: 'zwsp', name: 'Zero-Width Space (Word Break Hint)', code: 'U+200B', char: '\u200B' },
  { id: 'wj', name: 'Word Joiner (No-Break Invisible)', code: 'U+2060', char: '\u2060' },
];

export function InvisibleTextTool() {
  const [selectedId, setSelectedId] = useState('braille');
  const [repeat, setRepeat] = useState(1);
  const [testValue, setTestValue] = useState('');
  const { copiedKey, copy } = useCopyFeedback();

  const current = INVISIBLE_CHARS.find((c) => c.id === selectedId) ?? INVISIBLE_CHARS[0];
  const output = current.char.repeat(Math.max(1, Math.min(100, repeat)));

  return (
    <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-[#131622]">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {INVISIBLE_CHARS.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setSelectedId(c.id)}
            className={cn(
              'rounded-xl border p-3.5 text-left transition-colors',
              selectedId === c.id
                ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/30'
                : 'border-slate-200 dark:border-slate-800'
            )}
          >
            <p className="text-xs font-semibold text-slate-900 dark:text-white">{c.name}</p>
            <p className="mt-1 font-mono text-[11px] text-slate-500">{c.code}</p>
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-2 text-xs font-medium">
          <span>Count:</span>
          <input
            type="number"
            min={1}
            max={100}
            value={repeat}
            onChange={(e) => setRepeat(Number(e.target.value) || 1)}
            className="w-20 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-sm dark:border-slate-700 dark:bg-[#0b0d14]"
          />
        </label>
        <button
          type="button"
          onClick={() => copy(output, 'inv')}
          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
        >
          {copiedKey === 'inv' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {copiedKey === 'inv' ? 'Copied Invisible Text!' : `Copy ${repeat}× ${current.code}`}
        </button>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-slate-600 dark:text-slate-400">
            Test Box (paste here to verify)
          </span>
          <span className="font-mono text-slate-500 tabular-nums">
            Length: {Array.from(testValue).length} chars
          </span>
        </div>
        <input
          type="text"
          value={testValue}
          onChange={(e) => setTestValue(e.target.value)}
          placeholder="Paste copied invisible text here..."
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-[#0b0d14]"
        />
      </div>
    </div>
  );
}

// 33. SYMBOL COPY AND PASTE
const SYMBOLS_LIST: { sym: string; name: string; cat: string }[] = [
  { sym: '★', name: 'black star', cat: 'Stars' },
  { sym: '☆', name: 'white star', cat: 'Stars' },
  { sym: '✦', name: 'four point star', cat: 'Stars' },
  { sym: '✧', name: 'outline four star', cat: 'Stars' },
  { sym: '✶', name: 'six pointed star', cat: 'Stars' },
  { sym: '→', name: 'right arrow', cat: 'Arrows' },
  { sym: '←', name: 'left arrow', cat: 'Arrows' },
  { sym: '↑', name: 'up arrow', cat: 'Arrows' },
  { sym: '↓', name: 'down arrow', cat: 'Arrows' },
  { sym: '↗', name: 'north east arrow', cat: 'Arrows' },
  { sym: '↔', name: 'left right arrow', cat: 'Arrows' },
  { sym: '➔', name: 'heavy right arrow', cat: 'Arrows' },
  { sym: '✓', name: 'checkmark', cat: 'Checks' },
  { sym: '✔', name: 'heavy checkmark', cat: 'Checks' },
  { sym: '✕', name: 'multiply cross', cat: 'Checks' },
  { sym: '✗', name: 'ballot x', cat: 'Checks' },
  { sym: '•', name: 'bullet dot', cat: 'Typography' },
  { sym: '·', name: 'middle dot', cat: 'Typography' },
  { sym: '—', name: 'em dash', cat: 'Typography' },
  { sym: '–', name: 'en dash', cat: 'Typography' },
  { sym: '§', name: 'section sign', cat: 'Typography' },
  { sym: '©', name: 'copyright', cat: 'Typography' },
  { sym: '®', name: 'registered', cat: 'Typography' },
  { sym: '™', name: 'trademark', cat: 'Typography' },
  { sym: '£', name: 'british pound sterling', cat: 'Currency' },
  { sym: '€', name: 'euro', cat: 'Currency' },
  { sym: '$', name: 'dollar', cat: 'Currency' },
  { sym: '¥', name: 'yen', cat: 'Currency' },
  { sym: '¢', name: 'cent', cat: 'Currency' },
  { sym: '±', name: 'plus minus', cat: 'Math' },
  { sym: '×', name: 'multiplication', cat: 'Math' },
  { sym: '÷', name: 'division', cat: 'Math' },
  { sym: '≈', name: 'approximately equal', cat: 'Math' },
  { sym: '≠', name: 'not equal', cat: 'Math' },
  { sym: '°', name: 'degree celsius fahrenheit', cat: 'Math' },
  { sym: '∞', name: 'infinity', cat: 'Math' },
  { sym: '──────────', name: 'thin divider line', cat: 'Dividers' },
  { sym: '━━━━━━━━━━', name: 'bold divider line', cat: 'Dividers' },
  { sym: '─── ✦ ───', name: 'star divider', cat: 'Dividers' },
];

export function SymbolCopyTool() {
  const [search, setSearch] = useState('');
  const [cat, setCat] = useState('All');
  const { copiedKey, copy } = useCopyFeedback();

  const cats = ['All', 'Stars', 'Arrows', 'Checks', 'Typography', 'Currency', 'Math', 'Dividers'];
  const items = SYMBOLS_LIST.filter(
    (s) =>
      (cat === 'All' || s.cat === cat) &&
      (!search.trim() || s.name.includes(search.toLowerCase()) || s.sym.includes(search))
  );

  return (
    <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-[#131622]">
      <div className="relative">
        <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search symbols (e.g. arrow, pound, dash, star, degree)..."
          className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm dark:border-slate-700 dark:bg-[#0b0d14]"
        />
      </div>

      <div className="flex flex-wrap gap-1.5">
        {cats.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={cn(
              'rounded-lg px-3 py-1.5 text-xs font-medium',
              cat === c
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 text-slate-700 dark:bg-[#0b0d14] dark:text-slate-300'
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5 md:grid-cols-6">
        {items.map((item) => {
          const copied = copiedKey === item.sym;
          return (
            <button
              key={item.sym + item.name}
              type="button"
              onClick={() => copy(item.sym, item.sym)}
              className="flex flex-col items-center justify-center gap-1 rounded-xl border border-slate-200 p-3 hover:border-indigo-400 hover:bg-indigo-50/40 dark:border-slate-800 dark:hover:bg-indigo-950/20"
            >
              <span className="text-lg font-medium text-slate-900 dark:text-white">{item.sym}</span>
              <span className="truncate w-full text-center text-[10px] text-slate-500">
                {copied ? 'Copied!' : item.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
