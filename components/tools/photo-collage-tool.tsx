'use client';

import React, { useMemo, useRef, useState } from 'react';
import { jsPDF } from 'jspdf';
import { Download, ImagePlus, RotateCcw, Sparkles, Trash2, Upload } from 'lucide-react';
import type { ImageFilterType } from '@/types/studio';
import { cn } from '@/lib/utils';

type LayoutId =
  | '2-split'
  | '3-editorial'
  | '4-grid'
  | '4-hero'
  | '5-mosaic'
  | '6-gallery'
  | '9-grid'
  | 'polaroid-3';

interface CollageCell {
  id: string;
  src: string | null;
  filter: ImageFilterType;
  zoom: number;
}

const LAYOUT_SPECS: {
  id: LayoutId;
  name: string;
  slots: number;
  areas: { x: number; y: number; w: number; h: number }[];
}[] = [
  {
    id: '2-split',
    name: '2-Photo Split',
    slots: 2,
    areas: [
      { x: 0, y: 0, w: 0.5, h: 1 },
      { x: 0.5, y: 0, w: 0.5, h: 1 },
    ],
  },
  {
    id: '3-editorial',
    name: '3-Photo Editorial',
    slots: 3,
    areas: [
      { x: 0, y: 0, w: 0.58, h: 1 },
      { x: 0.58, y: 0, w: 0.42, h: 0.5 },
      { x: 0.58, y: 0.5, w: 0.42, h: 0.5 },
    ],
  },
  {
    id: '4-grid',
    name: '2×2 Classic Grid',
    slots: 4,
    areas: [
      { x: 0, y: 0, w: 0.5, h: 0.5 },
      { x: 0.5, y: 0, w: 0.5, h: 0.5 },
      { x: 0, y: 0.5, w: 0.5, h: 0.5 },
      { x: 0.5, y: 0.5, w: 0.5, h: 0.5 },
    ],
  },
  {
    id: '4-hero',
    name: 'Hero + 3 Strip',
    slots: 4,
    areas: [
      { x: 0, y: 0, w: 1, h: 0.62 },
      { x: 0, y: 0.62, w: 1 / 3, h: 0.38 },
      { x: 1 / 3, y: 0.62, w: 1 / 3, h: 0.38 },
      { x: 2 / 3, y: 0.62, w: 1 / 3, h: 0.38 },
    ],
  },
  {
    id: '5-mosaic',
    name: '5-Photo Mosaic',
    slots: 5,
    areas: [
      { x: 0, y: 0, w: 0.5, h: 0.55 },
      { x: 0.5, y: 0, w: 0.5, h: 0.55 },
      { x: 0, y: 0.55, w: 1 / 3, h: 0.45 },
      { x: 1 / 3, y: 0.55, w: 1 / 3, h: 0.45 },
      { x: 2 / 3, y: 0.55, w: 1 / 3, h: 0.45 },
    ],
  },
  {
    id: '6-gallery',
    name: '3×2 Photo Gallery',
    slots: 6,
    areas: [
      { x: 0, y: 0, w: 1 / 3, h: 0.5 },
      { x: 1 / 3, y: 0, w: 1 / 3, h: 0.5 },
      { x: 2 / 3, y: 0, w: 1 / 3, h: 0.5 },
      { x: 0, y: 0.5, w: 1 / 3, h: 0.5 },
      { x: 1 / 3, y: 0.5, w: 1 / 3, h: 0.5 },
      { x: 2 / 3, y: 0.5, w: 1 / 3, h: 0.5 },
    ],
  },
  {
    id: '9-grid',
    name: '3×3 Square Grid',
    slots: 9,
    areas: Array.from({ length: 9 }, (_, i) => ({
      x: (i % 3) / 3,
      y: Math.floor(i / 3) / 3,
      w: 1 / 3,
      h: 1 / 3,
    })),
  },
  {
    id: 'polaroid-3',
    name: '3-Strip Polaroid',
    slots: 3,
    areas: [
      { x: 0, y: 0, w: 1, h: 1 / 3 },
      { x: 0, y: 1 / 3, w: 1, h: 1 / 3 },
      { x: 0, y: 2 / 3, w: 1, h: 1 / 3 },
    ],
  },
];

const RATIOS = [
  { id: '1:1', label: 'Square (1200×1200)', w: 1200, h: 1200 },
  { id: '4:5', label: 'Portrait (1200×1500)', w: 1200, h: 1500 },
  { id: '16:9', label: 'Landscape (1600×900)', w: 1600, h: 900 },
  { id: '9:16', label: 'Story (1080×1920)', w: 1080, h: 1920 },
];

const SAMPLE_PALETTES = [
  ['#1e1b4b', '#4f46e5', 'Winter Twilight'],
  ['#7c2d12', '#f59e0b', 'Golden Hour'],
  ['#064e3b', '#10b981', 'Pine Valley'],
  ['#831843', '#ec4899', 'Blossom Light'],
  ['#0f172a', '#0ea5e9', 'Harbor Dawn'],
  ['#4c1d95', '#a855f7', 'Violet Dusk'],
  ['#78350f', '#fbbf24', 'Autumn Trail'],
  ['#134e4a', '#2dd4bf', 'Coastal Mist'],
  ['#312e81', '#818cf8', 'Midnight Spark'],
];

function renderSampleTile(from: string, to: string, label: string): string {
  const c = document.createElement('canvas');
  c.width = 600;
  c.height = 600;
  const ctx = c.getContext('2d');
  if (!ctx) return '';
  const g = ctx.createLinearGradient(0, 0, 600, 600);
  g.addColorStop(0, from);
  g.addColorStop(1, to);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 600, 600);

  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.beginPath();
  ctx.arc(420, 170, 70, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(15,23,42,0.28)';
  ctx.beginPath();
  ctx.moveTo(0, 470);
  ctx.lineTo(220, 300);
  ctx.lineTo(390, 420);
  ctx.lineTo(600, 290);
  ctx.lineTo(600, 600);
  ctx.lineTo(0, 600);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.font = '600 28px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, 300, 540);
  return c.toDataURL('image/jpeg', 0.9);
}

export function PhotoCollageTool() {
  const [layoutId, setLayoutId] = useState<LayoutId>('4-grid');
  const [ratioId, setRatioId] = useState('1:1');
  const [gap, setGap] = useState(18);
  const [radius, setRadius] = useState(16);
  const [bgColor, setBgColor] = useState('#ffffff');
  const [tileShadow, setTileShadow] = useState(true);
  const [caption, setCaption] = useState('');
  const [captionColor, setCaptionColor] = useState('#0f172a');
  const [cells, setCells] = useState<CollageCell[]>(() =>
    Array.from({ length: 9 }, (_, idx) => ({
      id: `cell-${idx}`,
      src: null,
      filter: 'none',
      zoom: 1,
    }))
  );
  const [activeCellIdx, setActiveCellIdx] = useState<number>(0);

  const singleInputRef = useRef<HTMLInputElement | null>(null);
  const batchInputRef = useRef<HTMLInputElement | null>(null);

  const layout = useMemo(
    () => LAYOUT_SPECS.find((l) => l.id === layoutId) ?? LAYOUT_SPECS[2],
    [layoutId]
  );
  const ratio = useMemo(() => RATIOS.find((r) => r.id === ratioId) ?? RATIOS[0], [ratioId]);

  const handleUploadCell = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCells((prev) =>
          prev.map((c, idx) => (idx === activeCellIdx ? { ...c, src: reader.result as string } : c))
        );
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleBatchUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []).slice(0, layout.slots);
    files.forEach((file, idx) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setCells((prev) =>
            prev.map((c, i) => (i === idx ? { ...c, src: reader.result as string } : c))
          );
        }
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  };

  const fillSamplePhotos = () => {
    setCells((prev) =>
      prev.map((c, idx) => {
        const pal = SAMPLE_PALETTES[idx % SAMPLE_PALETTES.length];
        return { ...c, src: renderSampleTile(pal[0], pal[1], pal[2]) };
      })
    );
  };

  const exportCollage = async (format: 'png' | 'jpg' | 'pdf') => {
    const canvas = document.createElement('canvas');
    canvas.width = ratio.w;
    canvas.height = ratio.h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, ratio.w, ratio.h);

    const footerH = caption.trim() ? 92 : 0;
    const workW = ratio.w - gap * 2;
    const workH = ratio.h - gap * 2 - footerH;

    for (let idx = 0; idx < layout.areas.length; idx++) {
      const area = layout.areas[idx];
      const cell = cells[idx];
      const x = gap + area.x * workW + (area.x > 0 ? gap / 2 : 0);
      const y = gap + area.y * workH + (area.y > 0 ? gap / 2 : 0);
      const w = area.w * workW - (area.w < 1 ? gap / 2 : 0);
      const h = area.h * workH - (area.h < 1 ? gap / 2 : 0);

      const r = Math.min(radius, w / 2, h / 2);

      if (tileShadow) {
        ctx.save();
        ctx.shadowColor = 'rgba(15, 23, 42, 0.22)';
        ctx.shadowBlur = 18;
        ctx.shadowOffsetY = 6;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.roundRect(x, y, w, h, r);
        ctx.fill();
        ctx.restore();
      }

      ctx.save();
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, r);
      ctx.closePath();
      ctx.clip();

      if (cell?.src) {
        const img = await new Promise<HTMLImageElement>((resolve, reject) => {
          const i = new Image();
          i.onload = () => resolve(i);
          i.onerror = reject;
          i.src = cell.src!;
        });
        if (cell.filter === 'bw') ctx.filter = 'grayscale(1) contrast(1.1)';
        else if (cell.filter === 'warm') ctx.filter = 'sepia(0.28) saturate(1.25)';
        else if (cell.filter === 'cool') ctx.filter = 'hue-rotate(12deg) contrast(1.05)';
        else if (cell.filter === 'vintage') ctx.filter = 'sepia(0.45) contrast(0.92)';
        else if (cell.filter === 'vivid') ctx.filter = 'saturate(1.4)';

        const scale = Math.max(w / img.width, h / img.height) * (cell.zoom || 1);
        const dw = img.width * scale;
        const dh = img.height * scale;
        ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
      } else {
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(x, y, w, h);
      }
      ctx.restore();
    }

    if (caption.trim()) {
      ctx.fillStyle = captionColor;
      ctx.font = '600 36px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(caption, ratio.w / 2, ratio.h - footerH / 2);
    }

    if (format === 'pdf') {
      const pdf = new jsPDF({
        orientation: ratio.w >= ratio.h ? 'landscape' : 'portrait',
        unit: 'px',
        format: [ratio.w, ratio.h],
      });
      pdf.addImage(canvas.toDataURL('image/jpeg', 0.94), 'JPEG', 0, 0, ratio.w, ratio.h);
      pdf.save('sharetara-collage.pdf');
    } else {
      const mime = format === 'png' ? 'image/png' : 'image/jpeg';
      const url = canvas.toDataURL(mime, 0.94);
      const a = document.createElement('a');
      a.href = url;
      a.download = `sharetara-collage.${format}`;
      a.click();
    }
  };

  const activeCell = cells[activeCellIdx];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-[#131622]">
      <input
        ref={singleInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleUploadCell}
      />
      <input
        ref={batchInputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={handleBatchUpload}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Controls */}
        <div className="space-y-4 lg:col-span-5">
          <div>
            <label className="mb-2 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Choose Grid Layout
            </label>
            <div className="grid grid-cols-2 gap-2">
              {LAYOUT_SPECS.map((spec) => (
                <button
                  key={spec.id}
                  type="button"
                  onClick={() => {
                    setLayoutId(spec.id);
                    if (activeCellIdx >= spec.slots) setActiveCellIdx(0);
                  }}
                  className={cn(
                    'rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors',
                    layoutId === spec.id
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                      : 'border-slate-200 hover:border-indigo-400 dark:border-slate-700'
                  )}
                >
                  {spec.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => batchInputRef.current?.click()}
              className="flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-indigo-300 bg-indigo-50/40 px-3 py-2.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-50 dark:border-indigo-800 dark:bg-indigo-950/30 dark:text-indigo-300"
            >
              <Upload className="h-4 w-4" />
              <span>Upload Photos ({layout.slots})</span>
            </button>
            <button
              type="button"
              onClick={fillSamplePhotos}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-700 hover:border-indigo-400 dark:border-slate-700 dark:bg-[#0b0d14] dark:text-slate-200"
            >
              <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
              <span>Fill Sample Grid</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <label className="space-y-1">
              <span className="font-medium text-slate-600 dark:text-slate-400">Aspect Ratio</span>
              <select
                value={ratioId}
                onChange={(e) => setRatioId(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 dark:border-slate-700 dark:bg-[#0b0d14]"
              >
                {RATIOS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-1">
              <span className="font-medium text-slate-600 dark:text-slate-400">Frame Color</span>
              <input
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="h-9 w-full cursor-pointer rounded-lg border border-slate-200 dark:border-slate-700"
              />
            </label>
            <label className="space-y-1">
              <span className="font-medium text-slate-600 dark:text-slate-400">
                Spacing ({gap}px)
              </span>
              <input
                type="range"
                min={0}
                max={48}
                value={gap}
                onChange={(e) => setGap(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </label>
            <label className="space-y-1">
              <span className="font-medium text-slate-600 dark:text-slate-400">
                Rounded Corners ({radius}px)
              </span>
              <input
                type="range"
                min={0}
                max={48}
                value={radius}
                onChange={(e) => setRadius(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </label>
          </div>

          <label className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={tileShadow}
              onChange={(e) => setTileShadow(e.target.checked)}
              className="rounded accent-indigo-600"
            />
            Soft drop shadow behind photo tiles
          </label>

          <div className="grid grid-cols-3 gap-2 text-xs">
            <input
              type="text"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Optional bottom caption..."
              className="col-span-2 rounded-lg border border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-[#0b0d14]"
            />
            <input
              type="color"
              aria-label="Caption color"
              value={captionColor}
              onChange={(e) => setCaptionColor(e.target.value)}
              className="h-9 w-full cursor-pointer rounded-lg border border-slate-200 dark:border-slate-700"
            />
          </div>

          {/* Active Cell Controls */}
          <div className="space-y-2 rounded-xl border border-slate-200 p-3 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold">Selected Slot #{activeCellIdx + 1}</span>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => singleInputRef.current?.click()}
                  className="rounded-md bg-indigo-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-indigo-700"
                >
                  Choose Photo
                </button>
                {activeCell?.src && (
                  <button
                    type="button"
                    aria-label="Clear slot"
                    onClick={() =>
                      setCells((prev) =>
                        prev.map((c, idx) => (idx === activeCellIdx ? { ...c, src: null } : c))
                      )
                    }
                    className="rounded-md border border-slate-200 p-1 text-rose-600 dark:border-slate-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <label className="space-y-1">
                <span className="text-slate-500">Filter</span>
                <select
                  value={activeCell?.filter ?? 'none'}
                  onChange={(e) =>
                    setCells((prev) =>
                      prev.map((c, idx) =>
                        idx === activeCellIdx
                          ? { ...c, filter: e.target.value as ImageFilterType }
                          : c
                      )
                    )
                  }
                  className="w-full rounded border border-slate-200 bg-white px-2 py-1 dark:border-slate-700 dark:bg-[#0b0d14]"
                >
                  <option value="none">Original</option>
                  <option value="warm">Warm</option>
                  <option value="cool">Cool</option>
                  <option value="bw">Black &amp; White</option>
                  <option value="vintage">Vintage</option>
                  <option value="vivid">Vivid</option>
                </select>
              </label>
              <label className="space-y-1">
                <span className="text-slate-500">Zoom ({(activeCell?.zoom ?? 1).toFixed(1)}x)</span>
                <input
                  type="range"
                  min={1}
                  max={2}
                  step={0.1}
                  value={activeCell?.zoom ?? 1}
                  onChange={(e) =>
                    setCells((prev) =>
                      prev.map((c, idx) =>
                        idx === activeCellIdx ? { ...c, zoom: Number(e.target.value) } : c
                      )
                    )
                  }
                  className="w-full accent-indigo-600"
                />
              </label>
            </div>
          </div>

          {/* Export Buttons */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => exportCollage('png')}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-2.5 text-xs font-semibold text-white hover:bg-indigo-700"
            >
              <Download className="h-4 w-4" />
              PNG
            </button>
            <button
              type="button"
              onClick={() => exportCollage('jpg')}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-2.5 text-xs font-semibold text-white hover:bg-indigo-700"
            >
              <Download className="h-4 w-4" />
              JPG
            </button>
            <button
              type="button"
              onClick={() => exportCollage('pdf')}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-violet-600 px-3 py-2.5 text-xs font-semibold text-white hover:bg-violet-700"
            >
              <Download className="h-4 w-4" />
              PDF
            </button>
            <button
              type="button"
              onClick={() =>
                setCells((prev) => prev.map((c) => ({ ...c, src: null, filter: 'none', zoom: 1 })))
              }
              title="Reset collage"
              className="inline-flex items-center justify-center rounded-lg border border-slate-200 px-3 py-2.5 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Interactive Collage Preview */}
        <div className="flex items-center justify-center rounded-xl bg-slate-100 p-4 sm:p-6 lg:col-span-7 dark:bg-[#0b0d14]">
          <div
            className="relative w-full max-w-[520px] shadow-xl overflow-hidden"
            style={{
              aspectRatio: `${ratio.w} / ${ratio.h}`,
              backgroundColor: bgColor,
              padding: `${Math.round(gap * 0.45)}px`,
            }}
          >
            <div className="relative h-full w-full flex flex-col">
              <div className="relative flex-1 w-full">
                {layout.areas.map((area, idx) => {
                  const cell = cells[idx];
                  const isActive = activeCellIdx === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setActiveCellIdx(idx);
                        if (!cell?.src) singleInputRef.current?.click();
                      }}
                      style={{
                        position: 'absolute',
                        left: `${area.x * 100}%`,
                        top: `${area.y * 100}%`,
                        width: `${area.w * 100}%`,
                        height: `${area.h * 100}%`,
                        padding: `${Math.round(gap * 0.22)}px`,
                      }}
                      className="focus:outline-none"
                    >
                      <div
                        className={cn(
                          'relative h-full w-full overflow-hidden bg-slate-200/80 dark:bg-slate-800/80 flex items-center justify-center transition-all',
                          tileShadow && 'shadow-md',
                          isActive && 'ring-2 ring-indigo-500'
                        )}
                        style={{ borderRadius: `${Math.round(radius * 0.45)}px` }}
                      >
                        {cell?.src ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={cell.src}
                            alt={`Collage slot ${idx + 1}`}
                            className="h-full w-full object-cover"
                            style={{
                              transform: `scale(${cell.zoom})`,
                              filter:
                                cell.filter === 'bw'
                                  ? 'grayscale(1) contrast(1.1)'
                                  : cell.filter === 'warm'
                                  ? 'sepia(0.28) saturate(1.25)'
                                  : cell.filter === 'cool'
                                  ? 'hue-rotate(12deg)'
                                  : cell.filter === 'vintage'
                                  ? 'sepia(0.45)'
                                  : cell.filter === 'vivid'
                                  ? 'saturate(1.4)'
                                  : undefined,
                            }}
                          />
                        ) : (
                          <span className="flex flex-col items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                            <ImagePlus className="h-5 w-5" />
                            <span>Slot {idx + 1}</span>
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {caption.trim() && (
                <div
                  className="pt-2 text-center text-sm font-semibold"
                  style={{ color: captionColor }}
                >
                  {caption}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
