'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Download, FlipHorizontal, ImageIcon, RotateCcw, RotateCw, Sliders, Upload } from 'lucide-react';
import { cn } from '@/lib/utils';

const SOCIAL_DIMENSION_PRESETS = [
  { label: 'IG Square', w: 1080, h: 1080 },
  { label: 'IG Story', w: 1080, h: 1920 },
  { label: 'YouTube Thumb', w: 1280, h: 720 },
  { label: 'LinkedIn Banner', w: 1584, h: 396 },
  { label: '4K UHD', w: 3840, h: 2160 },
];

const COLOR_PRESETS = [
  { id: 'original', label: 'Original', brightness: 100, contrast: 100, saturate: 100, grayscale: false },
  { id: 'vivid', label: 'Vivid', brightness: 106, contrast: 112, saturate: 138, grayscale: false },
  { id: 'warm', label: 'Warm Film', brightness: 104, contrast: 96, saturate: 118, grayscale: false },
  { id: 'matte', label: 'Crisp Matte', brightness: 102, contrast: 120, saturate: 92, grayscale: false },
  { id: 'bw', label: 'B&W Studio', brightness: 102, contrast: 118, saturate: 0, grayscale: true },
];

export function ImageResizerTool() {
  const [sourceUrl, setSourceUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState('image');
  const [origSize, setOrigSize] = useState(0);
  const [origDims, setOrigDims] = useState({ w: 0, h: 0 });

  const [targetW, setTargetW] = useState(1200);
  const [targetH, setTargetH] = useState(800);
  const [lockAspect, setLockAspect] = useState(true);
  const [format, setFormat] = useState<'image/webp' | 'image/jpeg' | 'image/png'>('image/webp');
  const [quality, setQuality] = useState(0.84);
  const [rotation, setRotation] = useState(0);
  const [flipH, setFlipH] = useState(false);

  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturate, setSaturate] = useState(100);
  const [grayscale, setGrayscale] = useState(false);
  const [viewMode, setViewMode] = useState<'optimized' | 'original'>('optimized');

  const [outputPreviewUrl, setOutputPreviewUrl] = useState<string | null>(null);
  const [outputBytes, setOutputBytes] = useState(0);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setOrigSize(file.size);
    setFileName(file.name.replace(/\.[^.]+$/, ''));
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      const url = reader.result;
      const img = new Image();
      img.onload = () => {
        setOrigDims({ w: img.width, h: img.height });
        setTargetW(img.width);
        setTargetH(img.height);
        setSourceUrl(url);
        setViewMode('optimized');
      };
      img.src = url;
    };
    reader.readAsDataURL(file);
  };

  const loadSamplePhoto = () => {
    const c = document.createElement('canvas');
    c.width = 1600;
    c.height = 1000;
    const ctx = c.getContext('2d');
    if (!ctx) return;

    const sky = ctx.createLinearGradient(0, 0, 1600, 1000);
    sky.addColorStop(0, '#1e1b4b');
    sky.addColorStop(0.45, '#4338ca');
    sky.addColorStop(1, '#f59e0b');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 1600, 1000);

    // Sun glow
    const sun = ctx.createRadialGradient(1180, 320, 20, 1180, 320, 260);
    sun.addColorStop(0, 'rgba(254, 240, 138, 0.95)');
    sun.addColorStop(1, 'rgba(254, 240, 138, 0)');
    ctx.fillStyle = sun;
    ctx.fillRect(880, 40, 600, 580);

    // Layered mountains
    ctx.fillStyle = '#312e81';
    ctx.beginPath();
    ctx.moveTo(0, 740);
    ctx.lineTo(360, 460);
    ctx.lineTo(740, 680);
    ctx.lineTo(1160, 430);
    ctx.lineTo(1600, 660);
    ctx.lineTo(1600, 1000);
    ctx.lineTo(0, 1000);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.moveTo(0, 820);
    ctx.lineTo(480, 620);
    ctx.lineTo(960, 790);
    ctx.lineTo(1380, 580);
    ctx.lineTo(1600, 730);
    ctx.lineTo(1600, 1000);
    ctx.lineTo(0, 1000);
    ctx.closePath();
    ctx.fill();

    const dataUrl = c.toDataURL('image/png');
    setFileName('sample-alpine-sunset');
    setOrigDims({ w: 1600, h: 1000 });
    setOrigSize(Math.round((dataUrl.length * 3) / 4));
    setTargetW(1600);
    setTargetH(1000);
    setSourceUrl(dataUrl);
    setViewMode('optimized');
  };

  useEffect(() => {
    if (!sourceUrl) return;
    let cancelled = false;
    const img = new Image();
    img.onload = () => {
      if (cancelled) return;
      const canvas = document.createElement('canvas');
      const rotated = rotation % 180 !== 0;
      canvas.width = rotated ? targetH : targetW;
      canvas.height = rotated ? targetW : targetH;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      if (format === 'image/jpeg') {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      ctx.save();
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate((rotation * Math.PI) / 180);
      ctx.scale(flipH ? -1 : 1, 1);

      const filters = [
        `brightness(${brightness}%)`,
        `contrast(${contrast}%)`,
        `saturate(${grayscale ? 0 : saturate}%)`,
        grayscale ? 'grayscale(1)' : '',
      ]
        .filter(Boolean)
        .join(' ');
      ctx.filter = filters;

      ctx.drawImage(img, -targetW / 2, -targetH / 2, targetW, targetH);
      ctx.restore();

      canvas.toBlob(
        (blob) => {
          if (!blob || cancelled) return;
          setOutputBytes(blob.size);
          setOutputPreviewUrl((prev) => {
            if (prev) URL.revokeObjectURL(prev);
            return URL.createObjectURL(blob);
          });
        },
        format,
        quality
      );
    };
    img.src = sourceUrl;
    return () => {
      cancelled = true;
    };
  }, [sourceUrl, targetW, targetH, format, quality, rotation, flipH, brightness, contrast, saturate, grayscale]);

  const handleWidthChange = (w: number) => {
    const cleanW = Math.max(16, Math.min(6000, w || 16));
    setTargetW(cleanW);
    if (lockAspect && origDims.w > 0) {
      setTargetH(Math.max(16, Math.round((cleanW * origDims.h) / origDims.w)));
    }
  };

  const handleHeightChange = (h: number) => {
    const cleanH = Math.max(16, Math.min(6000, h || 16));
    setTargetH(cleanH);
    if (lockAspect && origDims.h > 0) {
      setTargetW(Math.max(16, Math.round((cleanH * origDims.w) / origDims.h)));
    }
  };

  const applySocialPreset = (w: number, h: number) => {
    setLockAspect(false);
    setTargetW(w);
    setTargetH(h);
  };

  const resetAllAdjustments = () => {
    setTargetW(origDims.w || 1200);
    setTargetH(origDims.h || 800);
    setLockAspect(true);
    setRotation(0);
    setFlipH(false);
    setBrightness(100);
    setContrast(100);
    setSaturate(100);
    setGrayscale(false);
  };

  const ext = format === 'image/png' ? 'png' : format === 'image/jpeg' ? 'jpg' : 'webp';
  const savingsPct =
    origSize > 0 && outputBytes > 0
      ? Math.round(((origSize - outputBytes) / origSize) * 100)
      : 0;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-[#131622]">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />

      {!sourceUrl ? (
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex w-full flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-indigo-300 bg-indigo-50/40 px-6 py-14 text-center transition-colors hover:bg-indigo-50 dark:border-indigo-800 dark:bg-indigo-950/20"
          >
            <Upload className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
            <div className="space-y-1">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                Select a PNG, JPG, or WebP Image to Resize, Tune &amp; Compress
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                100% browser-side HTML5 Canvas processing · Social presets · Color grading · Zero uploads
              </p>
            </div>
          </button>
          <div className="flex justify-center">
            <button
              type="button"
              onClick={loadSamplePhoto}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 hover:border-indigo-400 dark:border-slate-700 dark:bg-[#0b0d14] dark:text-slate-200"
            >
              <ImageIcon className="h-3.5 w-3.5 text-indigo-500" />
              Try With Sample Scenic Image
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-slate-500 tabular-nums">
                Original: {origDims.w}×{origDims.h}px · {(origSize / 1024).toFixed(1)} KB
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={resetAllAdjustments}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 dark:hover:text-white"
                >
                  <RotateCcw className="h-3 w-3" /> Reset
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  Change Image
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <label className="space-y-1">
                <span className="font-medium text-slate-600 dark:text-slate-400">Width (px)</span>
                <input
                  type="number"
                  value={targetW}
                  onChange={(e) => handleWidthChange(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-[#0b0d14]"
                />
              </label>
              <label className="space-y-1">
                <span className="font-medium text-slate-600 dark:text-slate-400">Height (px)</span>
                <input
                  type="number"
                  value={targetH}
                  onChange={(e) => handleHeightChange(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-[#0b0d14]"
                />
              </label>
            </div>

            <label className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={lockAspect}
                onChange={(e) => setLockAspect(e.target.checked)}
                className="rounded accent-indigo-600"
              />
              Lock aspect ratio
            </label>

            {/* Social Media Presets */}
            <div className="space-y-1.5">
              <p className="text-[11px] font-semibold text-slate-500">Social &amp; Export Presets</p>
              <div className="flex flex-wrap gap-1.5 text-xs">
                {SOCIAL_DIMENSION_PRESETS.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => applySocialPreset(p.w, p.h)}
                    className={cn(
                      'rounded-md border px-2.5 py-1 font-medium transition-colors',
                      targetW === p.w && targetH === p.h
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                        : 'border-slate-200 hover:border-indigo-400 dark:border-slate-700'
                    )}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <label className="space-y-1">
                <span className="font-medium text-slate-600 dark:text-slate-400">Format</span>
                <select
                  value={format}
                  onChange={(e) => setFormat(e.target.value as typeof format)}
                  className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 dark:border-slate-700 dark:bg-[#0b0d14]"
                >
                  <option value="image/webp">WebP (Smallest)</option>
                  <option value="image/jpeg">JPG</option>
                  <option value="image/png">PNG (Lossless)</option>
                </select>
              </label>
              <label className="space-y-1">
                <span className="font-medium text-slate-600 dark:text-slate-400">
                  Quality ({Math.round(quality * 100)}%)
                </span>
                <input
                  type="range"
                  min={0.2}
                  max={1}
                  step={0.02}
                  disabled={format === 'image/png'}
                  value={quality}
                  onChange={(e) => setQuality(Number(e.target.value))}
                  className="w-full accent-indigo-600 disabled:opacity-40"
                />
              </label>
            </div>

            {/* Color & Tone Sliders */}
            <div className="space-y-2.5 rounded-xl border border-slate-200 p-3 dark:border-slate-800">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <Sliders className="h-3.5 w-3.5 text-indigo-500" />
                  Tone &amp; Color Presets
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5 text-[11px]">
                {COLOR_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setBrightness(preset.brightness);
                      setContrast(preset.contrast);
                      setSaturate(preset.saturate);
                      setGrayscale(preset.grayscale);
                    }}
                    className="rounded-md border border-slate-200 px-2 py-1 font-medium hover:border-indigo-400 dark:border-slate-700"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-2.5 text-[11px]">
                <label className="space-y-1">
                  <span className="text-slate-500">Bright ({brightness}%)</span>
                  <input
                    type="range"
                    min={50}
                    max={150}
                    value={brightness}
                    onChange={(e) => setBrightness(Number(e.target.value))}
                    className="w-full accent-indigo-600"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-slate-500">Contrast ({contrast}%)</span>
                  <input
                    type="range"
                    min={50}
                    max={150}
                    value={contrast}
                    onChange={(e) => setContrast(Number(e.target.value))}
                    className="w-full accent-indigo-600"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-slate-500">Vivid ({saturate}%)</span>
                  <input
                    type="range"
                    min={0}
                    max={200}
                    value={saturate}
                    onChange={(e) => {
                      setGrayscale(false);
                      setSaturate(Number(e.target.value));
                    }}
                    className="w-full accent-indigo-600"
                  />
                </label>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 text-xs">
              <button
                type="button"
                onClick={() => setRotation((r) => (r + 90) % 360)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 font-medium dark:border-slate-700"
              >
                <RotateCw className="h-3.5 w-3.5" /> Rotate 90°
              </button>
              <button
                type="button"
                onClick={() => setFlipH((f) => !f)}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-medium',
                  flipH ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950' : 'border-slate-200 dark:border-slate-700'
                )}
              >
                <FlipHorizontal className="h-3.5 w-3.5" /> Flip
              </button>
              <button
                type="button"
                onClick={() => setGrayscale((g) => !g)}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-medium',
                  grayscale ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950' : 'border-slate-200 dark:border-slate-700'
                )}
              >
                B&amp;W
              </button>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-[#0b0d14]">
              <div className="flex items-center justify-between font-semibold tabular-nums">
                <span>
                  Output ({targetW}×{targetH}): {(outputBytes / 1024).toFixed(1)} KB
                </span>
                <span className={savingsPct >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600'}>
                  {savingsPct >= 0 ? `${savingsPct}% smaller` : `${Math.abs(savingsPct)}% larger`}
                </span>
              </div>
            </div>

            {outputPreviewUrl && (
              <a
                href={outputPreviewUrl}
                download={`${fileName}-optimized.${ext}`}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                <Download className="h-4 w-4" />
                Download {ext.toUpperCase()}
              </a>
            )}
          </div>

          <div className="flex flex-col justify-between gap-3 rounded-xl bg-slate-100 p-4 lg:col-span-7 dark:bg-[#0b0d14]">
            <div className="flex items-center justify-between text-xs">
              <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 dark:border-slate-700 dark:bg-[#131622]">
                <button
                  type="button"
                  onClick={() => setViewMode('optimized')}
                  className={cn(
                    'rounded-md px-3 py-1 font-semibold',
                    viewMode === 'optimized'
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  )}
                >
                  Edited Output
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('original')}
                  className={cn(
                    'rounded-md px-3 py-1 font-semibold',
                    viewMode === 'original'
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  )}
                >
                  Original Source
                </button>
              </div>
              <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                {viewMode === 'optimized'
                  ? `${ext.toUpperCase()} · ${targetW}×${targetH}px`
                  : `Source · ${origDims.w}×${origDims.h}px`}
              </span>
            </div>

            <div className="flex flex-1 items-center justify-center">
              {(viewMode === 'optimized' ? outputPreviewUrl : sourceUrl) && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={(viewMode === 'optimized' ? outputPreviewUrl : sourceUrl)!}
                  alt={viewMode === 'optimized' ? 'Optimized preview' : 'Original image'}
                  className="max-h-[460px] w-auto rounded-lg object-contain shadow-md"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
