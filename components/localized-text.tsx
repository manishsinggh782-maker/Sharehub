'use client';

import React, { useEffect, useState } from 'react';
import { useLanguage } from '@/components/language-provider';
import { UI_COPY, type SupportedLang } from '@/lib/i18n';

function useMountedFlag() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    Promise.resolve().then(() => setMounted(true));
  }, []);
  return mounted;
}

export function ToolHeadingText({
  kind,
  toolName,
  serverLang = 'en',
}: {
  kind:
    | 'browserBased'
    | 'about'
    | 'howToUse'
    | 'mainFeatures'
    | 'commonUseCases'
    | 'practicalExamples'
    | 'faqsHeading'
    | 'privacyHeading'
    | 'relatedTemplates'
    | 'browseAll'
    | 'relatedTools'
    | 'allTools';
  toolName?: string;
  serverLang?: SupportedLang;
}) {
  const { t } = useLanguage();
  const mounted = useMountedFlag();
  const copy = mounted ? t.tool : UI_COPY[serverLang].tool;

  switch (kind) {
    case 'browserBased':
      return <>{copy.browserBased}</>;
    case 'about':
      return (
        <>
          {copy.aboutPrefix} {toolName}
        </>
      );
    case 'howToUse':
      return (
        <>
          {copy.howToUsePrefix} {toolName}
        </>
      );
    case 'mainFeatures':
      return <>{copy.mainFeatures}</>;
    case 'commonUseCases':
      return <>{copy.commonUseCases}</>;
    case 'practicalExamples':
      return <>{copy.practicalExamples}</>;
    case 'faqsHeading':
      return <>{copy.faqsHeading}</>;
    case 'privacyHeading':
      return <>{copy.privacyHeading}</>;
    case 'relatedTemplates':
      return <>{copy.relatedTemplates}</>;
    case 'browseAll':
      return <>{copy.browseAll}</>;
    case 'relatedTools':
      return <>{copy.relatedTools}</>;
    case 'allTools':
      return <>{copy.allTools}</>;
    default:
      return null;
  }
}

export function PageHeadingText({
  page,
  countSuffix,
  serverLang = 'en',
}: {
  page: 'studio' | 'templates' | 'festivals' | 'tools' | 'faq';
  countSuffix?: string;
  serverLang?: SupportedLang;
}) {
  const { t } = useLanguage();
  const mounted = useMountedFlag();
  const pages = mounted ? t.pages : UI_COPY[serverLang].pages;

  const map = {
    studio: { title: pages.studioTitle, subtitle: pages.studioSubtitle },
    templates: { title: pages.templatesTitle, subtitle: pages.templatesSubtitle },
    festivals: { title: pages.festivalsTitle, subtitle: pages.festivalsSubtitle },
    tools: { title: pages.toolsTitle, subtitle: pages.toolsSubtitle },
    faq: { title: pages.faqTitle, subtitle: pages.faqSubtitle },
  }[page];

  return (
    <div className="space-y-2">
      <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
        {map.title}
        {countSuffix ? ` ${countSuffix}` : ''}
      </h1>
      <p className="max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
        {map.subtitle}
      </p>
    </div>
  );
}
