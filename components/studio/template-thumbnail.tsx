'use client';

import React from 'react';
import type { CardTemplate, ImageLayer, ShapeLayer, StickerLayer, TextLayer } from '@/types/studio';

interface TemplateThumbnailProps {
  template: CardTemplate;
  className?: string;
}

export function TemplateThumbnail({ template, className = '' }: TemplateThumbnailProps) {
  const { width, height, background, layers } = template;

  const bgStyle: React.CSSProperties =
    background.type === 'gradient'
      ? {
          backgroundImage: `linear-gradient(${background.gradientAngle}deg, ${background.gradientFrom}, ${background.gradientTo})`,
        }
      : {
          backgroundColor: background.color,
        };

  return (
    <div
      className={`relative w-full overflow-hidden select-none ${className}`}
      style={{
        aspectRatio: `${width} / ${height}`,
        ...bgStyle,
      }}
    >
      {/* Subtle Border Preview */}
      {background.borderStyle !== 'none' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[3%]"
          style={{
            border: `1.5px ${background.borderStyle === 'dashed' ? 'dashed' : 'solid'} ${background.borderColor}`,
          }}
        />
      )}

      {/* Render scaled layers proportionally */}
      {layers.map((layer) => {
        if (!layer.visible) return null;
        const left = `${(layer.x / width) * 100}%`;
        const top = `${(layer.y / height) * 100}%`;
        const w = `${(layer.width / width) * 100}%`;
        const h = `${(layer.height / height) * 100}%`;

        if (layer.type === 'shape') {
          const s = layer as ShapeLayer;
          const borderRadius =
            s.shape === 'circle'
              ? '9999px'
              : s.shape === 'arch'
              ? '9999px 9999px 0 0'
              : `${Math.min(16, s.borderRadius / 3)}px`;
          return (
            <div
              key={layer.id}
              aria-hidden="true"
              style={{
                position: 'absolute',
                left,
                top,
                width: w,
                height: h,
                backgroundColor: s.fill === 'transparent' ? 'transparent' : s.fill,
                border: s.strokeWidth > 0 ? `1px solid ${s.stroke}` : undefined,
                borderRadius,
                opacity: layer.opacity,
              }}
            />
          );
        }

        if (layer.type === 'image') {
          const img = layer as ImageLayer;
          return (
            <div
              key={layer.id}
              aria-hidden="true"
              className="overflow-hidden flex items-center justify-center"
              style={{
                position: 'absolute',
                left,
                top,
                width: w,
                height: h,
                borderRadius: `${Math.min(14, img.borderRadius / 3)}px`,
                border: img.borderWidth > 0 ? `1.5px solid ${img.borderColor}` : undefined,
                background: 'rgba(255,255,255,0.18)',
                opacity: layer.opacity,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.src}
                alt=""
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          );
        }

        if (layer.type === 'sticker') {
          const st = layer as StickerLayer;
          return (
            <div
              key={layer.id}
              aria-hidden="true"
              className="flex items-center justify-center leading-none"
              style={{
                position: 'absolute',
                left,
                top,
                width: w,
                height: h,
                fontSize: 'clamp(12px, 2vw, 24px)',
                opacity: layer.opacity,
              }}
            >
              {st.emoji}
            </div>
          );
        }

        const t = layer as TextLayer;
        const scaledPx = Math.max(6, Math.round((t.fontSize / width) * 210));
        return (
          <div
            key={layer.id}
            style={{
              position: 'absolute',
              left,
              top,
              width: w,
              height: h,
              color: t.color,
              fontFamily: t.fontFamily,
              fontWeight: t.fontWeight,
              fontStyle: t.fontStyle,
              textAlign: t.textAlign,
              fontSize: `${scaledPx}px`,
              lineHeight: t.lineHeight,
              display: 'flex',
              alignItems: 'center',
              justifyContent:
                t.textAlign === 'left'
                  ? 'flex-start'
                  : t.textAlign === 'right'
                  ? 'flex-end'
                  : 'center',
              overflow: 'hidden',
              opacity: layer.opacity,
            }}
          >
            <span className="line-clamp-3 w-full">{t.text}</span>
          </div>
        );
      })}
    </div>
  );
}
