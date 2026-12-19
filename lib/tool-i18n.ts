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

const EN_SEASONAL_KEYWORDS: Record<string, string[]> = {
  'bold-text-generator': [
    'bold text generator',
    'bold text generator copy and paste',
    'italic text generator',
    'bold text generator linkedin',
    'bold text generator instagram',
    'bold text font',
    'bold italic text generator',
    'bold text',
    'text generator',
    'font generator',
    'fancy text generator',
    'underline text generator copy and paste',
  ],
  'fancy-text-generator': [
    'fancy text generator',
    'font generator',
    'text generator copy and paste',
    'bold text generator',
    'italic text generator',
    'stylish font copy and paste',
  ],
  'new-year-card-maker': [
    'Happy New Year 2027 greeting card maker',
    'Happy New Year 2027 card maker free',
    'New Year 2027 wishes cards',
    'animated New Year 2027 GIF card',
    'New Year Eve 2027 party invitation maker',
    'printable Happy New Year 2027 PDF card',
  ],
  'christmas-card-maker': [
    'Christmas Day greeting card maker',
    'Merry Christmas card maker free',
    'Christmas photo card maker online',
    'printable Christmas greeting cards PDF',
    'animated Merry Christmas GIF card',
  ],
  'boxing-day-card-maker': [
    'Boxing Day greeting card maker',
    'Happy Boxing Day cards UK Canada Australia NZ',
    'December 26 Boxing Day invitation maker',
    'St Stephens Day greeting card maker Ireland',
  ],
};

export function getLocalizedToolMeta(
  tool: ToolDefinition,
  lang: SupportedLang
): ResolvedToolLocalization {
  if (lang === 'en') {
    const seasonal = EN_SEASONAL_KEYWORDS[tool.slug] ?? [];
    return {
      name: tool.name,
      categoryLabel: tool.categoryLabel,
      shortDescription: tool.shortDescription,
      seoTitle: tool.seoTitle,
      seoDescription: tool.seoDescription,
      keywords: Array.from(
        new Set([
          ...seasonal,
          tool.name,
          `${tool.name} free`,
          `${tool.name} online`,
          tool.categoryLabel,
          'ShareTara',
          'sharetara.pdftara.com',
          'no upload browser tool',
          ...tool.useCases.slice(0, 3),
        ])
      ),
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
