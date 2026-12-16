import React from 'react';
import { Sparkles, Share2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BrandLogoProps {
  className?: string;
  compact?: boolean;
}

export function BrandLogo({ className, compact = false }: BrandLogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5 whitespace-nowrap shrink-0', className)}>
      <span
        aria-hidden="true"
        className="relative inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 via-violet-600 to-blue-600 text-white shadow-sm"
      >
        <Sparkles className="h-4 w-4" />
        <Share2 className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-white p-0.5 text-indigo-700 dark:bg-slate-900 dark:text-indigo-300" />
      </span>
      {!compact && (
        <span className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white">
          Share<span className="text-indigo-600 dark:text-indigo-400">Tara</span>
        </span>
      )}
    </span>
  );
}
