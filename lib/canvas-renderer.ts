import type {
  CanvasBackground,
  CanvasLayer,
  ImageFilterType,
  ImageLayer,
  ShapeLayer,
  StickerLayer,
  TextLayer,
} from '@/types/studio';

export type SurpriseEffect = 'none' | 'confetti' | 'snow' | 'sparkles';

function resolveFontFamily(cssVarFont: string): string {
  if (cssVarFont.includes('playfair')) return '"Playfair Display", Georgia, serif';
  if (cssVarFont.includes('fraunces')) return '"Fraunces", Georgia, serif';
  if (cssVarFont.includes('lora')) return '"Lora", Georgia, serif';
  if (cssVarFont.includes('outfit')) return '"Outfit", sans-serif';
  if (cssVarFont.includes('oswald')) return '"Oswald", sans-serif';
  if (cssVarFont.includes('script')) return '"Dancing Script", cursive';
  if (cssVarFont.includes('caveat')) return '"Caveat", cursive';
  return '"DM Sans", sans-serif';
}

function getCssFilter(filter: ImageFilterType): string {
  switch (filter) {
    case 'warm':
      return 'sepia(0.28) saturate(1.25) brightness(1.04)';
    case 'cool':
      return 'hue-rotate(12deg) saturate(0.95) brightness(1.03) contrast(1.05)';
    case 'bw':
      return 'grayscale(1) contrast(1.1)';
    case 'vintage':
      return 'sepia(0.45) contrast(0.92) brightness(0.96)';
    case 'vivid':
      return 'saturate(1.4) contrast(1.1)';
    default:
      return 'none';
  }
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function drawArchPath(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  const r = w / 2;
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + r);
  ctx.arc(x + r, y + r, r, Math.PI, 0, false);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
}

function drawStarPath(ctx: CanvasRenderingContext2D, cx: number, cy: number, outerR: number, innerR: number, points = 5) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (Math.PI / points) * i - Math.PI / 2;
    const px = cx + Math.cos(angle) * r;
    const py = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

function drawHeartPath(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  const topCurveHeight = h * 0.3;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y + h);
  ctx.bezierCurveTo(x, y + h * 0.65, x, y + topCurveHeight, x + w / 2, y + topCurveHeight);
  ctx.bezierCurveTo(x + w, y + topCurveHeight, x + w, y + h * 0.65, x + w / 2, y + h);
  ctx.closePath();
}

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

function wrapTextLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const paragraphs = text.split('\n');
  const lines: string[] = [];
  for (const para of paragraphs) {
    if (!para.trim()) {
      lines.push('');
      continue;
    }
    const words = para.split(/\s+/);
    let current = '';
    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (ctx.measureText(candidate).width > maxWidth && current) {
        lines.push(current);
        current = word;
      } else {
        current = candidate;
      }
    }
    if (current) lines.push(current);
  }
  return lines;
}

function drawSurpriseParticles(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  effect: SurpriseEffect,
  frameIndex: number,
  totalFrames: number
) {
  if (effect === 'none') return;
  const progress = frameIndex / Math.max(1, totalFrames);
  const count = 36;
  const colors = ['#6366f1', '#f59e0b', '#ec4899', '#38bdf8', '#10b981', '#ffffff'];

  for (let i = 0; i < count; i++) {
    const seedX = ((i * 197 + 31) % 100) / 100;
    const seedY = ((i * 313 + 73) % 100) / 100;
    const x = seedX * width + Math.sin((progress * Math.PI * 2) + i) * 24;
    const y = ((seedY + progress) % 1) * height;

    ctx.save();
    if (effect === 'snow') {
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      ctx.beginPath();
      ctx.arc(x, y, 4 + (i % 6), 0, Math.PI * 2);
      ctx.fill();
    } else if (effect === 'confetti') {
      ctx.translate(x, y);
      ctx.rotate(progress * Math.PI * 4 + i);
      ctx.fillStyle = colors[i % colors.length];
      ctx.fillRect(-7, -4, 14, 8);
    } else if (effect === 'sparkles') {
      const pulse = 0.5 + 0.5 * Math.sin(progress * Math.PI * 4 + i);
      ctx.fillStyle = `rgba(253, 224, 71, ${0.35 + pulse * 0.65})`;
      drawStarPath(ctx, x, y, 10 * pulse + 4, 4 * pulse + 2, 4);
      ctx.fill();
    }
    ctx.restore();
  }
}

export async function renderDesignToCanvas(
  canvas: HTMLCanvasElement,
  width: number,
  height: number,
  background: CanvasBackground,
  layers: CanvasLayer[],
  surpriseEffect: SurpriseEffect = 'none',
  frameIndex = 0,
  totalFrames = 1
): Promise<void> {
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.clearRect(0, 0, width, height);

  // 1. Background fill
  if (background.type === 'gradient') {
    const rad = ((background.gradientAngle || 135) * Math.PI) / 180;
    const cx = width / 2;
    const cy = height / 2;
    const len = Math.hypot(width, height) / 2;
    const grad = ctx.createLinearGradient(
      cx - Math.cos(rad) * len,
      cy - Math.sin(rad) * len,
      cx + Math.cos(rad) * len,
      cy + Math.sin(rad) * len
    );
    grad.addColorStop(0, background.gradientFrom);
    grad.addColorStop(1, background.gradientTo);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
  } else {
    ctx.fillStyle = background.color;
    ctx.fillRect(0, 0, width, height);
  }

  // Optional background image
  if (background.type === 'image' && background.imageUrl) {
    try {
      const bgImg = await loadImageElement(background.imageUrl);
      const scale = Math.max(width / bgImg.width, height / bgImg.height);
      const dw = bgImg.width * scale;
      const dh = bgImg.height * scale;
      ctx.drawImage(bgImg, (width - dw) / 2, (height - dh) / 2, dw, dh);
    } catch {
      // fallback to solid background color already drawn
    }
  }

  // 2. Background pattern overlay
  if (background.pattern && background.pattern !== 'none') {
    ctx.save();
    ctx.globalAlpha = background.patternOpacity ?? 0.14;
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#ffffff';
    if (background.pattern === 'dots') {
      const step = 48;
      for (let x = 24; x < width; x += step) {
        for (let y = 24; y < height; y += step) {
          ctx.beginPath();
          ctx.arc(x, y, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (background.pattern === 'grid') {
      const step = 64;
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
    } else if (background.pattern === 'stripes') {
      ctx.lineWidth = 12;
      for (let i = -height; i < width + height; i += 44) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i + height, height);
        ctx.stroke();
      }
    } else if (background.pattern === 'snow') {
      for (let i = 0; i < 55; i++) {
        const px = ((i * 173 + 19) % 100) / 100 * width;
        const py = ((i * 271 + 43) % 100) / 100 * height;
        ctx.beginPath();
        ctx.arc(px, py, 3 + (i % 5), 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (background.pattern === 'confetti') {
      const palette = ['#fde047', '#f472b6', '#38bdf8', '#a78bfa', '#ffffff'];
      for (let i = 0; i < 48; i++) {
        const px = ((i * 157 + 29) % 100) / 100 * width;
        const py = ((i * 223 + 61) % 100) / 100 * height;
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate((i * 37 * Math.PI) / 180);
        ctx.fillStyle = palette[i % palette.length];
        ctx.fillRect(-8, -3, 16, 6);
        ctx.restore();
      }
    }
    ctx.restore();
  }

  // 3. Outer Card Border
  if (background.borderStyle && background.borderStyle !== 'none') {
    const inset = 28;
    const bw = background.borderWidth || 6;
    ctx.save();
    ctx.strokeStyle = background.borderColor;
    ctx.lineWidth = bw;
    if (background.borderStyle === 'dashed') {
      ctx.setLineDash([18, 12]);
    }
    ctx.strokeRect(inset, inset, width - inset * 2, height - inset * 2);
    if (background.borderStyle === 'double' || background.borderStyle === 'ornate') {
      ctx.setLineDash([]);
      ctx.lineWidth = Math.max(2, bw * 0.45);
      ctx.strokeRect(inset + 14, inset + 14, width - (inset + 14) * 2, height - (inset + 14) * 2);
    }
    ctx.restore();
  }

  // 4. Layers
  for (const layer of layers) {
    if (!layer.visible) continue;
    ctx.save();
    ctx.globalAlpha = layer.opacity;
    const cx = layer.x + layer.width / 2;
    const cy = layer.y + layer.height / 2;
    ctx.translate(cx, cy);
    if (layer.rotation) ctx.rotate((layer.rotation * Math.PI) / 180);
    ctx.scale(layer.flipX ? -1 : 1, layer.flipY ? -1 : 1);
    ctx.translate(-layer.width / 2, -layer.height / 2);

    if (layer.shadow?.enabled) {
      ctx.shadowColor = layer.shadow.color;
      ctx.shadowBlur = layer.shadow.blur;
      ctx.shadowOffsetX = layer.shadow.offsetX;
      ctx.shadowOffsetY = layer.shadow.offsetY;
    }

    if (layer.type === 'shape') {
      const s = layer as ShapeLayer;
      ctx.fillStyle = s.fill;
      ctx.strokeStyle = s.stroke;
      ctx.lineWidth = s.strokeWidth;

      if (s.shape === 'circle') {
        ctx.beginPath();
        ctx.ellipse(s.width / 2, s.height / 2, s.width / 2, s.height / 2, 0, 0, Math.PI * 2);
        if (s.fill !== 'transparent') ctx.fill();
        if (s.strokeWidth > 0) ctx.stroke();
      } else if (s.shape === 'arch') {
        drawArchPath(ctx, 0, 0, s.width, s.height);
        if (s.fill !== 'transparent') ctx.fill();
        if (s.strokeWidth > 0) ctx.stroke();
      } else if (s.shape === 'star') {
        const r = Math.min(s.width, s.height) / 2;
        drawStarPath(ctx, s.width / 2, s.height / 2, r, r * 0.45, 5);
        if (s.fill !== 'transparent') ctx.fill();
        if (s.strokeWidth > 0) ctx.stroke();
      } else if (s.shape === 'heart') {
        drawHeartPath(ctx, 0, 0, s.width, s.height);
        if (s.fill !== 'transparent') ctx.fill();
        if (s.strokeWidth > 0) ctx.stroke();
      } else {
        drawRoundedRectPath(ctx, 0, 0, s.width, s.height, s.borderRadius || 0);
        if (s.fill !== 'transparent') ctx.fill();
        if (s.strokeWidth > 0) ctx.stroke();
      }
    } else if (layer.type === 'image') {
      const imgLayer = layer as ImageLayer;
      try {
        const img = await loadImageElement(imgLayer.src);
        ctx.save();
        drawRoundedRectPath(ctx, 0, 0, imgLayer.width, imgLayer.height, imgLayer.borderRadius || 0);
        ctx.clip();
        ctx.filter = getCssFilter(imgLayer.filter);

        const baseScale =
          imgLayer.objectFit === 'contain'
            ? Math.min(imgLayer.width / img.width, imgLayer.height / img.height)
            : Math.max(imgLayer.width / img.width, imgLayer.height / img.height);
        const scale = baseScale * (imgLayer.cropZoom || 1);
        const dw = img.width * scale;
        const dh = img.height * scale;
        const dx = (imgLayer.width - dw) / 2 + (imgLayer.cropX || 0);
        const dy = (imgLayer.height - dh) / 2 + (imgLayer.cropY || 0);
        ctx.drawImage(img, dx, dy, dw, dh);
        ctx.restore();

        if (imgLayer.borderWidth > 0) {
          ctx.save();
          ctx.strokeStyle = imgLayer.borderColor;
          ctx.lineWidth = imgLayer.borderWidth;
          drawRoundedRectPath(ctx, 0, 0, imgLayer.width, imgLayer.height, imgLayer.borderRadius || 0);
          ctx.stroke();
          ctx.restore();
        }
      } catch {
        ctx.fillStyle = '#e2e8f0';
        drawRoundedRectPath(ctx, 0, 0, imgLayer.width, imgLayer.height, imgLayer.borderRadius || 0);
        ctx.fill();
      }
    } else if (layer.type === 'sticker') {
      const st = layer as StickerLayer;
      ctx.font = `${Math.round(Math.min(st.width, st.height) * 0.78)}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(st.emoji, st.width / 2, st.height / 2);
    } else if (layer.type === 'text') {
      const t = layer as TextLayer;
      if (t.backgroundColor && t.backgroundColor !== 'transparent') {
        ctx.fillStyle = t.backgroundColor;
        drawRoundedRectPath(ctx, 0, 0, t.width, t.height, t.borderRadius || 0);
        ctx.fill();
      }
      ctx.fillStyle = t.color;
      const fontFamily = resolveFontFamily(t.fontFamily);
      ctx.font = `${t.fontStyle} ${t.fontWeight} ${t.fontSize}px ${fontFamily}`;
      ctx.textBaseline = 'top';
      ctx.textAlign = t.textAlign;
      const pad = t.padding || 0;
      const maxTextW = Math.max(20, t.width - pad * 2);
      const lines = wrapTextLines(ctx, t.text, maxTextW);
      const linePx = t.fontSize * (t.lineHeight || 1.2);
      const totalH = lines.length * linePx;
      let startY = Math.max(pad, (t.height - totalH) / 2);
      const anchorX =
        t.textAlign === 'left' ? pad : t.textAlign === 'right' ? t.width - pad : t.width / 2;

      for (const line of lines) {
        ctx.fillText(line, anchorX, startY);
        startY += linePx;
      }
    }

    ctx.restore();
  }

  // 5. Surprise Animation Overlay
  drawSurpriseParticles(ctx, width, height, surpriseEffect, frameIndex, totalFrames);
}

// Pure TypeScript Animated GIF89a Encoder (256-color quantized palette + LZW stream)
function encodeCanvasFramesToGif(frames: ImageData[], delayCs = 10): Uint8Array {
  const width = frames[0].width;
  const height = frames[0].height;
  const out: number[] = [];

  const pushStr = (s: string) => {
    for (let i = 0; i < s.length; i++) out.push(s.charCodeAt(i));
  };
  const pushU16 = (v: number) => {
    out.push(v & 0xff, (v >> 8) & 0xff);
  };

  // Build uniform 6-6-6 RGB palette (216 colors + 40 grays = 256)
  const palette = new Uint8Array(256 * 3);
  let pIdx = 0;
  for (let r = 0; r < 6; r++) {
    for (let g = 0; g < 6; g++) {
      for (let b = 0; b < 6; b++) {
        palette[pIdx++] = Math.round((r / 5) * 255);
        palette[pIdx++] = Math.round((g / 5) * 255);
        palette[pIdx++] = Math.round((b / 5) * 255);
      }
    }
  }
  for (let i = 216; i < 256; i++) {
    const v = Math.round(((i - 216) / 39) * 255);
    palette[pIdx++] = v;
    palette[pIdx++] = v;
    palette[pIdx++] = v;
  }

  // Header & Logical Screen Descriptor
  pushStr('GIF89a');
  pushU16(width);
  pushU16(height);
  out.push(0xf7, 0x00, 0x00); // Global color table: 256 colors (2^(7+1))
  for (let i = 0; i < palette.length; i++) out.push(palette[i]);

  // Netscape looping application extension
  out.push(0x21, 0xff, 0x0b);
  pushStr('NETSCAPE2.0');
  out.push(0x03, 0x01, 0x00, 0x00, 0x00);

  for (const img of frames) {
    // Graphic Control Extension
    out.push(0x21, 0xf9, 0x04, 0x04);
    pushU16(delayCs);
    out.push(0x00, 0x00);

    // Image Descriptor
    out.push(0x2c);
    pushU16(0);
    pushU16(0);
    pushU16(width);
    pushU16(height);
    out.push(0x00);

    // Map RGBA pixels to 6-6-6 palette index
    const pixels = img.data;
    const indices = new Uint8Array(width * height);
    for (let i = 0, j = 0; i < pixels.length; i += 4, j++) {
      const r = Math.min(5, Math.round((pixels[i] / 255) * 5));
      const g = Math.min(5, Math.round((pixels[i + 1] / 255) * 5));
      const b = Math.min(5, Math.round((pixels[i + 2] / 255) * 5));
      indices[j] = r * 36 + g * 6 + b;
    }

    // LZW Compression (min code size = 8)
    const minCodeSize = 8;
    out.push(minCodeSize);
    const clearCode = 256;
    const eoiCode = 257;

    let dict = new Map<string, number>();
    const resetDict = () => {
      dict = new Map<string, number>();
      for (let i = 0; i < 256; i++) dict.set(String(i), i);
    };

    let codeSize = 9;
    let nextCode = 258;
    let bitBuffer = 0;
    let bitCount = 0;
    const bytes: number[] = [];

    const writeBits = (code: number, size: number) => {
      bitBuffer |= code << bitCount;
      bitCount += size;
      while (bitCount >= 8) {
        bytes.push(bitBuffer & 0xff);
        bitBuffer >>= 8;
        bitCount -= 8;
      }
    };

    resetDict();
    writeBits(clearCode, codeSize);

    let prefix = String(indices[0]);
    for (let i = 1; i < indices.length; i++) {
      const ch = String(indices[i]);
      const combined = `${prefix},${ch}`;
      if (dict.has(combined)) {
        prefix = combined;
      } else {
        writeBits(dict.get(prefix)!, codeSize);
        if (nextCode < 4096) {
          dict.set(combined, nextCode++);
          if (nextCode > (1 << codeSize) && codeSize < 12) {
            codeSize++;
          }
        } else {
          writeBits(clearCode, codeSize);
          resetDict();
          codeSize = 9;
          nextCode = 258;
        }
        prefix = ch;
      }
    }
    writeBits(dict.get(prefix)!, codeSize);
    writeBits(eoiCode, codeSize);
    if (bitCount > 0) bytes.push(bitBuffer & 0xff);

    // Emit sub-blocks (max 255 bytes each)
    for (let offset = 0; offset < bytes.length; offset += 255) {
      const chunkLen = Math.min(255, bytes.length - offset);
      out.push(chunkLen);
      for (let k = 0; k < chunkLen; k++) out.push(bytes[offset + k]);
    }
    out.push(0x00); // Block terminator
  }

  out.push(0x3b); // GIF trailer
  return new Uint8Array(out);
}

export async function exportAnimatedGifBlob(
  width: number,
  height: number,
  background: CanvasBackground,
  layers: CanvasLayer[],
  effect: SurpriseEffect
): Promise<Blob> {
  // Render at crisp social resolution (max 540px wide) for instant browser encoding
  const maxDim = 540;
  const scale = Math.min(1, maxDim / Math.max(width, height));
  const targetW = Math.max(200, Math.round(width * scale));
  const targetH = Math.max(200, Math.round(height * scale));

  const tempFull = document.createElement('canvas');
  const tempSmall = document.createElement('canvas');
  tempSmall.width = targetW;
  tempSmall.height = targetH;
  const smallCtx = tempSmall.getContext('2d', { willReadFrequently: true })!;

  const activeEffect: SurpriseEffect = effect === 'none' ? 'sparkles' : effect;
  const totalFrames = 10;
  const frames: ImageData[] = [];

  for (let i = 0; i < totalFrames; i++) {
    await renderDesignToCanvas(tempFull, width, height, background, layers, activeEffect, i, totalFrames);
    smallCtx.clearRect(0, 0, targetW, targetH);
    smallCtx.drawImage(tempFull, 0, 0, targetW, targetH);
    frames.push(smallCtx.getImageData(0, 0, targetW, targetH));
  }

  const gifBytes = encodeCanvasFramesToGif(frames, 12);
  const copy = new Uint8Array(gifBytes.length);
  copy.set(gifBytes);
  return new Blob([copy.buffer], { type: 'image/gif' });
}

export async function exportAnimatedVideoBlob(
  width: number,
  height: number,
  background: CanvasBackground,
  layers: CanvasLayer[],
  effect: SurpriseEffect
): Promise<{ blob: Blob; ext: 'mp4' | 'webm' }> {
  const maxDim = 900;
  const scale = Math.min(1, maxDim / Math.max(width, height));
  const targetW = Math.round(width * scale);
  const targetH = Math.round(height * scale);

  const canvas = document.createElement('canvas');
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext('2d')!;

  const fullCanvas = document.createElement('canvas');

  const mimeCandidates = [
    { mime: 'video/mp4;codecs=avc1', ext: 'mp4' as const },
    { mime: 'video/mp4', ext: 'mp4' as const },
    { mime: 'video/webm;codecs=vp9', ext: 'webm' as const },
    { mime: 'video/webm', ext: 'webm' as const },
  ];

  const supported =
    typeof MediaRecorder !== 'undefined'
      ? mimeCandidates.find((c) => MediaRecorder.isTypeSupported(c.mime))
      : undefined;

  if (!supported || typeof canvas.captureStream !== 'function') {
    throw new Error('Browser video recording is not supported on this device.');
  }

  const stream = canvas.captureStream(20);
  const recorder = new MediaRecorder(stream, { mimeType: supported.mime });
  const chunks: BlobPart[] = [];

  recorder.ondataavailable = (e) => {
    if (e.data && e.data.size > 0) chunks.push(e.data);
  };

  const stopped = new Promise<void>((resolve) => {
    recorder.onstop = () => resolve();
  });

  recorder.start();
  const activeEffect: SurpriseEffect = effect === 'none' ? 'confetti' : effect;
  const totalFrames = 24;

  for (let i = 0; i < totalFrames; i++) {
    await renderDesignToCanvas(fullCanvas, width, height, background, layers, activeEffect, i, totalFrames);
    ctx.clearRect(0, 0, targetW, targetH);
    ctx.drawImage(fullCanvas, 0, 0, targetW, targetH);
    await new Promise((r) => setTimeout(r, 90));
  }

  recorder.stop();
  await stopped;

  return {
    blob: new Blob(chunks, { type: supported.mime }),
    ext: supported.ext,
  };
}
