'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { jsPDF } from 'jspdf';
import QRCode from 'qrcode';
import { diffLines, diffWords } from 'diff';
import { ArrowLeftRight, Check, Copy, Download, Printer, RefreshCw, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';

// 40. TEACHER WORKSHEET STUDIO
type WorksheetKind = 'addition' | 'subtraction' | 'multiplication' | 'spelling' | 'scramble';

interface WorksheetItem {
  prompt: string;
  answer: string;
}

export function TeacherWorksheetTool() {
  const [kind, setKind] = useState<WorksheetKind>('addition');
  const [title, setTitle] = useState('Daily Math Practice');
  const [subtitle, setSubtitle] = useState('Grade 3 · Autumn Term');
  const [count, setCount] = useState(16);
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [includeAnswerKey, setIncludeAnswerKey] = useState(true);
  const [customWords, setCustomWords] = useState(
    'celebrate, autumn, calendar, gratitude, library, compass, lantern, melody, horizon, crystal'
  );
  const [seedTick, setSeedTick] = useState(0);

  const seededRand = (seed: number) => {
    let t = (seed + 0x6d2b79f5) | 0;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  const items: WorksheetItem[] = useMemo(() => {
    const baseSeed = seedTick * 997 + count * 31 + kind.length * 13 + difficulty.length * 7;
    if (kind === 'spelling' || kind === 'scramble') {
      const words = customWords
        .split(/[\n,]+/)
        .map((w) => w.trim())
        .filter(Boolean)
        .slice(0, 20);
      return words.map((w, wIdx) => {
        if (kind === 'spelling') {
          return { prompt: `${w}  →  _______________________`, answer: w };
        }
        const chars = w.toUpperCase().split('');
        for (let i = chars.length - 1; i > 0; i--) {
          const j = Math.floor(seededRand(baseSeed + wIdx * 53 + i) * (i + 1));
          [chars[i], chars[j]] = [chars[j], chars[i]];
        }
        return { prompt: `${chars.join(' ')}  →  ________________`, answer: w };
      });
    }

    const maxVal = difficulty === 'easy' ? 12 : difficulty === 'medium' ? 50 : 250;
    const list: WorksheetItem[] = [];
    for (let i = 0; i < count; i++) {
      const r1 = seededRand(baseSeed + i * 17 + 1);
      const r2 = seededRand(baseSeed + i * 17 + 2);
      if (kind === 'addition') {
        const a = 2 + Math.floor(r1 * maxVal);
        const b = 2 + Math.floor(r2 * maxVal);
        list.push({ prompt: `${a} + ${b} = ______`, answer: String(a + b) });
      } else if (kind === 'subtraction') {
        const a = 10 + Math.floor(r1 * maxVal);
        const b = 1 + Math.floor(r2 * a);
        list.push({ prompt: `${a} − ${b} = ______`, answer: String(a - b) });
      } else {
        const cap = difficulty === 'easy' ? 6 : difficulty === 'medium' ? 12 : 20;
        const a = 2 + Math.floor(r1 * (cap - 1));
        const b = 2 + Math.floor(r2 * (cap - 1));
        list.push({ prompt: `${a} × ${b} = ______`, answer: String(a * b) });
      }
    }
    return list;
  }, [kind, count, difficulty, customWords, seedTick]);

  const exportPdf = () => {
    const pdf = new jsPDF({ unit: 'pt', format: 'letter' });
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(18);
    pdf.text(title || 'Practice Worksheet', 48, 56);

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(11);
    pdf.text(subtitle, 48, 76);
    pdf.text('Name: ____________________________   Date: _______________', 48, 102);
    pdf.line(48, 114, 564, 114);

    const isList = kind === 'spelling' || kind === 'scramble';
    const cols = isList ? 1 : 2;
    const startY = 148;
    const rowH = isList ? 38 : 42;

    pdf.setFontSize(13);
    items.forEach((item, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const x = 48 + col * 265;
      const y = startY + row * rowH;
      if (y < 740) {
        pdf.text(`${idx + 1}.  ${item.prompt}`, x, y);
      }
    });

    if (includeAnswerKey) {
      pdf.addPage();
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(16);
      pdf.text(`${title} — Answer Key`, 48, 56);
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(12);
      items.forEach((item, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        pdf.text(`${idx + 1}. ${item.answer}`, 48 + col * 250, 96 + row * 28);
      });
    }

    pdf.save('sharetara-worksheet.pdf');
  };

  return (
    <div className="grid grid-cols-1 gap-6 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm lg:grid-cols-12 dark:border-slate-800 dark:bg-[#131622]">
      <div className="space-y-4 lg:col-span-5">
        <div className="grid grid-cols-2 gap-1.5 text-xs">
          {(
            [
              { id: 'addition', label: 'Addition Drill' },
              { id: 'subtraction', label: 'Subtraction Drill' },
              { id: 'multiplication', label: 'Multiplication' },
              { id: 'spelling', label: 'Spelling Practice' },
              { id: 'scramble', label: 'Word Scramble' },
            ] as const
          ).map((k) => (
            <button
              key={k.id}
              type="button"
              onClick={() => setKind(k.id)}
              className={cn(
                'rounded-lg border px-3 py-2 text-left font-medium',
                kind === k.id
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                  : 'border-slate-200 dark:border-slate-700'
              )}
            >
              {k.label}
            </button>
          ))}
        </div>

        <label className="block space-y-1 text-xs">
          <span className="font-medium text-slate-600 dark:text-slate-400">Worksheet Title</span>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-[#0b0d14]"
          />
        </label>

        <label className="block space-y-1 text-xs">
          <span className="font-medium text-slate-600 dark:text-slate-400">Class / Subtitle</span>
          <input
            type="text"
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-[#0b0d14]"
          />
        </label>

        {kind === 'spelling' || kind === 'scramble' ? (
          <label className="block space-y-1 text-xs">
            <span className="font-medium text-slate-600 dark:text-slate-400">
              Weekly Words (comma or newline separated)
            </span>
            <textarea
              rows={4}
              value={customWords}
              onChange={(e) => setCustomWords(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs dark:border-slate-700 dark:bg-[#0b0d14]"
            />
          </label>
        ) : (
          <div className="grid grid-cols-2 gap-3 text-xs">
            <label className="space-y-1">
              <span className="font-medium text-slate-600 dark:text-slate-400">Difficulty</span>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as typeof difficulty)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 dark:border-slate-700 dark:bg-[#0b0d14]"
              >
                <option value="easy">Easy (1–12)</option>
                <option value="medium">Medium (2–50)</option>
                <option value="hard">Challenge (up to 250)</option>
              </select>
            </label>
            <label className="space-y-1">
              <span className="font-medium text-slate-600 dark:text-slate-400">Problems</span>
              <select
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 dark:border-slate-700 dark:bg-[#0b0d14]"
              >
                {[10, 12, 16, 20].map((n) => (
                  <option key={n} value={n}>
                    {n} Questions
                  </option>
                ))}
              </select>
            </label>
          </div>
        )}

        <label className="flex items-center gap-2 text-xs font-medium">
          <input
            type="checkbox"
            checked={includeAnswerKey}
            onChange={(e) => setIncludeAnswerKey(e.target.checked)}
            className="rounded accent-indigo-600"
          />
          Include Answer Key (Page 2)
        </label>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSeedTick((s) => s + 1)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold hover:border-indigo-400 dark:border-slate-700"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Regenerate
          </button>
          <button
            type="button"
            onClick={exportPdf}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            <Download className="h-3.5 w-3.5" />
            Download PDF
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium dark:border-slate-700"
          >
            <Printer className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Live Printable Sheet Preview */}
      <div className="rounded-xl bg-slate-100 p-4 lg:col-span-7 dark:bg-[#0b0d14]">
        <div className="mx-auto max-w-[540px] rounded-lg border border-slate-200 bg-white p-6 text-slate-900 shadow-sm">
          <h3 className="text-lg font-bold">{title || 'Worksheet'}</h3>
          <p className="text-xs text-slate-500">{subtitle}</p>
          <div className="mt-3 flex justify-between border-b border-slate-300 pb-3 text-xs text-slate-600">
            <span>Name: _______________________</span>
            <span>Date: ____________</span>
          </div>
          <div
            className={cn(
              'mt-5 grid gap-y-4 gap-x-6 text-sm font-mono',
              kind === 'spelling' || kind === 'scramble' ? 'grid-cols-1' : 'grid-cols-2'
            )}
          >
            {items.map((item, idx) => (
              <div key={idx}>
                <span className="text-slate-400 mr-2">{idx + 1}.</span>
                <span>{item.prompt}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// 41. EMAIL SIGNATURE GENERATOR
export function EmailSignatureTool() {
  const [name, setName] = useState('Claire Bennett');
  const [role, setRole] = useState('Creative Director');
  const [company, setCompany] = useState('Northbridge Studio');
  const [email, setEmail] = useState('claire@example.com');
  const [phone, setPhone] = useState('+1 (416) 555-0148');
  const [website, setWebsite] = useState('https://www.sharetara.pdftara.com');
  const [accent, setAccent] = useState('#4f46e5');
  const [style, setStyle] = useState<'sidebar' | 'horizontal' | 'compact'>('sidebar');
  const [copiedMode, setCopiedMode] = useState<'rich' | 'html' | null>(null);

  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('');

  const htmlOutput = useMemo(() => {
    const cleanSite = website.replace(/^https?:\/\//, '');
    if (style === 'compact') {
      return `<table cellpadding="0" cellspacing="0" border="0" style="font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.5;color:#1e293b;">
  <tr>
    <td>
      <strong style="font-size:15px;color:#0f172a;">${name}</strong>${role ? ` · <span style="color:${accent};font-weight:600;">${role}</span>` : ''}${company ? ` · ${company}` : ''}<br/>
      <span style="color:#475569;">${[email && `<a href="mailto:${email}" style="color:#475569;text-decoration:none;">${email}</a>`, phone, website && `<a href="${website}" style="color:${accent};text-decoration:none;">${cleanSite}</a>`].filter(Boolean).join(' &nbsp;|&nbsp; ')}</span>
    </td>
  </tr>
</table>`;
    }

    if (style === 'horizontal') {
      return `<table cellpadding="0" cellspacing="0" border="0" style="font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.5;color:#1e293b;">
  <tr>
    <td style="padding-bottom:10px;border-bottom:2px solid ${accent};">
      <strong style="font-size:16px;color:#0f172a;">${name}</strong><br/>
      <span style="color:${accent};font-weight:600;">${role}</span>${company ? ` &nbsp;·&nbsp; <span style="color:#475569;">${company}</span>` : ''}
    </td>
  </tr>
  <tr>
    <td style="padding-top:8px;color:#475569;font-size:12px;">
      ${[email && `<a href="mailto:${email}" style="color:#334155;text-decoration:none;">${email}</a>`, phone, website && `<a href="${website}" style="color:${accent};text-decoration:none;">${cleanSite}</a>`].filter(Boolean).join(' &nbsp;•&nbsp; ')}
    </td>
  </tr>
</table>`;
    }

    return `<table cellpadding="0" cellspacing="0" border="0" style="font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.5;color:#1e293b;">
  <tr>
    <td style="vertical-align:top;padding-right:14px;">
      <div style="width:48px;height:48px;border-radius:10px;background-color:${accent};color:#ffffff;font-weight:700;font-size:16px;line-height:48px;text-align:center;">${initials || 'ST'}</div>
    </td>
    <td style="border-left:3px solid ${accent};padding-left:14px;vertical-align:top;">
      <strong style="font-size:15px;color:#0f172a;">${name}</strong><br/>
      <span style="color:${accent};font-weight:600;">${role}</span>${company ? `<span style="color:#475569;"> — ${company}</span>` : ''}<br/>
      <span style="color:#475569;font-size:12px;">
        ${email ? `<a href="mailto:${email}" style="color:#334155;text-decoration:none;">${email}</a>` : ''}
        ${phone ? ` &nbsp;·&nbsp; ${phone}` : ''}<br/>
        ${website ? `<a href="${website}" style="color:${accent};text-decoration:none;">${cleanSite}</a>` : ''}
      </span>
    </td>
  </tr>
</table>`;
  }, [name, role, company, email, phone, website, accent, style, initials]);

  const copyRich = async () => {
    try {
      const htmlBlob = new Blob([htmlOutput], { type: 'text/html' });
      const textBlob = new Blob([`${name}\n${role} - ${company}\n${email} | ${phone}`], {
        type: 'text/plain',
      });
      await navigator.clipboard.write([
        new ClipboardItem({ 'text/html': htmlBlob, 'text/plain': textBlob }),
      ]);
      setCopiedMode('rich');
    } catch {
      await navigator.clipboard.writeText(htmlOutput);
      setCopiedMode('html');
    }
    setTimeout(() => setCopiedMode(null), 1800);
  };

  return (
    <div className="grid grid-cols-1 gap-6 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm lg:grid-cols-12 dark:border-slate-800 dark:bg-[#131622]">
      <div className="space-y-3 lg:col-span-5 text-xs">
        <div className="flex gap-1.5">
          {(
            [
              { id: 'sidebar', label: 'Accent Sidebar' },
              { id: 'horizontal', label: 'Divider Top' },
              { id: 'compact', label: 'Compact' },
            ] as const
          ).map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setStyle(s.id)}
              className={cn(
                'flex-1 rounded-lg border py-2 font-medium',
                style === s.id
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                  : 'border-slate-200 dark:border-slate-700'
              )}
            >
              {s.label}
            </button>
          ))}
        </div>

        {[
          { label: 'Full Name', val: name, set: setName },
          { label: 'Job Title', val: role, set: setRole },
          { label: 'Company', val: company, set: setCompany },
          { label: 'Email', val: email, set: setEmail },
          { label: 'Phone', val: phone, set: setPhone },
          { label: 'Website URL', val: website, set: setWebsite },
        ].map((f) => (
          <label key={f.label} className="block space-y-1">
            <span className="font-medium text-slate-600 dark:text-slate-400">{f.label}</span>
            <input
              type="text"
              value={f.val}
              onChange={(e) => f.set(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-[#0b0d14]"
            />
          </label>
        ))}

        <label className="flex items-center justify-between pt-1">
          <span className="font-medium text-slate-600 dark:text-slate-400">Brand Accent Color</span>
          <input
            type="color"
            value={accent}
            onChange={(e) => setAccent(e.target.value)}
            className="h-8 w-20 cursor-pointer rounded border border-slate-200 dark:border-slate-700"
          />
        </label>
      </div>

      <div className="space-y-4 lg:col-span-7">
        <div className="rounded-xl border border-slate-200 bg-white p-6 text-slate-900 shadow-sm">
          <p className="mb-4 text-xs text-slate-400">Live Email Client Preview (Gmail / Outlook)</p>
          <div className="space-y-1 text-sm leading-relaxed">
            {style === 'compact' ? (
              <div>
                <span className="font-bold">{name}</span>
                {role && <span style={{ color: accent }} className="font-semibold"> · {role}</span>}
                {company && <span> · {company}</span>}
                <div className="text-xs text-slate-500">
                  {[email, phone, website.replace(/^https?:\/\//, '')].filter(Boolean).join(' | ')}
                </div>
              </div>
            ) : style === 'horizontal' ? (
              <div>
                <div className="pb-2.5" style={{ borderBottom: `2px solid ${accent}` }}>
                  <p className="text-base font-bold">{name}</p>
                  <p className="text-xs">
                    <span style={{ color: accent }} className="font-semibold">{role}</span>
                    {company && <span className="text-slate-500"> · {company}</span>}
                  </p>
                </div>
                <p className="pt-2 text-xs text-slate-500">
                  {[email, phone, website.replace(/^https?:\/\//, '')].filter(Boolean).join(' • ')}
                </p>
              </div>
            ) : (
              <div className="flex items-start gap-3.5">
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white"
                  style={{ backgroundColor: accent }}
                >
                  {initials || 'ST'}
                </div>
                <div className="pl-3.5" style={{ borderLeft: `3px solid ${accent}` }}>
                  <p className="text-sm font-bold">{name}</p>
                  <p className="text-xs">
                    <span style={{ color: accent }} className="font-semibold">{role}</span>
                    {company && <span className="text-slate-500"> — {company}</span>}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {email} {phone ? `· ${phone}` : ''}
                  </p>
                  {website && (
                    <p className="text-xs font-medium" style={{ color: accent }}>
                      {website.replace(/^https?:\/\//, '')}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={copyRich}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            {copiedMode === 'rich' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copiedMode === 'rich' ? 'Copied Visual Signature!' : 'Copy Visual Signature (Gmail/Mail)'}
          </button>
          <button
            type="button"
            onClick={async () => {
              await navigator.clipboard.writeText(htmlOutput);
              setCopiedMode('html');
              setTimeout(() => setCopiedMode(null), 1800);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold hover:border-indigo-400 dark:border-slate-700"
          >
            {copiedMode === 'html' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copiedMode === 'html' ? 'Copied HTML!' : 'Copy HTML Code'}
          </button>
        </div>
      </div>
    </div>
  );
}

// 42. QR CODE GENERATOR
export function QrCodeTool() {
  const [mode, setMode] = useState<'url' | 'wifi' | 'vcard' | 'text'>('url');
  const [urlVal, setUrlVal] = useState('https://www.sharetara.pdftara.com');
  const [textVal, setTextVal] = useState('Hello from ShareTara!');
  const [wifiSsid, setWifiSsid] = useState('GuestWiFi');
  const [wifiPass, setWifiPass] = useState('welcome2027');
  const [wifiSec, setWifiSec] = useState<'WPA' | 'WEP' | 'nopass'>('WPA');
  const [vName, setVName] = useState('Alex Taylor');
  const [vPhone, setVPhone] = useState('+1 555 0199');
  const [vEmail, setVEmail] = useState('alex@example.com');

  const [fg, setFg] = useState('#1e1b4b');
  const [bg, setBg] = useState('#ffffff');
  const [ecLevel, setEcLevel] = useState<'L' | 'M' | 'Q' | 'H'>('M');
  const [includeFrame, setIncludeFrame] = useState(true);
  const [frameLabel, setFrameLabel] = useState('SCAN ME');
  const [pngUrl, setPngUrl] = useState('');
  const [svgMarkup, setSvgMarkup] = useState('');

  const payload = useMemo(() => {
    if (mode === 'url') return urlVal || 'https://www.sharetara.pdftara.com';
    if (mode === 'wifi') return `WIFI:T:${wifiSec};S:${wifiSsid};P:${wifiPass};;`;
    if (mode === 'vcard') {
      return `BEGIN:VCARD\nVERSION:3.0\nFN:${vName}\nTEL:${vPhone}\nEMAIL:${vEmail}\nEND:VCARD`;
    }
    return textVal || 'ShareTara';
  }, [mode, urlVal, textVal, wifiSsid, wifiPass, wifiSec, vName, vPhone, vEmail]);

  useEffect(() => {
    QRCode.toDataURL(payload, {
      width: 512,
      margin: 2,
      errorCorrectionLevel: ecLevel,
      color: { dark: fg, light: bg },
    })
      .then(setPngUrl)
      .catch(() => {});

    QRCode.toString(payload, {
      type: 'svg',
      margin: 2,
      errorCorrectionLevel: ecLevel,
      color: { dark: fg, light: bg },
    })
      .then(setSvgMarkup)
      .catch(() => {});
  }, [payload, fg, bg, ecLevel]);

  const downloadPng = async () => {
    if (!pngUrl) return;
    if (!includeFrame || !frameLabel.trim()) {
      const a = document.createElement('a');
      a.href = pngUrl;
      a.download = 'sharetara-qr.png';
      a.click();
      return;
    }
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.onerror = reject;
      i.src = pngUrl;
    });
    const canvas = document.createElement('canvas');
    canvas.width = 620;
    canvas.height = 730;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 54, 44, 512, 512);
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.roundRect(96, 586, 428, 92, 22);
    ctx.fill();
    ctx.fillStyle = bg;
    ctx.font = '700 40px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(frameLabel.trim().slice(0, 22), 310, 632);

    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = 'sharetara-qr-framed.png';
    a.click();
  };

  const downloadSvg = () => {
    const blob = new Blob([svgMarkup], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sharetara-qr.svg';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="grid grid-cols-1 gap-6 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm lg:grid-cols-12 dark:border-slate-800 dark:bg-[#131622]">
      <div className="space-y-4 lg:col-span-7 text-xs">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'url', label: 'Website URL' },
              { id: 'wifi', label: 'WiFi Login' },
              { id: 'vcard', label: 'Contact vCard' },
              { id: 'text', label: 'Plain Text' },
            ] as const
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={cn(
                'rounded-lg px-3 py-2 font-semibold',
                mode === m.id
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-700 dark:bg-[#0b0d14] dark:text-slate-300'
              )}
            >
              {m.label}
            </button>
          ))}
        </div>

        {/* Quick Preset Chips */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-medium text-slate-500 mr-1">Quick Presets:</span>
          <button
            type="button"
            onClick={() => {
              setMode('url');
              setUrlVal('https://www.sharetara.pdftara.com/studio');
              setFrameLabel('OPEN CARD STUDIO');
            }}
            className="rounded-md border border-slate-200 px-2.5 py-1 text-[11px] font-medium hover:border-indigo-400 dark:border-slate-700"
          >
            Studio Invite Link
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('wifi');
              setWifiSsid('StudioGuest_5G');
              setWifiPass('Create2027!');
              setFrameLabel('JOIN GUEST WIFI');
            }}
            className="rounded-md border border-slate-200 px-2.5 py-1 text-[11px] font-medium hover:border-indigo-400 dark:border-slate-700"
          >
            Guest WiFi Sign
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('vcard');
              setVName('Claire Bennett');
              setVPhone('+1 416 555 0148');
              setVEmail('claire@example.com');
              setFrameLabel('SAVE CONTACT');
            }}
            className="rounded-md border border-slate-200 px-2.5 py-1 text-[11px] font-medium hover:border-indigo-400 dark:border-slate-700"
          >
            Business vCard
          </button>
        </div>

        {mode === 'url' && (
          <label className="block space-y-1">
            <span className="font-medium text-slate-600 dark:text-slate-400">Destination URL</span>
            <input
              type="url"
              value={urlVal}
              onChange={(e) => setUrlVal(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-[#0b0d14]"
            />
          </label>
        )}

        {mode === 'text' && (
          <label className="block space-y-1">
            <span className="font-medium text-slate-600 dark:text-slate-400">Plain Text</span>
            <textarea
              rows={3}
              value={textVal}
              onChange={(e) => setTextVal(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm dark:border-slate-700 dark:bg-[#0b0d14]"
            />
          </label>
        )}

        {mode === 'wifi' && (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <label className="space-y-1">
              <span className="font-medium text-slate-600 dark:text-slate-400">Network Name (SSID)</span>
              <input
                type="text"
                value={wifiSsid}
                onChange={(e) => setWifiSsid(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-[#0b0d14]"
              />
            </label>
            <label className="space-y-1">
              <span className="font-medium text-slate-600 dark:text-slate-400">Password</span>
              <input
                type="text"
                value={wifiPass}
                onChange={(e) => setWifiPass(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-[#0b0d14]"
              />
            </label>
            <label className="space-y-1">
              <span className="font-medium text-slate-600 dark:text-slate-400">Security</span>
              <select
                value={wifiSec}
                onChange={(e) => setWifiSec(e.target.value as typeof wifiSec)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-sm dark:border-slate-700 dark:bg-[#0b0d14]"
              >
                <option value="WPA">WPA/WPA2</option>
                <option value="WEP">WEP</option>
                <option value="nopass">Open (No Password)</option>
              </select>
            </label>
          </div>
        )}

        {mode === 'vcard' && (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <input
              type="text"
              value={vName}
              onChange={(e) => setVName(e.target.value)}
              placeholder="Full Name"
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-[#0b0d14]"
            />
            <input
              type="text"
              value={vPhone}
              onChange={(e) => setVPhone(e.target.value)}
              placeholder="Phone"
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-[#0b0d14]"
            />
            <input
              type="email"
              value={vEmail}
              onChange={(e) => setVEmail(e.target.value)}
              placeholder="Email"
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-[#0b0d14]"
            />
          </div>
        )}

        <div className="grid grid-cols-3 gap-3 pt-1">
          <label className="space-y-1">
            <span className="font-medium text-slate-600 dark:text-slate-400">Foreground</span>
            <input
              type="color"
              value={fg}
              onChange={(e) => setFg(e.target.value)}
              className="h-9 w-full cursor-pointer rounded-lg border border-slate-200 dark:border-slate-700"
            />
          </label>
          <label className="space-y-1">
            <span className="font-medium text-slate-600 dark:text-slate-400">Background</span>
            <input
              type="color"
              value={bg}
              onChange={(e) => setBg(e.target.value)}
              className="h-9 w-full cursor-pointer rounded-lg border border-slate-200 dark:border-slate-700"
            />
          </label>
          <label className="space-y-1">
            <span className="font-medium text-slate-600 dark:text-slate-400">Error Correction</span>
            <select
              value={ecLevel}
              onChange={(e) => setEcLevel(e.target.value as typeof ecLevel)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 dark:border-slate-700 dark:bg-[#0b0d14]"
            >
              <option value="L">Low (7%)</option>
              <option value="M">Medium (15%)</option>
              <option value="Q">Quartile (25%)</option>
              <option value="H">High (30%)</option>
            </select>
          </label>
        </div>

        {/* Custom Frame Banner Controls */}
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 p-3 dark:border-slate-800">
          <label className="flex items-center gap-2 font-medium text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={includeFrame}
              onChange={(e) => setIncludeFrame(e.target.checked)}
              className="rounded accent-indigo-600"
            />
            Add Framed Callout Banner
          </label>
          {includeFrame && (
            <input
              type="text"
              maxLength={22}
              value={frameLabel}
              onChange={(e) => setFrameLabel(e.target.value)}
              placeholder="SCAN ME"
              aria-label="QR banner text"
              className="flex-1 min-w-[140px] rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide dark:border-slate-700 dark:bg-[#0b0d14]"
            />
          )}
        </div>
      </div>

      <div className="flex flex-col items-center justify-center gap-4 rounded-xl bg-slate-100 p-6 lg:col-span-5 dark:bg-[#0b0d14]">
        {pngUrl && (
          <div
            className="flex flex-col items-center rounded-2xl border border-slate-200 p-4 shadow-md dark:border-slate-700"
            style={{ backgroundColor: bg }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={pngUrl}
              alt="Generated QR code"
              className="h-48 w-48 rounded-lg object-contain"
            />
            {includeFrame && frameLabel.trim() && (
              <div
                className="mt-3 w-full rounded-xl px-4 py-2 text-center text-sm font-bold tracking-wider"
                style={{ backgroundColor: fg, color: bg }}
              >
                {frameLabel.trim()}
              </div>
            )}
          </div>
        )}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={downloadPng}
            disabled={!pngUrl}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            <Download className="h-3.5 w-3.5" /> {includeFrame ? 'Framed PNG' : 'PNG'}
          </button>
          <button
            type="button"
            onClick={downloadSvg}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:border-indigo-400 dark:border-slate-700 dark:bg-[#131622] dark:text-white"
          >
            <Download className="h-3.5 w-3.5" /> SVG Vector
          </button>
        </div>
      </div>
    </div>
  );
}

// 43. TEXT DIFFERENCE CHECKER
export function TextDiffTool() {
  const [original, setOriginal] = useState(
    'ShareTara helps international creators design greeting cards and social graphics.\nAll photos stay private inside your browser.'
  );
  const [modified, setModified] = useState(
    'ShareTara helps international users design greeting cards, posters, and social graphics.\nAll uploaded photos stay 100% private inside your local browser.'
  );
  const [diffMode, setDiffMode] = useState<'words' | 'lines'>('words');
  const [viewLayout, setViewLayout] = useState<'inline' | 'split'>('inline');
  const [ignoreCase, setIgnoreCase] = useState(false);

  const parts = useMemo(() => {
    if (diffMode === 'lines') {
      return diffLines(
        ignoreCase ? original.toLowerCase() : original,
        ignoreCase ? modified.toLowerCase() : modified
      );
    }
    return diffWords(original, modified, { ignoreCase });
  }, [original, modified, diffMode, ignoreCase]);

  const stats = useMemo(() => {
    let added = 0;
    let removed = 0;
    for (const p of parts) {
      const count = p.count ?? p.value.length;
      if (p.added) added += count;
      if (p.removed) removed += count;
    }
    return { added, removed };
  }, [parts]);

  return (
    <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-[#131622]">
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setDiffMode('words')}
            className={cn(
              'rounded-lg px-3 py-1.5 font-semibold',
              diffMode === 'words' ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-[#0b0d14]'
            )}
          >
            Word Diff
          </button>
          <button
            type="button"
            onClick={() => setDiffMode('lines')}
            className={cn(
              'rounded-lg px-3 py-1.5 font-semibold',
              diffMode === 'lines' ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-[#0b0d14]'
            )}
          >
            Line Diff
          </button>
          <span className="mx-1 text-slate-300 dark:text-slate-700">|</span>
          <button
            type="button"
            onClick={() => setViewLayout('inline')}
            className={cn(
              'rounded-lg px-3 py-1.5 font-semibold',
              viewLayout === 'inline' ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-[#0b0d14]'
            )}
          >
            Unified View
          </button>
          <button
            type="button"
            onClick={() => setViewLayout('split')}
            className={cn(
              'rounded-lg px-3 py-1.5 font-semibold',
              viewLayout === 'split' ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-[#0b0d14]'
            )}
          >
            Side-by-Side
          </button>
          <label className="ml-2 flex items-center gap-1.5">
            <input
              type="checkbox"
              checked={ignoreCase}
              onChange={(e) => setIgnoreCase(e.target.checked)}
              className="rounded accent-indigo-600"
            />
            Ignore Case
          </label>
        </div>

        <button
          type="button"
          onClick={() => {
            const tmp = original;
            setOriginal(modified);
            setModified(tmp);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 font-medium dark:border-slate-700"
        >
          <ArrowLeftRight className="h-3.5 w-3.5" /> Swap Texts
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <label className="space-y-1 text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-400">Original Text</span>
          <textarea
            rows={5}
            value={original}
            onChange={(e) => setOriginal(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-xs dark:border-slate-700 dark:bg-[#0b0d14]"
          />
        </label>
        <label className="space-y-1 text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-400">Modified Text</span>
          <textarea
            rows={5}
            value={modified}
            onChange={(e) => setModified(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-xs dark:border-slate-700 dark:bg-[#0b0d14]"
          />
        </label>
      </div>

      <div className="flex items-center gap-4 text-xs font-mono tabular-nums">
        <span className="font-semibold text-emerald-700 dark:text-emerald-400">
          + {stats.added} added
        </span>
        <span className="font-semibold text-rose-700 dark:text-rose-400">
          − {stats.removed} removed
        </span>
      </div>

      {viewLayout === 'inline' ? (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap dark:border-slate-800 dark:bg-[#0b0d14]">
          {parts.map((part, idx) => (
            <span
              key={idx}
              className={cn(
                part.added &&
                  'rounded bg-emerald-100 px-0.5 text-emerald-900 dark:bg-emerald-950/70 dark:text-emerald-200',
                part.removed &&
                  'rounded bg-rose-100 px-0.5 text-rose-900 line-through dark:bg-rose-950/70 dark:text-rose-200'
              )}
            >
              {part.added ? `+${part.value}` : part.removed ? `-${part.value}` : part.value}
            </span>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap dark:border-slate-800 dark:bg-[#0b0d14]">
            <p className="mb-2 font-sans text-[11px] font-semibold text-rose-600 dark:text-rose-400">
              Original (Removed Highlighted)
            </p>
            {parts
              .filter((p) => !p.added)
              .map((part, idx) => (
                <span
                  key={idx}
                  className={cn(
                    part.removed &&
                      'rounded bg-rose-100 px-0.5 text-rose-900 line-through dark:bg-rose-950/70 dark:text-rose-200'
                  )}
                >
                  {part.value}
                </span>
              ))}
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap dark:border-slate-800 dark:bg-[#0b0d14]">
            <p className="mb-2 font-sans text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
              Modified (Added Highlighted)
            </p>
            {parts
              .filter((p) => !p.removed)
              .map((part, idx) => (
                <span
                  key={idx}
                  className={cn(
                    part.added &&
                      'rounded bg-emerald-100 px-0.5 text-emerald-900 dark:bg-emerald-950/70 dark:text-emerald-200'
                  )}
                >
                  {part.value}
                </span>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}

// 44. DUPLICATE LINE REMOVER
export function DuplicateLineRemoverTool() {
  const [input, setInput] = useState(
    'Toronto\nLondon\nSydney\nToronto\nNew York\n  London  \nDublin\n\nAuckland\nSydney'
  );
  const [ignoreCase, setIgnoreCase] = useState(true);
  const [trimLines, setTrimLines] = useState(true);
  const [removeEmpty, setRemoveEmpty] = useState(true);
  const [sortMode, setSortMode] = useState<'keep' | 'az' | 'za'>('keep');
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    const rawLines = input.split(/\r?\n/);
    const seen = new Set<string>();
    const unique: string[] = [];

    for (const raw of rawLines) {
      const line = trimLines ? raw.trim() : raw;
      if (removeEmpty && line.length === 0) continue;
      const key = ignoreCase ? line.toLowerCase() : line;
      if (!seen.has(key)) {
        seen.add(key);
        unique.push(line);
      }
    }

    if (sortMode === 'az') unique.sort((a, b) => a.localeCompare(b));
    else if (sortMode === 'za') unique.sort((a, b) => b.localeCompare(a));

    return {
      total: rawLines.length,
      uniqueCount: unique.length,
      removedCount: Math.max(0, rawLines.length - unique.length),
      text: unique.join('\n'),
    };
  }, [input, ignoreCase, trimLines, removeEmpty, sortMode]);

  const downloadTxt = () => {
    const blob = new Blob([result.text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cleaned-lines.txt';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-[#131622]">
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-1.5">
            <input
              type="checkbox"
              checked={ignoreCase}
              onChange={(e) => setIgnoreCase(e.target.checked)}
              className="rounded accent-indigo-600"
            />
            Case-insensitive
          </label>
          <label className="flex items-center gap-1.5">
            <input
              type="checkbox"
              checked={trimLines}
              onChange={(e) => setTrimLines(e.target.checked)}
              className="rounded accent-indigo-600"
            />
            Trim spaces
          </label>
          <label className="flex items-center gap-1.5">
            <input
              type="checkbox"
              checked={removeEmpty}
              onChange={(e) => setRemoveEmpty(e.target.checked)}
              className="rounded accent-indigo-600"
            />
            Remove blank lines
          </label>
        </div>

        <select
          aria-label="Sort order"
          value={sortMode}
          onChange={(e) => setSortMode(e.target.value as typeof sortMode)}
          className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 dark:border-slate-700 dark:bg-[#0b0d14]"
        >
          <option value="keep">Keep Original Order</option>
          <option value="az">Sort A → Z</option>
          <option value="za">Sort Z → A</option>
        </select>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <label className="space-y-1 text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-400">
            Input Lines ({result.total})
          </span>
          <textarea
            rows={8}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-xs dark:border-slate-700 dark:bg-[#0b0d14]"
          />
        </label>
        <label className="space-y-1 text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-400">
            Unique Output ({result.uniqueCount} kept · {result.removedCount} removed)
          </span>
          <textarea
            rows={8}
            readOnly
            value={result.text}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-xs dark:border-slate-700 dark:bg-[#0b0d14]"
          />
        </label>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={async () => {
            await navigator.clipboard.writeText(result.text);
            setCopied(true);
            setTimeout(() => setCopied(false), 1600);
          }}
          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? 'Copied Clean List' : 'Copy Unique Lines'}
        </button>
        <button
          type="button"
          onClick={downloadTxt}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold hover:border-indigo-400 dark:border-slate-700"
        >
          <Download className="h-3.5 w-3.5" /> Download .TXT
        </button>
      </div>
    </div>
  );
}

// 45. TYPING SPEED TEST
const PASSAGES: Record<'english' | 'tech' | 'quotes', string[]> = {
  english: [
    'Morning light drifted across the quiet harbor as ferries prepared for the first crossing. Travelers carried warm coffee cups onto the upper deck and watched the skyline brighten over calm water.',
    'Writing a thoughtful card takes only a few quiet minutes, yet people often keep handwritten notes in desk drawers for years because real words carry warmth across any distance.',
  ],
  tech: [
    'Modern web applications process images, canvas layers, and structured exports locally inside browser memory, protecting user privacy while keeping response times near instant.',
    'Clean typography, predictable keyboard shortcuts, and semantic HTML headings make creative software feel effortless across laptops, tablets, and mobile screens.',
  ],
  quotes: [
    'Simplicity is about subtracting the obvious and adding the meaningful. Every clear interface respects the reader’s attention and removes unnecessary friction from everyday work.',
    'Attention to detail is never wasted on small things; craftsmanship shows in spacing, contrast, alignment, and how reliably a tool works on the first try.',
  ],
};

export function TypingSpeedTestTool() {
  const [duration, setDuration] = useState<15 | 30 | 60>(30);
  const [category, setCategory] = useState<'english' | 'tech' | 'quotes'>('english');
  const [passageIdx, setPassageIdx] = useState(0);
  const [typed, setTyped] = useState('');
  const [timeLeft, setTimeLeft] = useState<number>(30);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const [bestWpm, setBestWpm] = useState<number>(0);

  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const passage = PASSAGES[category][passageIdx % PASSAGES[category].length];

  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem(`sharetara_wpm_best_${duration}`) || '0');
      Promise.resolve().then(() => setBestWpm(saved));
    } catch {
      Promise.resolve().then(() => setBestWpm(0));
    }
  }, [duration]);

  const resetTest = useCallback(
    (nextDur = duration) => {
      setTyped('');
      setTimeLeft(nextDur);
      setRunning(false);
      setFinished(false);
      setPassageIdx((i) => i + 1);
      setTimeout(() => inputRef.current?.focus(), 50);
    },
    [duration]
  );

  useEffect(() => {
    if (!running || finished) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          setFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [running, finished]);

  const metrics = useMemo(() => {
    let correct = 0;
    for (let i = 0; i < typed.length; i++) {
      if (typed[i] === passage[i]) correct++;
    }
    const mistakes = Math.max(0, typed.length - correct);
    const elapsedSec = Math.max(1, duration - timeLeft);
    const minutes = (finished ? duration : elapsedSec) / 60;
    const wpm = typed.length > 0 ? Math.round(correct / 5 / minutes) : 0;
    const cpm = typed.length > 0 ? Math.round(correct / minutes) : 0;
    const accuracy = typed.length > 0 ? Math.round((correct / typed.length) * 100) : 100;
    const progressPct = Math.min(100, Math.round((typed.length / Math.max(1, passage.length)) * 100));
    return { wpm, cpm, accuracy, correct, mistakes, progressPct };
  }, [typed, passage, duration, timeLeft, finished]);

  const effectiveBest = finished && metrics.wpm > bestWpm ? metrics.wpm : bestWpm;

  useEffect(() => {
    if (finished && metrics.wpm > bestWpm) {
      try {
        localStorage.setItem(`sharetara_wpm_best_${duration}`, String(metrics.wpm));
      } catch {
        // ignore
      }
    }
  }, [finished, metrics.wpm, bestWpm, duration]);

  const handleTyping = (val: string) => {
    if (finished) return;
    if (!running && val.length > 0) setRunning(true);
    setTyped(val.slice(0, passage.length));
    if (val.length >= passage.length) {
      setRunning(false);
      setFinished(true);
    }
  };

  return (
    <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-[#131622]">
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          {([15, 30, 60] as const).map((sec) => (
            <button
              key={sec}
              type="button"
              onClick={() => {
                setDuration(sec);
                resetTest(sec);
              }}
              className={cn(
                'rounded-lg px-3 py-1.5 font-semibold tabular-nums',
                duration === sec ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-[#0b0d14]'
              )}
            >
              {sec}s
            </button>
          ))}
          <select
            aria-label="Passage theme"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value as typeof category);
              resetTest(duration);
            }}
            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 dark:border-slate-700 dark:bg-[#0b0d14]"
          >
            <option value="english">Everyday English</option>
            <option value="tech">Tech &amp; Productivity</option>
            <option value="quotes">Classic Quotes</option>
          </select>
        </div>

        <button
          type="button"
          onClick={() => resetTest(duration)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 font-medium dark:border-slate-700"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Restart
        </button>
      </div>

      {/* Metrics Bar */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-center dark:border-slate-800 dark:bg-[#0b0d14]">
        <div>
          <p className="text-[11px] text-slate-500">Time</p>
          <p className="font-mono text-lg sm:text-xl font-bold tabular-nums text-indigo-600 dark:text-indigo-400">
            {timeLeft}s
          </p>
        </div>
        <div>
          <p className="text-[11px] text-slate-500">Speed</p>
          <p className="font-mono text-lg sm:text-xl font-bold tabular-nums">{metrics.wpm} WPM</p>
        </div>
        <div>
          <p className="text-[11px] text-slate-500">CPM</p>
          <p className="font-mono text-lg sm:text-xl font-bold tabular-nums">{metrics.cpm}</p>
        </div>
        <div>
          <p className="text-[11px] text-slate-500">Accuracy</p>
          <p className="font-mono text-lg sm:text-xl font-bold tabular-nums">{metrics.accuracy}%</p>
        </div>
        <div>
          <p className="text-[11px] text-slate-500">Errors</p>
          <p className="font-mono text-lg sm:text-xl font-bold tabular-nums text-rose-600 dark:text-rose-400">
            {metrics.mistakes}
          </p>
        </div>
        <div>
          <p className="text-[11px] text-slate-500">Best ({duration}s)</p>
          <p className="font-mono text-lg sm:text-xl font-bold tabular-nums">{effectiveBest}</p>
        </div>
      </div>

      {/* Passage Progress Bar */}
      <div className="space-y-1">
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <div
            className="h-full bg-indigo-600 transition-all duration-150"
            style={{ width: `${metrics.progressPct}%` }}
          />
        </div>
      </div>

      {/* Target Passage */}
      <div
        onClick={() => inputRef.current?.focus()}
        className="cursor-text rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-base leading-relaxed dark:border-slate-800 dark:bg-[#0b0d14]"
      >
        {Array.from(passage).map((ch, idx) => {
          let cls = 'text-slate-400 dark:text-slate-500';
          if (idx < typed.length) {
            cls =
              typed[idx] === ch
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300';
          } else if (idx === typed.length && !finished) {
            cls = 'border-b-2 border-indigo-600 text-slate-900 dark:text-white';
          }
          return (
            <span key={idx} className={cls}>
              {ch}
            </span>
          );
        })}
      </div>

      <textarea
        ref={inputRef}
        rows={3}
        value={typed}
        disabled={finished}
        onChange={(e) => handleTyping(e.target.value)}
        placeholder="Click here and start typing the passage above..."
        className="w-full rounded-xl border border-slate-200 bg-white p-3 font-mono text-sm focus:border-indigo-500 focus:outline-none disabled:opacity-60 dark:border-slate-700 dark:bg-[#0b0d14]"
      />
    </div>
  );
}
