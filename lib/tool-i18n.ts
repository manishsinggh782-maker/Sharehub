import type { ToolDefinition } from '@/data/tools';
import type { SupportedLang } from '@/lib/i18n';
import {
  CATEGORY_LABELS_BY_LANG,
  DE_TOOL_SEO,
  ES_TOOL_SEO,
  FR_TOOL_SEO,
  type LocalizedToolEntry,
} from '@/lib/tool-i18n-europe';
import { ID_TOOL_SEO, IT_TOOL_SEO, PT_TOOL_SEO } from '@/lib/tool-i18n-global';

const TOOL_TRANSLATIONS_BY_LANG: Record<
  Exclude<SupportedLang, 'en'>,
  Record<string, LocalizedToolEntry>
> = {
  fr: FR_TOOL_SEO,
  de: DE_TOOL_SEO,
  es: ES_TOOL_SEO,
  it: IT_TOOL_SEO,
  pt: PT_TOOL_SEO,
  id: ID_TOOL_SEO,
};

export interface ResolvedToolLocalization {
  name: string;
  categoryLabel: string;
  shortDescription: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
}

export function getLocalizedToolMeta(
  tool: ToolDefinition,
  lang: SupportedLang
): ResolvedToolLocalization {
  if (lang === 'en') {
    return {
      name: tool.name,
      categoryLabel: tool.categoryLabel,
      shortDescription: tool.shortDescription,
      seoTitle: tool.seoTitle,
      seoDescription: tool.seoDescription,
      keywords: [
        tool.name,
        `${tool.name} free`,
        `${tool.name} online`,
        tool.categoryLabel,
        'ShareTara',
        'sharetara.pdftara.com',
        'no upload browser tool',
        ...tool.useCases.slice(0, 3),
      ],
    };
  }

  const entry = TOOL_TRANSLATIONS_BY_LANG[lang]?.[tool.slug];
  const categoryLabel =
    CATEGORY_LABELS_BY_LANG[lang]?.[tool.category] ?? tool.categoryLabel;

  if (!entry) {
    return {
      name: tool.name,
      categoryLabel,
      shortDescription: tool.shortDescription,
      seoTitle: tool.seoTitle,
      seoDescription: tool.seoDescription,
      keywords: [tool.name, categoryLabel, 'ShareTara'],
    };
  }

  return {
    name: entry.name,
    categoryLabel,
    shortDescription: entry.shortDescription,
    seoTitle: entry.seoTitle,
    seoDescription: entry.seoDescription,
    keywords: entry.keywords,
  };
}
