'use client';

import React from 'react';
import { useLanguage } from '@/components/language-provider';
import { UI_COPY, type SupportedLang } from '@/lib/i18n';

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
  const { t, lang } = useLanguage();
  const copy = lang ? t.tool : UI_COPY[serverLang].tool;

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
}: {
  page: 'studio' | 'templates' | 'festivals' | 'tools' | 'faq';
  countSuffix?: string;
}) {
  const { t } = useLanguage();
  const map = {
    studio: { title: t.pages.studioTitle, subtitle: t.pages.studioSubtitle },
    templates: { title: t.pages.templatesTitle, subtitle: t.pages.templatesSubtitle },
    festivals: { title: t.pages.festivalsTitle, subtitle: t.pages.festivalsSubtitle },
    tools: { title: t.pages.toolsTitle, subtitle: t.pages.toolsSubtitle },
    faq: { title: t.pages.faqTitle, subtitle: t.pages.faqSubtitle },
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
