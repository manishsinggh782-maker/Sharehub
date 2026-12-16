'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Brush,
  Check,
  Copy,
  Download,
  Eraser,
  Lock,
  PaintBucket,
  Plus,
  RefreshCw,
  RotateCcw,
  Star,
  Trash2,
  Undo2,
  Unlock,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// 34. RANDOM BIRTHDAY GENERATOR
function getZodiac(month: number, day: number): string {
  const signs = [
    ['Capricorn', 19],
    ['Aquarius', 18],
    ['Pisces', 20],
    ['Aries', 19],
    ['Taurus', 20],
    ['Gemini', 20],
    ['Cancer', 22],
    ['Leo', 22],
    ['Virgo', 22],
    ['Libra', 22],
    ['Scorpio', 21],
    ['Sagittarius', 21],
    ['Capricorn', 31],
  ] as const;
  return day <= signs[month][1] ? signs[month][0] : signs[month + 1][0];
}

interface GeneratedBirthday {
  iso: string;
  us: string;
  intl: string;
  weekday: string;
  age: number;
  zodiac: string;
}

function createBirthdayBatch(loVal: number, hiVal: number, count: number, seed?: number): GeneratedBirthday[] {
  const lo = Math.min(loVal, hiVal);
  const hi = Math.max(loVal, hiVal);
  const rows: GeneratedBirthday[] = [];
  const refYear = 2026;
  const rand = (i: number) => {
    if (seed === undefined) return Math.random();
    const x = Math.sin(seed * 97 + i * 31) * 10000;
    return x - Math.floor(x);
  };

  for (let i = 0; i < Math.min(25, Math.max(1, count)); i++) {
    const year = lo + Math.floor(rand(i * 3 + 1) * (hi - lo + 1));
    const month = Math.floor(rand(i * 3 + 2) * 12);
    const maxDay = new Date(year, month + 1, 0).getDate();
    const day = 1 + Math.floor(rand(i * 3 + 3) * maxDay);
    const d = new Date(year, month, day);
    const age = refYear - year;

    const pad = (n: number) => String(n).padStart(2, '0');
    rows.push({
      iso: `${year}-${pad(month + 1)}-${pad(day)}`,
      us: `${pad(month + 1)}/${pad(day)}/${year}`,
      intl: `${pad(day)}/${pad(month + 1)}/${year}`,
      weekday: d.toLocaleDateString('en-US', { weekday: 'long' }),
      age,
      zodiac: getZodiac(month, day),
    });
  }
  return rows;
}

export function RandomBirthdayTool() {
  const [minYear, setMinYear] = useState(1975);
  const [maxYear, setMaxYear] = useState(2008);
  const [count, setCount] = useState(6);
  const [results, setResults] = useState<GeneratedBirthday[]>(() => createBirthdayBatch(1975, 2008, 6, 1));
  const [copied, setCopied] = useState(false);

  const generate = useCallback(
    (lo = minYear, hi = maxYear, n = count) => {
      setResults(createBirthdayBatch(lo, hi, n));
    },
    [minYear, maxYear, count]
  );

  const copyJson = async () => {
    await navigator.clipboard.writeText(JSON.stringify(results, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-[#131622]">
      <div className="flex flex-wrap items-end gap-3 text-xs">
        <label className="space-y-1">
          <span className="font-medium text-slate-600 dark:text-slate-400">Min Year</span>
          <input
            type="number"
            min={1800}
            max={2100}
            value={minYear}
            onChange={(e) => setMinYear(Number(e.target.value) || 1970)}
            className="block w-28 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-[#0b0d14]"
          />
        </label>
        <label className="space-y-1">
          <span className="font-medium text-slate-600 dark:text-slate-400">Max Year</span>
          <input
            type="number"
            min={1800}
            max={2150}
            value={maxYear}
            onChange={(e) => setMaxYear(Number(e.target.value) || 2010)}
            className="block w-28 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-[#0b0d14]"
          />
        </label>
        <label className="space-y-1">
          <span className="font-medium text-slate-600 dark:text-slate-400">Count</span>
          <input
            type="number"
            min={1}
            max={25}
            value={count}
            onChange={(e) => setCount(Number(e.target.value) || 5)}
            className="block w-20 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-[#0b0d14]"
          />
        </label>

        <button
          type="button"
          onClick={() => generate()}
          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Generate Birthdays
        </button>

        <button
          type="button"
          onClick={copyJson}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium hover:border-indigo-400 dark:border-slate-700"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? 'Copied JSON' : 'Copy JSON'}
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 text-slate-600 dark:bg-[#0b0d14] dark:text-slate-400">
            <tr>
              <th className="px-3.5 py-2.5 font-semibold">ISO Date</th>
              <th className="px-3.5 py-2.5 font-semibold">US (MM/DD/YYYY)</th>
              <th className="px-3.5 py-2.5 font-semibold">UK/AU (DD/MM/YYYY)</th>
              <th className="px-3.5 py-2.5 font-semibold">Born On</th>
              <th className="px-3.5 py-2.5 font-semibold">Age</th>
              <th className="px-3.5 py-2.5 font-semibold">Zodiac</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 tabular-nums dark:divide-slate-800">
            {results.map((r, idx) => (
              <tr key={idx} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                <td className="px-3.5 py-2.5 font-mono font-medium">{r.iso}</td>
                <td className="px-3.5 py-2.5 font-mono">{r.us}</td>
                <td className="px-3.5 py-2.5 font-mono">{r.intl}</td>
                <td className="px-3.5 py-2.5">{r.weekday}</td>
                <td className="px-3.5 py-2.5 font-semibold">{r.age} yrs</td>
                <td className="px-3.5 py-2.5">{r.zodiac}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// 35. HEIGHT COMPARISON CHART
interface HeightPerson {
  id: string;
  name: string;
  cm: number;
  color: string;
}

function cmToFeetInches(cm: number): string {
  const totalInches = Math.round(cm / 2.54);
  const ft = Math.floor(totalInches / 12);
  const inch = totalInches % 12;
  return `${ft}'${inch}"`;
}

export function HeightComparisonTool() {
  const [people, setPeople] = useState<HeightPerson[]>([
    { id: '1', name: 'Alex', cm: 183, color: '#4f46e5' },
    { id: '2', name: 'Claire', cm: 165, color: '#7c3aed' },
    { id: '3', name: 'Sam', cm: 174, color: '#2563eb' },
  ]);

  const maxCm = Math.max(200, ...people.map((p) => p.cm + 15));

  const addPerson = () => {
    if (people.length >= 6) return;
    const palette = ['#0d9488', '#e11d48', '#d97706', '#4f46e5'];
    setPeople((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        name: `Person ${prev.length + 1}`,
        cm: 170,
        color: palette[prev.length % palette.length],
      },
    ]);
  };

  const downloadPng = () => {
    const w = 1100;
    const h = 620;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);

    const floorY = 530;
    const topPad = 60;
    const chartH = floorY - topPad;

    // Horizontal grid lines
    ctx.strokeStyle = '#e2e8f0';
    ctx.fillStyle = '#64748b';
    ctx.font = '13px monospace';
    for (let cm = 0; cm <= maxCm; cm += 25) {
      const y = floorY - (cm / maxCm) * chartH;
      ctx.beginPath();
      ctx.moveTo(75, y);
      ctx.lineTo(w - 30, y);
      ctx.stroke();
      ctx.fillText(`${cm}cm`, 16, y + 4);
    }

    const slotW = (w - 110) / people.length;
    people.forEach((p, idx) => {
      const pxHeight = (p.cm / maxCm) * chartH;
      const cx = 90 + idx * slotW + slotW / 2;
      const bodyW = Math.min(72, slotW * 0.45);
      const headR = Math.max(14, pxHeight * 0.085);
      const topY = floorY - pxHeight;

      ctx.fillStyle = p.color;
      // Head
      ctx.beginPath();
      ctx.arc(cx, topY + headR, headR, 0, Math.PI * 2);
      ctx.fill();
      // Torso + legs rounded silhouette
      const torsoY = topY + headR * 2 + 4;
      const torsoH = floorY - torsoY;
      ctx.beginPath();
      ctx.roundRect(cx - bodyW / 2, torsoY, bodyW, torsoH, [16, 16, 4, 4]);
      ctx.fill();

      // Label
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 16px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(p.name, cx, floorY + 26);
      ctx.fillStyle = '#475569';
      ctx.font = '13px monospace';
      ctx.fillText(`${p.cm} cm (${cmToFeetInches(p.cm)})`, cx, floorY + 46);
    });

    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = 'sharetara-height-comparison.png';
    a.click();
  };

  return (
    <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-[#131622]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            disabled={people.length >= 6}
            onClick={addPerson}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-40"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Person ({people.length}/6)
          </button>
          <button
            type="button"
            onClick={downloadPng}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold hover:border-indigo-400 dark:border-slate-700"
          >
            <Download className="h-3.5 w-3.5" />
            Download Chart PNG
          </button>
        </div>
        {people.length >= 2 && (
          <span className="text-xs font-mono text-slate-500 tabular-nums">
            Max difference: {Math.max(...people.map((p) => p.cm)) - Math.min(...people.map((p) => p.cm))} cm
          </span>
        )}
      </div>

      {/* Controls Row */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {people.map((p) => (
          <div
            key={p.id}
            className="flex flex-col gap-2 rounded-xl border border-slate-200 p-3 dark:border-slate-800"
          >
            <div className="flex items-center justify-between gap-2">
              <input
                type="text"
                value={p.name}
                onChange={(e) =>
                  setPeople((prev) =>
                    prev.map((x) => (x.id === p.id ? { ...x, name: e.target.value } : x))
                  )
                }
                className="w-full rounded border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-semibold dark:border-slate-700 dark:bg-[#0b0d14]"
              />
              <input
                type="color"
                value={p.color}
                onChange={(e) =>
                  setPeople((prev) =>
                    prev.map((x) => (x.id === p.id ? { ...x, color: e.target.value } : x))
                  )
                }
                className="h-7 w-9 cursor-pointer rounded border border-slate-200 dark:border-slate-700"
              />
              {people.length > 1 && (
                <button
                  type="button"
                  aria-label="Remove person"
                  onClick={() => setPeople((prev) => prev.filter((x) => x.id !== p.id))}
                  className="p-1 text-slate-400 hover:text-rose-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            <div className="flex items-center justify-between text-xs font-mono tabular-nums">
              <span>{p.cm} cm</span>
              <span className="text-indigo-600 dark:text-indigo-400">{cmToFeetInches(p.cm)}</span>
            </div>
            <input
              type="range"
              min={60}
              max={240}
              value={p.cm}
              onChange={(e) =>
                setPeople((prev) =>
                  prev.map((x) => (x.id === p.id ? { ...x, cm: Number(e.target.value) } : x))
                )
              }
              className="w-full accent-indigo-600"
            />
          </div>
        ))}
      </div>

      {/* Visual Ruler & Scaled Silhouettes */}
      <div className="relative h-[360px] rounded-xl border border-slate-200 bg-slate-50 px-12 pb-12 pt-6 dark:border-slate-800 dark:bg-[#0b0d14]">
        {/* Horizontal Rule Ticks */}
        {[50, 100, 150, 200].map((cm) => {
          if (cm > maxCm) return null;
          const bottomPct = (cm / maxCm) * 100;
          return (
            <div
              key={cm}
              style={{ bottom: `calc(${bottomPct}% * 0.82 + 44px)` }}
              className="pointer-events-none absolute inset-x-0 flex items-center border-t border-dashed border-slate-300/80 dark:border-slate-700/80"
            >
              <span className="ml-2 -mt-4 text-[10px] font-mono text-slate-500 tabular-nums">
                {cm}cm
              </span>
            </div>
          );
        })}

        <div className="relative flex h-full items-end justify-around gap-3">
          {people.map((p) => {
            const pctHeight = Math.max(15, (p.cm / maxCm) * 100);
            return (
              <div key={p.id} className="flex h-full flex-col items-center justify-end">
                <div
                  style={{ height: `${pctHeight * 0.88}%` }}
                  className="flex flex-col items-center justify-end transition-all duration-150"
                >
                  <div
                    className="mb-1 aspect-square w-7 sm:w-9 rounded-full shrink-0"
                    style={{ backgroundColor: p.color }}
                  />
                  <div
                    className="w-11 sm:w-14 flex-1 rounded-t-2xl"
                    style={{ backgroundColor: p.color }}
                  />
                </div>
                <p className="mt-2 text-xs font-semibold text-slate-900 dark:text-white truncate max-w-[80px]">
                  {p.name}
                </p>
                <p className="text-[11px] font-mono text-slate-500 tabular-nums">
                  {p.cm}cm · {cmToFeetInches(p.cm)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// 36. GAMING NICKNAME GENERATOR
const NICKNAME_POOLS: Record<string, { pre: string[]; suf: string[] }> = {
  competitive: {
    pre: ['Apex', 'Strafe', 'Vortex', 'Cobalt', 'Zero', 'Krypt', 'Pulse', 'Nova', 'Swift', 'Phantom'],
    suf: ['Drift', 'Strike', 'Valkyrie', 'Edge', 'Rift', 'Clutch', 'Specter', 'Flux', 'Aim', 'Core'],
  },
  cozy: {
    pre: ['Mossy', 'Velvet', 'Cloud', 'Maple', 'Honey', 'Bramble', 'Sunny', 'Misty', 'Clover', 'Pebble'],
    suf: ['Teacup', 'Puffin', 'Fox', 'Birch', 'Acorn', 'Lantern', 'Sprout', 'Finch', 'Wren', 'Biscuit'],
  },
  scifi: {
    pre: ['Orbital', 'Ion', 'Quantum', 'Cyber', 'Nebula', 'Vector', 'Helios', 'Astro', 'Aether', 'Synth'],
    suf: ['Cipher', 'Relay', 'Matrix', 'Byte', 'Horizon', 'Beacon', 'Pulse', 'Node', 'Drive', 'Prime'],
  },
  fantasy: {
    pre: ['Shadow', 'Iron', 'Silver', 'Storm', 'Rune', 'Frost', 'Ashen', 'Elder', 'Dawn', 'Oakhaven'],
    suf: ['Warden', 'Blade', 'Seeker', 'Crown', 'Weaver', 'Falcon', 'Thorn', 'Knight', 'Crest', 'Vale'],
  },
};

function createNicknamesBatch(
  genre: 'competitive' | 'cozy' | 'scifi' | 'fantasy',
  seed: string,
  useUnderscore: boolean,
  addNumber: boolean,
  maxLen: number,
  deterministic = false
): string[] {
  const pool = NICKNAME_POOLS[genre];
  const cleanSeed = seed.replace(/[^a-zA-Z0-9]/g, '');
  const list: string[] = [];

  for (let i = 0; i < 12; i++) {
    const p = deterministic ? pool.pre[i % pool.pre.length] : pool.pre[Math.floor(Math.random() * pool.pre.length)];
    const s = deterministic
      ? pool.suf[(i * 3 + 2) % pool.suf.length]
      : pool.suf[Math.floor(Math.random() * pool.suf.length)];
    const num = addNumber
      ? deterministic
        ? String(10 + ((i * 17) % 89))
        : String(Math.floor(10 + Math.random() * 89))
      : '';
    const sep = useUnderscore ? '_' : '';
    let handle = cleanSeed
      ? i % 2 === 0
        ? `${cleanSeed}${sep}${s}${num}`
        : `${p}${sep}${cleanSeed}${num}`
      : `${p}${sep}${s}${num}`;
    if (handle.length > maxLen) handle = handle.slice(0, maxLen);
    list.push(handle);
  }
  return Array.from(new Set(list));
}

export function GamingNicknameTool() {
  const [genre, setGenre] = useState<'competitive' | 'cozy' | 'scifi' | 'fantasy'>('competitive');
  const [seed, setSeed] = useState('');
  const [useUnderscore, setUseUnderscore] = useState(false);
  const [addNumber, setAddNumber] = useState(false);
  const [maxLen, setMaxLen] = useState(16);
  const [names, setNames] = useState<string[]>(() =>
    createNicknamesBatch('competitive', '', false, false, 16, true)
  );
  const [favorites, setFavorites] = useState<string[]>([]);
  const [copiedName, setCopiedName] = useState<string | null>(null);

  const rollNames = useCallback(
    (
      nextGenre = genre,
      nextSeed = seed,
      nextUnderscore = useUnderscore,
      nextNum = addNumber,
      nextMax = maxLen
    ) => {
      setNames(createNicknamesBatch(nextGenre, nextSeed, nextUnderscore, nextNum, nextMax, false));
    },
    [genre, seed, useUnderscore, addNumber, maxLen]
  );

  const copyTag = async (tag: string) => {
    await navigator.clipboard.writeText(tag);
    setCopiedName(tag);
    setTimeout(() => setCopiedName(null), 1500);
  };

  return (
    <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-[#131622]">
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            { id: 'competitive', label: 'Competitive Esports' },
            { id: 'scifi', label: 'Sci-Fi & Cyber' },
            { id: 'fantasy', label: 'Fantasy RPG' },
            { id: 'cozy', label: 'Cozy & Casual' },
          ] as const
        ).map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => {
              setGenre(g.id);
              rollNames(g.id, seed, useUnderscore, addNumber, maxLen);
            }}
            className={cn(
              'rounded-lg px-3 py-1.5 text-xs font-medium',
              genre === g.id
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 text-slate-700 dark:bg-[#0b0d14] dark:text-slate-300'
            )}
          >
            {g.label}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3 text-xs">
        <input
          type="text"
          value={seed}
          onChange={(e) => {
            setSeed(e.target.value);
            rollNames(genre, e.target.value, useUnderscore, addNumber, maxLen);
          }}
          placeholder="Optional seed word (e.g. Alex)..."
          className="w-48 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-[#0b0d14]"
        />
        <label className="flex items-center gap-1.5">
          <input
            type="checkbox"
            checked={useUnderscore}
            onChange={(e) => {
              setUseUnderscore(e.target.checked);
              rollNames(genre, seed, e.target.checked, addNumber, maxLen);
            }}
            className="rounded accent-indigo-600"
          />
          Underscores
        </label>
        <label className="flex items-center gap-1.5">
          <input
            type="checkbox"
            checked={addNumber}
            onChange={(e) => {
              setAddNumber(e.target.checked);
              rollNames(genre, seed, useUnderscore, e.target.checked, maxLen);
            }}
            className="rounded accent-indigo-600"
          />
          Add Numbers
        </label>
        <label className="flex items-center gap-1.5">
          <span>Max {maxLen} chars</span>
          <input
            type="range"
            min={8}
            max={24}
            value={maxLen}
            onChange={(e) => {
              const v = Number(e.target.value);
              setMaxLen(v);
              rollNames(genre, seed, useUnderscore, addNumber, v);
            }}
            className="w-24 accent-indigo-600"
          />
        </label>
        <button
          type="button"
          onClick={() => rollNames()}
          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-700"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Roll Handles
        </button>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3">
        {names.map((n) => {
          const isFav = favorites.includes(n);
          return (
            <div
              key={n}
              className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 px-3.5 py-2.5 dark:border-slate-800"
            >
              <span className="truncate font-mono text-sm font-semibold text-slate-900 dark:text-white">
                {n}
              </span>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  aria-label="Favorite nickname"
                  onClick={() =>
                    setFavorites((prev) =>
                      prev.includes(n) ? prev.filter((x) => x !== n) : [...prev, n]
                    )
                  }
                  className="p-1 text-slate-400 hover:text-amber-500"
                >
                  <Star className={cn('h-3.5 w-3.5', isFav && 'fill-amber-400 text-amber-500')} />
                </button>
                <button
                  type="button"
                  onClick={() => copyTag(n)}
                  className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium hover:bg-indigo-600 hover:text-white dark:bg-[#0b0d14]"
                >
                  {copiedName === n ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {favorites.length > 0 && (
        <div className="border-t border-slate-200 pt-3 dark:border-slate-800">
          <p className="mb-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
            Shortlisted Favorites
          </p>
          <div className="flex flex-wrap gap-2">
            {favorites.map((fav) => (
              <button
                key={fav}
                type="button"
                onClick={() => copyTag(fav)}
                className="rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1 font-mono text-xs font-semibold text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950/60 dark:text-indigo-300"
              >
                {fav}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// 37. RANDOM OBJECT GENERATOR
const OBJECT_BANK: Record<string, string[]> = {
  Household: [
    'Brass Compass', 'Ceramic Teapot', 'Alarm Clock', 'Wooden Coat Hanger', 'Snow Globe',
    'Desk Lamp', 'Leather Journal', 'Velvet Cushion', 'Glass Terrarium', 'Candle Lantern',
    'Measuring Tape', 'Wool Blanket', 'Vintage Typewriter', 'Umbrella', 'Keyring',
  ],
  Nature: [
    'Pinecone', 'Sea Glass', 'Birch Leaf', 'Driftwood Branch', 'Acorn Cap',
    'River Pebble', 'Sunflower', 'Snowflake Crystal', 'Monarch Butterfly', 'Red Fox',
    'Oak Tree', 'Honeycomb', 'Sea Shell', 'Crescent Moon', 'Mossy Stone',
  ],
  Kitchen: [
    'Croissant', 'Cast Iron Skillet', 'French Press', 'Honey Dipper', 'Sourdough Loaf',
    'Lemon Wedge', 'Rolling Pin', 'Copper Kettle', 'Cinnamon Stick', 'Whisk',
    'Ceramic Mug', 'Apple Pie', 'Cheese Grater', 'Cutting Board', 'Olive Jar',
  ],
  Adventure: [
    'Folded Treasure Map', 'Pocket Watch', 'Canvas Backpack', 'Telescope', 'Hot Air Balloon',
    'Wooden Canoe', 'Binoculars', 'Bicycle Bell', 'Postcard Stamp', 'Lighthouse',
    'Rowboat Oar', 'Camping Mug', 'Paper Airplane', 'Train Ticket', 'Anchor',
  ],
};

export function RandomObjectTool() {
  const [cat, setCat] = useState<'All' | keyof typeof OBJECT_BANK>('All');
  const [count, setCount] = useState(3);
  const [items, setItems] = useState<{ label: string; category: string; locked: boolean }[]>(() =>
    Object.entries(OBJECT_BANK)
      .slice(0, 3)
      .map(([k, list]) => ({ label: list[0], category: k, locked: false }))
  );
  const [copied, setCopied] = useState(false);

  const roll = useCallback(
    (nextCat = cat, nextCount = count) => {
      const pool =
        nextCat === 'All'
          ? Object.entries(OBJECT_BANK).flatMap(([k, list]) => list.map((label) => ({ label, category: k })))
          : OBJECT_BANK[nextCat].map((label) => ({ label, category: nextCat }));

      setItems((prev) => {
        const kept = prev.filter((x) => x.locked).slice(0, nextCount);
        const usedLabels = new Set(kept.map((k) => k.label));
        const available = pool.filter((p) => !usedLabels.has(p.label));
        for (let i = available.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [available[i], available[j]] = [available[j], available[i]];
        }
        const needed = Math.max(0, nextCount - kept.length);
        const picked = available.slice(0, needed).map((p) => ({ ...p, locked: false }));
        return [...kept, ...picked];
      });
    },
    [cat, count]
  );

  return (
    <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-[#131622]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {(['All', 'Household', 'Nature', 'Kitchen', 'Adventure'] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => {
                setCat(c);
                roll(c, count);
              }}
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

        <div className="flex items-center gap-2 text-xs">
          <select
            value={count}
            onChange={(e) => {
              const v = Number(e.target.value);
              setCount(v);
              roll(cat, v);
            }}
            aria-label="Object count"
            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 dark:border-slate-700 dark:bg-[#0b0d14]"
          >
            {[1, 3, 6, 9].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? 'Object' : 'Objects'}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => roll()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-700"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Roll Objects
          </button>
          <button
            type="button"
            onClick={async () => {
              await navigator.clipboard.writeText(items.map((i) => i.label).join(', '));
              setCopied(true);
              setTimeout(() => setCopied(false), 1600);
            }}
            className="rounded-xl border border-slate-200 px-3 py-2 font-medium dark:border-slate-700"
          >
            {copied ? 'Copied!' : 'Copy List'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {items.map((item, idx) => (
          <div
            key={item.label + idx}
            className={cn(
              'flex items-center justify-between rounded-xl border p-4',
              item.locked
                ? 'border-indigo-500 bg-indigo-50/40 dark:bg-indigo-950/20'
                : 'border-slate-200 dark:border-slate-800'
            )}
          >
            <div>
              <p className="text-[11px] text-slate-500">{item.category}</p>
              <p className="mt-0.5 text-base font-semibold text-slate-900 dark:text-white">
                {item.label}
              </p>
            </div>
            <button
              type="button"
              title={item.locked ? 'Unlock item' : 'Keep item on next roll'}
              onClick={() =>
                setItems((prev) =>
                  prev.map((x, i) => (i === idx ? { ...x, locked: !x.locked } : x))
                )
              }
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {item.locked ? <Lock className="h-4 w-4 text-indigo-600" /> : <Unlock className="h-4 w-4" />}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// 38. WORD PUZZLE GAMES (5-LETTER GUESS + SCRAMBLE + WORD SEARCH)
const FIVE_LETTER_WORDS = [
  'CRISP', 'SPARK', 'FROST', 'MAPLE', 'BLOOM', 'CHIME', 'CRAFT', 'LIGHT', 'PEARL', 'STONE',
  'GLOBE', 'PARTY', 'TOAST', 'QUILL', 'CEDAR', 'BRISK', 'FLAME', 'DREAM', 'CROWN', 'SMILE',
];

const SCRAMBLE_WORDS = [
  { word: 'WINTER', hint: 'Cold snowy season in December' },
  { word: 'LANTERN', hint: 'Handheld or hanging light source' },
  { word: 'HARVEST', hint: 'Autumn gathering of crops' },
  { word: 'CARNIVAL', hint: 'Festive street celebration or fair' },
  { word: 'CONFETTI', hint: 'Colorful celebration paper pieces' },
  { word: 'POSTCARD', hint: 'Illustrated card mailed without an envelope' },
  { word: 'COMPASS', hint: 'Navigation tool pointing north' },
];

const SEARCH_WORDS = ['FROST', 'MAPLE', 'LIGHT', 'SPARK', 'CARD', 'STAR'];

function buildWordSearchGrid(): string[][] {
  const grid = Array.from({ length: 8 }, () => Array.from({ length: 8 }, () => ''));
  // Deterministic readable placement
  const placements = [
    { word: 'FROST', r: 0, c: 1, dr: 0, dc: 1 },
    { word: 'MAPLE', r: 2, c: 0, dr: 0, dc: 1 },
    { word: 'LIGHT', r: 4, c: 2, dr: 0, dc: 1 },
    { word: 'SPARK', r: 6, c: 1, dr: 0, dc: 1 },
    { word: 'CARD', r: 1, c: 7, dr: 1, dc: 0 },
    { word: 'STAR', r: 3, c: 6, dr: 1, dc: 0 },
  ];
  for (const p of placements) {
    for (let i = 0; i < p.word.length; i++) {
      grid[p.r + i * p.dr][p.c + i * p.dc] = p.word[i];
    }
  }
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (!grid[r][c]) {
        grid[r][c] = letters[(r * 7 + c * 11 + 3) % letters.length];
      }
    }
  }
  return grid;
}

export function WordPuzzleGamesTool() {
  const [mode, setMode] = useState<'guess' | 'scramble' | 'search'>('guess');

  // 5-Letter Guess state
  const [target, setTarget] = useState(() => FIVE_LETTER_WORDS[0]);
  const [guesses, setGuesses] = useState<string[]>([]);
  const [currentGuess, setCurrentGuess] = useState('');
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem('sharetara_word_streak') || '0');
      Promise.resolve().then(() => setStreak(saved));
    } catch {
      // ignore
    }
  }, []);

  const wonGuess = guesses.includes(target);
  const lostGuess = guesses.length >= 6 && !wonGuess;

  const submitGuess = useCallback(() => {
    if (wonGuess || lostGuess || currentGuess.length !== 5) return;
    const upper = currentGuess.toUpperCase();
    const next = [...guesses, upper];
    setGuesses(next);
    setCurrentGuess('');
    if (upper === target) {
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      localStorage.setItem('sharetara_word_streak', String(nextStreak));
    } else if (next.length >= 6) {
      setStreak(0);
      localStorage.setItem('sharetara_word_streak', '0');
    }
  }, [wonGuess, lostGuess, currentGuess, guesses, target, streak]);

  useEffect(() => {
    if (mode !== 'guess') return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT') return;
      if (e.key === 'Enter') submitGuess();
      else if (e.key === 'Backspace') setCurrentGuess((g) => g.slice(0, -1));
      else if (/^[a-zA-Z]$/.test(e.key) && currentGuess.length < 5 && !wonGuess && !lostGuess) {
        setCurrentGuess((g) => g + e.key.toUpperCase());
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mode, submitGuess, currentGuess.length, wonGuess, lostGuess]);

  const newGuessPuzzle = () => {
    const nextWord = FIVE_LETTER_WORDS[Math.floor(Math.random() * FIVE_LETTER_WORDS.length)];
    setTarget(nextWord);
    setGuesses([]);
    setCurrentGuess('');
  };

  // Scramble state
  const [scrIdx, setScrIdx] = useState(0);
  const [scrInput, setScrInput] = useState('');
  const [scrSolved, setScrSolved] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const currentScramble = SCRAMBLE_WORDS[scrIdx];
  const scrambledLetters = useMemo(() => {
    const arr = currentScramble.word.split('');
    return arr.map((_, i) => arr[(i * 3 + 2) % arr.length]).join(' ');
  }, [currentScramble]);

  // Word search state
  const searchGrid = useMemo(() => buildWordSearchGrid(), []);
  const [selectedCells, setSelectedCells] = useState<string[]>([]);
  const [foundWords, setFoundWords] = useState<string[]>([]);

  const toggleSearchCell = (r: number, c: number) => {
    const key = `${r}-${c}`;
    const next = selectedCells.includes(key)
      ? selectedCells.filter((k) => k !== key)
      : [...selectedCells, key];
    setSelectedCells(next);

    const built = next
      .map((k) => {
        const [rr, cc] = k.split('-').map(Number);
        return searchGrid[rr][cc];
      })
      .join('');
    const matched = SEARCH_WORDS.find((w) => w === built && !foundWords.includes(w));
    if (matched) {
      setFoundWords((prev) => [...prev, matched]);
      setSelectedCells([]);
    }
  };

  return (
    <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-[#131622]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'guess', label: '5-Letter Word Guess' },
            { id: 'scramble', label: 'Word Scramble' },
            { id: 'search', label: 'Word Search' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setMode(t.id as typeof mode)}
              className={cn(
                'rounded-lg px-3.5 py-2 text-xs font-semibold',
                mode === t.id
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-700 dark:bg-[#0b0d14] dark:text-slate-300'
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
        <span className="text-xs font-mono text-slate-500 tabular-nums">Win Streak: {streak}</span>
      </div>

      {/* MODE 1: 5-LETTER WORD GUESS */}
      {mode === 'guess' && (
        <div className="mx-auto max-w-sm space-y-4 text-center">
          <div className="grid gap-1.5">
            {Array.from({ length: 6 }, (_, rowIdx) => {
              const rowWord =
                rowIdx < guesses.length
                  ? guesses[rowIdx]
                  : rowIdx === guesses.length
                  ? currentGuess.padEnd(5, ' ')
                  : '     ';
              const isSubmitted = rowIdx < guesses.length;

              return (
                <div key={rowIdx} className="grid grid-cols-5 gap-1.5">
                  {Array.from({ length: 5 }, (__, colIdx) => {
                    const ch = rowWord[colIdx]?.trim() || '';
                    let tileClass =
                      'border-slate-200 bg-white text-slate-900 dark:border-slate-700 dark:bg-[#0b0d14] dark:text-white';
                    if (isSubmitted) {
                      if (target[colIdx] === ch) {
                        tileClass = 'border-emerald-600 bg-emerald-600 text-white';
                      } else if (target.includes(ch)) {
                        tileClass = 'border-amber-500 bg-amber-500 text-white';
                      } else {
                        tileClass = 'border-slate-500 bg-slate-500 text-white';
                      }
                    }
                    return (
                      <div
                        key={colIdx}
                        className={cn(
                          'flex h-12 items-center justify-center rounded-lg border-2 font-display text-lg font-bold',
                          tileClass
                        )}
                      >
                        {ch}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              maxLength={5}
              value={currentGuess}
              onChange={(e) => setCurrentGuess(e.target.value.toUpperCase().replace(/[^A-Z]/g, ''))}
              onKeyDown={(e) => {
                if (e.key === 'Enter') submitGuess();
              }}
              placeholder="Type 5 letters..."
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-center font-mono text-sm uppercase tracking-widest dark:border-slate-700 dark:bg-[#0b0d14]"
            />
            <button
              type="button"
              onClick={submitGuess}
              disabled={currentGuess.length !== 5 || wonGuess || lostGuess}
              className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-40"
            >
              Guess
            </button>
          </div>

          {(wonGuess || lostGuess) && (
            <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-3 text-xs dark:border-indigo-900 dark:bg-indigo-950/40">
              <p className="font-semibold">
                {wonGuess
                  ? `Solved in ${guesses.length}/6 tries!`
                  : `Out of tries — the word was ${target}.`}
              </p>
              <button
                type="button"
                onClick={newGuessPuzzle}
                className="mt-2 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white"
              >
                Play Another Word
              </button>
            </div>
          )}
        </div>
      )}

      {/* MODE 2: WORD SCRAMBLE */}
      {mode === 'scramble' && (
        <div className="mx-auto max-w-md space-y-4 text-center py-4">
          <p className="text-xs font-medium text-slate-500">Unscramble the English word:</p>
          <p className="font-display text-3xl font-bold tracking-[0.35em] text-indigo-600 dark:text-indigo-400">
            {scrambledLetters}
          </p>
          {showHint && (
            <p className="text-xs text-slate-600 dark:text-slate-300">Hint: {currentScramble.hint}</p>
          )}
          <div className="flex gap-2">
            <input
              type="text"
              value={scrInput}
              onChange={(e) => {
                const val = e.target.value.toUpperCase();
                setScrInput(val);
                if (val === currentScramble.word) setScrSolved(true);
              }}
              placeholder="Type your answer..."
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-center font-mono text-sm uppercase dark:border-slate-700 dark:bg-[#0b0d14]"
            />
            <button
              type="button"
              onClick={() => setShowHint(true)}
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium dark:border-slate-700"
            >
              Hint
            </button>
            <button
              type="button"
              onClick={() => {
                setScrIdx((i) => (i + 1) % SCRAMBLE_WORDS.length);
                setScrInput('');
                setScrSolved(false);
                setShowHint(false);
              }}
              className="rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white"
            >
              Next
            </button>
          </div>
          {scrSolved && (
            <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
              Correct! The word is {currentScramble.word}.
            </p>
          )}
        </div>
      )}

      {/* MODE 3: WORD SEARCH */}
      {mode === 'search' && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 items-center">
          <div className="md:col-span-7 flex justify-center">
            <div className="grid grid-cols-8 gap-1.5">
              {searchGrid.map((row, r) =>
                row.map((letter, c) => {
                  const key = `${r}-${c}`;
                  const active = selectedCells.includes(key);
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => toggleSearchCell(r, c)}
                      className={cn(
                        'flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border font-mono text-sm font-bold transition-colors',
                        active
                          ? 'border-indigo-600 bg-indigo-600 text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-indigo-400 dark:border-slate-700 dark:bg-[#0b0d14] dark:text-slate-100'
                      )}
                    >
                      {letter}
                    </button>
                  );
                })
              )}
            </div>
          </div>
          <div className="space-y-3 md:col-span-5">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Tap letters in order to find ({foundWords.length}/{SEARCH_WORDS.length}):
            </p>
            <div className="flex flex-wrap gap-2">
              {SEARCH_WORDS.map((w) => {
                const done = foundWords.includes(w);
                return (
                  <span
                    key={w}
                    className={cn(
                      'rounded-lg border px-3 py-1 font-mono text-xs font-semibold',
                      done
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700 line-through dark:bg-emerald-950/40 dark:text-emerald-300'
                        : 'border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300'
                    )}
                  >
                    {w}
                  </span>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => {
                setSelectedCells([]);
                setFoundWords([]);
              }}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium dark:border-slate-700"
            >
              Reset Board
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// 39. DIGITAL COLORING BOOK (REAL CANVAS FLOOD FILL + BRUSH)
type ColoringPageId = 'tree' | 'mandala' | 'tulips' | 'pumpkin' | 'owl' | 'sailboat';

const COLOR_SWATCHES = [
  '#4f46e5', '#7c3aed', '#2563eb', '#0ea5e9', '#10b981',
  '#15803d', '#eab308', '#f97316', '#e11d48', '#ec4899',
  '#78350f', '#1e293b', '#ffffff',
];

function drawColoringLineArt(ctx: CanvasRenderingContext2D, page: ColoringPageId) {
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 640, 520);
  ctx.strokeStyle = '#111827';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (page === 'tree') {
    // Star
    ctx.beginPath();
    ctx.moveTo(320, 40);
    ctx.lineTo(335, 80);
    ctx.lineTo(375, 80);
    ctx.lineTo(342, 104);
    ctx.lineTo(354, 142);
    ctx.lineTo(320, 118);
    ctx.lineTo(286, 142);
    ctx.lineTo(298, 104);
    ctx.lineTo(265, 80);
    ctx.lineTo(305, 80);
    ctx.closePath();
    ctx.stroke();
    // 3 Tree tiers
    [
      [320, 125, 220, 220, 420, 220],
      [320, 195, 180, 310, 460, 310],
      [320, 275, 140, 405, 500, 405],
    ].forEach(([tx, ty, lx, ly, rx, ry]) => {
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(lx, ly);
      ctx.lineTo(rx, ry);
      ctx.closePath();
      ctx.stroke();
    });
    // Trunk
    ctx.strokeRect(290, 405, 60, 75);
    // Ornaments
    [
      [320, 185], [275, 270], [365, 270], [235, 360], [320, 355], [405, 360],
    ].forEach(([cx, cy]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, 16, 0, Math.PI * 2);
      ctx.stroke();
    });
    // Gift boxes
    ctx.strokeRect(130, 415, 75, 65);
    ctx.beginPath();
    ctx.moveTo(167, 415);
    ctx.lineTo(167, 480);
    ctx.moveTo(130, 447);
    ctx.lineTo(205, 447);
    ctx.stroke();
    ctx.strokeRect(435, 415, 75, 65);
    ctx.beginPath();
    ctx.moveTo(472, 415);
    ctx.lineTo(472, 480);
    ctx.moveTo(435, 447);
    ctx.lineTo(510, 447);
    ctx.stroke();
  } else if (page === 'mandala') {
    const cx = 320;
    const cy = 260;
    [50, 105, 165, 220].forEach((r) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    });
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI * 2) / 12;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * 50, cy + Math.sin(a) * 50);
      ctx.lineTo(cx + Math.cos(a) * 220, cy + Math.sin(a) * 220);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx + Math.cos(a) * 195, cy + Math.sin(a) * 195, 22, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else if (page === 'tulips') {
    [180, 320, 460].forEach((x, idx) => {
      const topY = idx === 1 ? 110 : 150;
      ctx.strokeRect(x - 6, topY + 115, 12, 390 - (topY + 115));
      ctx.beginPath();
      ctx.moveTo(x - 45, topY + 35);
      ctx.quadraticCurveTo(x - 50, topY + 118, x, topY + 118);
      ctx.quadraticCurveTo(x + 50, topY + 118, x + 45, topY + 35);
      ctx.lineTo(x + 22, topY + 55);
      ctx.lineTo(x, topY);
      ctx.lineTo(x - 22, topY + 55);
      ctx.closePath();
      ctx.stroke();
      // Leaf
      ctx.beginPath();
      ctx.ellipse(x + 36, 360, 32, 14, -0.5, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.strokeRect(120, 390, 400, 80);
  } else if (page === 'pumpkin') {
    // Stem
    ctx.strokeRect(300, 75, 40, 60);
    // Pumpkin ribs
    [
      [320, 290, 175, 145],
      [320, 290, 120, 145],
      [320, 290, 62, 145],
    ].forEach(([cx, cy, rx, ry]) => {
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();
    });
    // Friendly face
    ctx.beginPath();
    ctx.moveTo(245, 250);
    ctx.lineTo(275, 220);
    ctx.lineTo(295, 250);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(345, 250);
    ctx.lineTo(365, 220);
    ctx.lineTo(395, 250);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(320, 325, 65, 0, Math.PI);
    ctx.closePath();
    ctx.stroke();
  } else if (page === 'owl') {
    // Branch
    ctx.strokeRect(70, 410, 500, 26);
    // Body
    ctx.beginPath();
    ctx.ellipse(320, 275, 115, 135, 0, 0, Math.PI * 2);
    ctx.stroke();
    // Belly
    ctx.beginPath();
    ctx.ellipse(320, 325, 68, 72, 0, 0, Math.PI * 2);
    ctx.stroke();
    // Eyes
    ctx.beginPath();
    ctx.arc(275, 210, 36, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(365, 210, 36, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(275, 210, 14, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(365, 210, 14, 0, Math.PI * 2);
    ctx.stroke();
    // Beak
    ctx.beginPath();
    ctx.moveTo(306, 232);
    ctx.lineTo(334, 232);
    ctx.lineTo(320, 260);
    ctx.closePath();
    ctx.stroke();
    // Wings
    ctx.beginPath();
    ctx.ellipse(205, 290, 32, 85, 0.2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(435, 290, 32, 85, -0.2, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    // Sailboat
    // Water wave line
    ctx.beginPath();
    ctx.moveTo(20, 390);
    for (let x = 20; x <= 620; x += 60) {
      ctx.quadraticCurveTo(x + 30, 370, x + 60, 390);
    }
    ctx.stroke();
    // Sun
    ctx.beginPath();
    ctx.arc(510, 110, 48, 0, Math.PI * 2);
    ctx.stroke();
    // Hull
    ctx.beginPath();
    ctx.moveTo(150, 345);
    ctx.lineTo(490, 345);
    ctx.lineTo(430, 415);
    ctx.lineTo(210, 415);
    ctx.closePath();
    ctx.stroke();
    // Mast + Sails
    ctx.strokeRect(314, 95, 10, 250);
    ctx.beginPath();
    ctx.moveTo(314, 110);
    ctx.lineTo(175, 325);
    ctx.lineTo(314, 325);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(324, 130);
    ctx.lineTo(465, 325);
    ctx.lineTo(324, 325);
    ctx.closePath();
    ctx.stroke();
  }
}

export function DigitalColoringBookTool() {
  const [page, setPage] = useState<ColoringPageId>('tree');
  const [tool, setTool] = useState<'bucket' | 'brush' | 'eraser'>('bucket');
  const [color, setColor] = useState('#4f46e5');
  const [brushSize, setBrushSize] = useState(14);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const undoStackRef = useRef<ImageData[]>([]);
  const drawingRef = useRef(false);

  const resetCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    drawColoringLineArt(ctx, page);
    undoStackRef.current = [];
  }, [page]);

  useEffect(() => {
    resetCanvas();
  }, [resetCanvas]);

  const hexToRgb = (hex: string): [number, number, number] => {
    const clean = hex.replace('#', '');
    return [
      parseInt(clean.slice(0, 2), 16),
      parseInt(clean.slice(2, 4), 16),
      parseInt(clean.slice(4, 6), 16),
    ];
  };

  const floodFill = (startX: number, startY: number, fillHex: string) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = img.data;
    const w = canvas.width;
    const h = canvas.height;
    const sx = Math.floor(startX);
    const sy = Math.floor(startY);
    if (sx < 0 || sy < 0 || sx >= w || sy >= h) return;

    const idx0 = (sy * w + sx) * 4;
    const sr = data[idx0];
    const sg = data[idx0 + 1];
    const sb = data[idx0 + 2];

    // Don't fill dark outlines
    if (sr < 65 && sg < 65 && sb < 65) return;

    const [fr, fg, fb] = hexToRgb(fillHex);
    if (sr === fr && sg === fg && sb === fb) return;

    undoStackRef.current.push(ctx.getImageData(0, 0, w, h));
    if (undoStackRef.current.length > 15) undoStackRef.current.shift();

    const visited = new Uint8Array(w * h);
    const stack = [sx, sy];
    const tol = 45;

    const matches = (pos: number) => {
      const i = pos * 4;
      return (
        Math.abs(data[i] - sr) <= tol &&
        Math.abs(data[i + 1] - sg) <= tol &&
        Math.abs(data[i + 2] - sb) <= tol
      );
    };

    while (stack.length > 0) {
      const y = stack.pop()!;
      const x = stack.pop()!;
      const pos = y * w + x;
      if (x < 0 || x >= w || y < 0 || y >= h || visited[pos] || !matches(pos)) continue;

      visited[pos] = 1;
      const i = pos * 4;
      data[i] = fr;
      data[i + 1] = fg;
      data[i + 2] = fb;
      data[i + 3] = 255;

      stack.push(x + 1, y, x - 1, y, x, y + 1, x, y - 1);
    }

    ctx.putImageData(img, 0, 0);
  };

  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    const pt = getCanvasPoint(e);

    if (tool === 'bucket') {
      floodFill(pt.x, pt.y, color);
      return;
    }

    undoStackRef.current.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
    if (undoStackRef.current.length > 15) undoStackRef.current.shift();
    drawingRef.current = true;
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || tool === 'bucket') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const pt = getCanvasPoint(e);
    ctx.strokeStyle = tool === 'eraser' ? '#ffffff' : color;
    ctx.lineWidth = brushSize;
    ctx.lineCap = 'round';
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
  };

  const handleUndo = () => {
    const canvas = canvasRef.current;
    const prev = undoStackRef.current.pop();
    if (!canvas || !prev) return;
    canvas.getContext('2d')?.putImageData(prev, 0, 0);
  };

  const downloadArtwork = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = `sharetara-coloring-${page}.png`;
    a.click();
  };

  return (
    <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-[#131622]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'tree', label: 'Christmas Tree' },
              { id: 'mandala', label: 'Star Mandala' },
              { id: 'tulips', label: 'Spring Tulips' },
              { id: 'pumpkin', label: 'Cozy Pumpkin' },
              { id: 'owl', label: 'Friendly Owl' },
              { id: 'sailboat', label: 'Sailboat' },
            ] as const
          ).map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPage(p.id)}
              className={cn(
                'rounded-lg px-3 py-1.5 text-xs font-medium',
                page === p.id
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-700 dark:bg-[#0b0d14] dark:text-slate-300'
              )}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleUndo}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium dark:border-slate-700"
          >
            <Undo2 className="h-3.5 w-3.5" /> Undo
          </button>
          <button
            type="button"
            onClick={resetCanvas}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium dark:border-slate-700"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Clear
          </button>
          <button
            type="button"
            onClick={downloadArtwork}
            className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            <Download className="h-3.5 w-3.5" /> PNG
          </button>
        </div>
      </div>

      {/* Tools & Swatches */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-[#0b0d14]">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTool('bucket')}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold',
              tool === 'bucket' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-700 dark:bg-[#131622] dark:text-slate-200'
            )}
          >
            <PaintBucket className="h-3.5 w-3.5" /> Fill Bucket
          </button>
          <button
            type="button"
            onClick={() => setTool('brush')}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold',
              tool === 'brush' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-700 dark:bg-[#131622] dark:text-slate-200'
            )}
          >
            <Brush className="h-3.5 w-3.5" /> Brush
          </button>
          <button
            type="button"
            onClick={() => setTool('eraser')}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold',
              tool === 'eraser' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-700 dark:bg-[#131622] dark:text-slate-200'
            )}
          >
            <Eraser className="h-3.5 w-3.5" /> Eraser
          </button>
          {tool !== 'bucket' && (
            <input
              type="range"
              min={4}
              max={36}
              value={brushSize}
              onChange={(e) => setBrushSize(Number(e.target.value))}
              aria-label="Brush size"
              className="w-20 accent-indigo-600"
            />
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {COLOR_SWATCHES.map((sw) => (
            <button
              key={sw}
              type="button"
              aria-label={`Color ${sw}`}
              onClick={() => setColor(sw)}
              style={{ backgroundColor: sw }}
              className={cn(
                'h-7 w-7 rounded-full border border-slate-300 transition-transform',
                color === sw && 'scale-110 ring-2 ring-indigo-600 ring-offset-2'
              )}
            />
          ))}
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            aria-label="Custom coloring color"
            className="h-7 w-7 cursor-pointer rounded-full border border-slate-300"
          />
        </div>
      </div>

      <div className="flex justify-center rounded-xl bg-slate-100 p-3 dark:bg-[#080a10]">
        <canvas
          ref={canvasRef}
          width={640}
          height={520}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={() => {
            drawingRef.current = false;
          }}
          onPointerLeave={() => {
            drawingRef.current = false;
          }}
          className="w-full max-w-[640px] cursor-crosshair rounded-lg bg-white shadow-md touch-none"
        />
      </div>
    </div>
  );
}
