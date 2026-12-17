import type { HolidayDefinition } from '@/data/holidays';
import { getHolidayGreeting } from '@/data/holidays';
import type { SupportedLang } from '@/lib/i18n';
import { SITE_NAME } from '@/lib/site-config';

export interface FestivalLocalizedSeo {
  title: string;
  description: string;
  keywords: string[];
  heading: string;
  subheading: string;
  ctaLabel: string;
  greetingsHeading: string;
  customWishes: string[];
}

const COUNTRY_NAME_BY_LANG: Record<SupportedLang, Record<string, string>> = {
  en: {
    US: 'United States',
    CA: 'Canada',
    GB: 'United Kingdom',
    CH: 'Switzerland',
    NL: 'Netherlands',
    SE: 'Sweden',
    AU: 'Australia',
    NZ: 'New Zealand',
    IE: 'Ireland',
    DE: 'Germany',
    FR: 'France',
    ID: 'Indonesia',
  },
  fr: {
    US: 'États-Unis',
    CA: 'Canada',
    GB: 'Royaume-Uni',
    CH: 'Suisse',
    NL: 'Pays-Bas',
    SE: 'Suède',
    AU: 'Australie',
    NZ: 'Nouvelle-Zélande',
    IE: 'Irlande',
    DE: 'Allemagne',
    FR: 'France',
    ID: 'Indonésie',
  },
  de: {
    US: 'USA',
    CA: 'Kanada',
    GB: 'Vereinigtes Königreich',
    CH: 'Schweiz',
    NL: 'Niederlande',
    SE: 'Schweden',
    AU: 'Australien',
    NZ: 'Neuseeland',
    IE: 'Irland',
    DE: 'Deutschland',
    FR: 'Frankreich',
    ID: 'Indonesien',
  },
  es: {
    US: 'Estados Unidos',
    CA: 'Canadá',
    GB: 'Reino Unido',
    CH: 'Suiza',
    NL: 'Países Bajos',
    SE: 'Suecia',
    AU: 'Australia',
    NZ: 'Nueva Zelanda',
    IE: 'Irlanda',
    DE: 'Alemania',
    FR: 'Francia',
    ID: 'Indonesia',
  },
  it: {
    US: 'Stati Uniti',
    CA: 'Canada',
    GB: 'Regno Unito',
    CH: 'Svizzera',
    NL: 'Paesi Bassi',
    SE: 'Svezia',
    AU: 'Australia',
    NZ: 'Nuova Zelanda',
    IE: 'Irlanda',
    DE: 'Germania',
    FR: 'Francia',
    ID: 'Indonesia',
  },
  pt: {
    US: 'Estados Unidos',
    CA: 'Canadá',
    GB: 'Reino Unido',
    CH: 'Suíça',
    NL: 'Países Baixos',
    SE: 'Suécia',
    AU: 'Austrália',
    NZ: 'Nova Zelândia',
    IE: 'Irlanda',
    DE: 'Alemanha',
    FR: 'França',
    ID: 'Indonésia',
  },
  id: {
    US: 'Amerika Serikat',
    CA: 'Kanada',
    GB: 'Inggris',
    CH: 'Swiss',
    NL: 'Belanda',
    SE: 'Swedia',
    AU: 'Australia',
    NZ: 'Selandia Baru',
    IE: 'Irlandia',
    DE: 'Jerman',
    FR: 'Prancis',
    ID: 'Indonesia',
  },
};

const TITLE_TEMPLATE_BY_LANG: Record<
  SupportedLang,
  {
    suffix: string;
    descPrefix: string;
    descMid: string;
    cta: string;
    greetings: string;
    cardKeyword: string;
  }
> = {
  en: {
    suffix: 'Greeting Cards & Studio',
    descPrefix: 'Create custom',
    descMid: 'greeting cards, invitations, and animated GIFs for',
    cta: 'Open in Card Studio',
    greetings: 'Ready-to-Copy Greetings & Wishes',
    cardKeyword: 'greeting cards free',
  },
  fr: {
    suffix: 'Cartes de Vœux & Studio',
    descPrefix: 'Créez des cartes et invitations pour',
    descMid: 'avec modèles modifiables, vœux prêts et export PNG/PDF/GIF pour',
    cta: 'Personnaliser dans le Studio',
    greetings: 'Vœux & Messages Prêts à Copier',
    cardKeyword: 'carte de vœux gratuite',
  },
  de: {
    suffix: 'Grußkarten & Studio',
    descPrefix: 'Gestalten Sie individuelle Karten für',
    descMid: 'mit editierbaren Vorlagen, Sprüchen und PNG/PDF/GIF-Export für',
    cta: 'Im Karten-Studio gestalten',
    greetings: 'Fertige Glückwünsche & Texte',
    cardKeyword: 'grußkarten kostenlos gestalten',
  },
  es: {
    suffix: 'Tarjetas y Estudio Gratis',
    descPrefix: 'Crea tarjetas personalizadas de',
    descMid: 'con plantillas editables, saludos listos y descarga PNG/PDF/GIF para',
    cta: 'Personalizar en el Estudio',
    greetings: 'Mensajes y Saludos Listos para Copiar',
    cardKeyword: 'tarjetas de felicitación gratis',
  },
  it: {
    suffix: 'Biglietti d’Auguri & Studio',
    descPrefix: 'Crea biglietti personalizzati per',
    descMid: 'con modelli modificabili, frasi pronte ed esportazione PNG/PDF/GIF per',
    cta: 'Personalizza nello Studio',
    greetings: 'Frasi di Auguri Pronte da Copiare',
    cardKeyword: 'biglietti auguri gratis',
  },
  pt: {
    suffix: 'Cartões e Estúdio Grátis',
    descPrefix: 'Crie cartões personalizados para',
    descMid: 'com modelos editáveis, mensagens prontas e download PNG/PDF/GIF em',
    cta: 'Editar no Estúdio',
    greetings: 'Mensagens e Votos Prontos para Copiar',
    cardKeyword: 'cartões comemorativos grátis',
  },
  id: {
    suffix: 'Kartu Ucapan & Studio Gratis',
    descPrefix: 'Buat kartu ucapan',
    descMid: 'dengan templat siap edit, kata mutiara, dan ekspor PNG/PDF/GIF untuk',
    cta: 'Buka di Studio Kartu',
    greetings: 'Ucapan Siap Salin & Pakai',
    cardKeyword: 'buat kartu ucapan gratis',
  },
};

function truncateMetaDesc(text: string, max = 158): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const sliced = clean.slice(0, max - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  const base = lastSpace > 90 ? sliced.slice(0, lastSpace) : sliced;
  return `${base.replace(/[.,;:\-–]+$/, '')}.`;
}

export function getFestivalLocalizedSeo(
  holiday: HolidayDefinition,
  lang: SupportedLang
): FestivalLocalizedSeo {
  const countryLabel = COUNTRY_NAME_BY_LANG[lang]?.[holiday.country] ?? holiday.countryName;
  const tpl = TITLE_TEMPLATE_BY_LANG[lang];
  const primaryGreeting = getHolidayGreeting(holiday);
  const customWishes = Array.from(
    new Set([
      primaryGreeting,
      ...(holiday.alternateGreetings ?? []),
      `Wishing everyone in ${holiday.countryName} a joyful ${holiday.name}!`,
    ])
  );

  if (lang === 'en') {
    const cleanTitle = `${holiday.name} — ${tpl.suffix}`;
    const cleanDesc = truncateMetaDesc(
      `${holiday.description} Celebrate ${holiday.dateLabel} in ${holiday.countryName} with custom PNG, PDF & GIF cards.`
    );
    return {
      title: cleanTitle,
      description: cleanDesc,
      heading: `${holiday.name} Card Maker`,
      subheading: `${countryLabel} · ${holiday.dateLabel} — ${holiday.description}`,
      ctaLabel: tpl.cta,
      greetingsHeading: tpl.greetings,
      customWishes,
      keywords: [
        holiday.name,
        `${holiday.name} cards`,
        `${holiday.name} greetings`,
        `${holiday.countryName} ${holiday.category} holiday`,
        `${countryLabel} festivals`,
        tpl.cardKeyword,
        SITE_NAME,
      ],
    };
  }

  return {
    title: `${holiday.name} (${countryLabel}) — ${tpl.suffix}`,
    description: truncateMetaDesc(
      `${tpl.descPrefix} ${holiday.name} (${holiday.dateLabel}) ${tpl.descMid} ${countryLabel}.`
    ),
    heading: `${holiday.name} — ${tpl.suffix}`,
    subheading: `${countryLabel} · ${holiday.dateLabel} — ${holiday.description}`,
    ctaLabel: tpl.cta,
    greetingsHeading: tpl.greetings,
    customWishes,
    keywords: [
      holiday.name,
      countryLabel,
      `${holiday.name} ${countryLabel}`,
      tpl.cardKeyword,
      tpl.suffix,
      SITE_NAME,
    ],
  };
}
