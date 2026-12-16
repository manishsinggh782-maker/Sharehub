'use client';

import React from 'react';
import dynamic from 'next/dynamic';

const DynamicCardStudio = dynamic(
  () => import('@/components/studio/card-studio').then((m) => m.CardStudio),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-[680px] items-center justify-center rounded-2xl border border-slate-200 bg-white text-sm text-slate-500 dark:border-slate-800 dark:bg-[#131622]">
        Loading Greeting Card Studio…
      </div>
    ),
  }
);

export function StudioPageClient({
  initialTemplateId,
  initialCategory,
  initialGreeting,
}: {
  initialTemplateId?: string;
  initialCategory?: string;
  initialGreeting?: string;
}) {
  return (
    <DynamicCardStudio
      initialTemplateId={initialTemplateId}
      initialTemplateCategory={initialCategory || 'All'}
      initialGreeting={initialGreeting}
    />
  );
}
