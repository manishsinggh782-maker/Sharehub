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
    newYearTitle: (country: string) => string;
    newYearDesc: (country: string) => string;
    christmasTitle: (country: string) => string;
    christmasDesc: (country: string) => string;
    boxingTitle: (country: string) => string;
    boxingDesc: (country: string) => string;
  }
> = {
  en: {
    suffix: 'Cards & Studio',
    descPrefix: 'Create custom',
    descMid: 'greeting cards & animated GIFs for',
    cta: 'Open in Card Studio',
    greetings: 'Ready-to-Copy Greetings & Wishes',
    cardKeyword: 'greeting cards free',
    newYearTitle: (c) => `Happy New Year 2027 Cards (${c})`,
    newYearDesc: (c) =>
      `Create Happy New Year 2027 greeting cards & wishes for ${c}. Edit 25+ gold templates & download PNG, PDF or GIF free.`,
    christmasTitle: (c) => `Merry Christmas Cards Free (${c})`,
    christmasDesc: (c) =>
      `Design Merry Christmas photo cards & wishes for ${c} with 40 editable templates. Free PNG, JPG, PDF & GIF export.`,
    boxingTitle: (c) => `Boxing Day Card Maker (${c})`,
    boxingDesc: (c) =>
      `Make free Dec 26 Boxing Day greeting cards & invites for ${c} with 15 editable templates. Download PNG or PDF.`,
  },
  fr: {
    suffix: 'Cartes & Studio',
    descPrefix: 'Créez des cartes pour',
    descMid: 'avec vœux prêts et export PNG/PDF/GIF pour',
    cta: 'Personnaliser dans le Studio',
    greetings: 'Vœux & Messages Prêts à Copier',
    cardKeyword: 'carte de vœux gratuite',
    newYearTitle: (c) => `Cartes Bonne Année 2027 (${c})`,
    newYearDesc: (c) =>
      `Créez des cartes Bonne Année 2027 pour ${c} avec 25 modèles dorés. Export PNG, PDF et GIF animé gratuit.`,
    christmasTitle: (c) => `Cartes Joyeux Noël (${c})`,
    christmasDesc: (c) =>
      `Créez des cartes Joyeux Noël avec photo pour ${c} parmi 40 modèles gratuits. Téléchargement PNG, PDF et GIF.`,
    boxingTitle: (c) => `Cartes Boxing Day 26 Déc (${c})`,
    boxingDesc: (c) =>
      `Personnalisez des cartes Boxing Day du 26 décembre pour ${c} avec 15 modèles gratuits en PNG et PDF.`,
  },
  de: {
    suffix: 'Karten-Studio',
    descPrefix: 'Gestalten Sie Karten für',
    descMid: 'mit Sprüchen & PNG/PDF/GIF-Export für',
    cta: 'Im Karten-Studio gestalten',
    greetings: 'Fertige Glückwünsche & Texte',
    cardKeyword: 'grußkarten kostenlos gestalten',
    newYearTitle: (c) => `Frohes Neues Jahr 2027 (${c})`,
    newYearDesc: (c) =>
      `Erstellen Sie Neujahr-2027-Karten & Wünsche für ${c} mit 25 Gold-Vorlagen. Gratis PNG-, PDF- und GIF-Export.`,
    christmasTitle: (c) => `Frohe Weihnachten Karten (${c})`,
    christmasDesc: (c) =>
      `Gestalten Sie Weihnachtskarten mit Foto für ${c} aus 40 Vorlagen. Kostenloser PNG-, PDF- & GIF-Download.`,
    boxingTitle: (c) => `2. Weihnachtstag Karten (${c})`,
    boxingDesc: (c) =>
      `Erstellen Sie 2. Weihnachtstag & Boxing Day Karten für ${c} mit 15 editierbaren Vorlagen als PNG oder PDF.`,
  },
  es: {
    suffix: 'Tarjetas Gratis',
    descPrefix: 'Crea tarjetas de',
    descMid: 'con saludos listos y descarga PNG/PDF/GIF en',
    cta: 'Personalizar en el Estudio',
    greetings: 'Mensajes y Saludos Listos para Copiar',
    cardKeyword: 'tarjetas de felicitación gratis',
    newYearTitle: (c) => `Feliz Año Nuevo 2027 (${c})`,
    newYearDesc: (c) =>
      `Crea tarjetas de Feliz Año Nuevo 2027 para ${c} con 25 plantillas doradas. Descarga PNG, PDF y GIF gratis.`,
    christmasTitle: (c) => `Tarjetas Feliz Navidad (${c})`,
    christmasDesc: (c) =>
      `Diseña tarjetas de Feliz Navidad con fotos para ${c} en 40 plantillas editables. Exporta en PNG, PDF o GIF.`,
    boxingTitle: (c) => `Tarjetas Boxing Day (${c})`,
    boxingDesc: (c) =>
      `Crea tarjetas de Boxing Day del 26 de diciembre para ${c} con 15 plantillas en PNG o PDF gratis.`,
  },
  it: {
    suffix: 'Biglietti Gratis',
    descPrefix: 'Crea biglietti per',
    descMid: 'con frasi pronte ed export PNG/PDF/GIF per',
    cta: 'Personalizza nello Studio',
    greetings: 'Frasi di Auguri Pronte da Copiare',
    cardKeyword: 'biglietti auguri gratis',
    newYearTitle: (c) => `Buon Anno 2027 Biglietti (${c})`,
    newYearDesc: (c) =>
      `Crea biglietti Buon Anno 2027 per ${c} con 25 modelli dorati. Scarica subito gratis in PNG, PDF o GIF.`,
    christmasTitle: (c) => `Biglietti Buon Natale (${c})`,
    christmasDesc: (c) =>
      `Realizza biglietti di Buon Natale con foto per ${c} con 40 modelli editabili in PNG, PDF o GIF gratis.`,
    boxingTitle: (c) => `Biglietti Santo Stefano (${c})`,
    boxingDesc: (c) =>
      `Crea biglietti per Santo Stefano e Boxing Day in ${c} con 15 modelli gratuiti pronti in PNG o PDF.`,
  },
  pt: {
    suffix: 'Cartões Grátis',
    descPrefix: 'Crie cartões para',
    descMid: 'com mensagens e download PNG/PDF/GIF em',
    cta: 'Editar no Estúdio',
    greetings: 'Mensagens e Votos Prontos para Copiar',
    cardKeyword: 'cartões comemorativos grátis',
    newYearTitle: (c) => `Feliz Ano Novo 2027 (${c})`,
    newYearDesc: (c) =>
      `Crie cartões Feliz Ano Novo 2027 para ${c} com 25 modelos dourados. Download grátis em PNG, PDF e GIF.`,
    christmasTitle: (c) => `Cartões Feliz Natal (${c})`,
    christmasDesc: (c) =>
      `Crie cartões de Feliz Natal com fotos para ${c} em 40 modelos editáveis. Baixe grátis em PNG, PDF ou GIF.`,
    boxingTitle: (c) => `Cartões Boxing Day (${c})`,
    boxingDesc: (c) =>
      `Faça cartões de Boxing Day (26 de dezembro) para ${c} com 15 modelos gratuitos em PNG ou PDF.`,
  },
  id: {
    suffix: 'Kartu Gratis',
    descPrefix: 'Buat kartu ucapan',
    descMid: 'dengan templat edit & ekspor PNG/PDF/GIF untuk',
    cta: 'Buka di Studio Kartu',
    greetings: 'Ucapan Siap Salin & Pakai',
    cardKeyword: 'buat kartu ucapan gratis',
    newYearTitle: (c) => `Kartu Tahun Baru 2027 (${c})`,
    newYearDesc: (c) =>
      `Buat kartu ucapan Selamat Tahun Baru 2027 untuk ${c} dengan 25 templat emas. Unduh PNG, PDF & GIF gratis.`,
    christmasTitle: (c) => `Kartu Ucapan Natal (${c})`,
    christmasDesc: (c) =>
      `Desain kartu ucapan Selamat Natal pakai foto untuk ${c} dari 40 templat siap edit. Ekspor PNG, PDF & GIF.`,
    boxingTitle: (c) => `Kartu Boxing Day (${c})`,
    boxingDesc: (c) =>
      `Buat kartu ucapan Boxing Day 26 Desember untuk ${c} dengan 15 templat siap unduh PNG atau PDF gratis.`,
  },
};

function fitFestivalSerpTitle(raw: string, max = 46): string {
  const clean = raw.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  // Remove parenthetical detail if that makes it fit cleanly
  const noParen = clean.replace(/\s*\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();
  if (noParen.length <= max) return noParen;
  const sliced = noParen.slice(0, max);
  const lastSpace = sliced.lastIndexOf(' ');
  const base = lastSpace >= 18 ? sliced.slice(0, lastSpace) : sliced;
  return base.replace(/[\s,–—-]+$/, '').trim();
}

function truncateMetaDesc(text: string, max = 146): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const sliced = clean.slice(0, max - 1);
  const lastPeriod = sliced.lastIndexOf('. ');
  if (lastPeriod >= 90) return clean.slice(0, lastPeriod + 1).trim();
  const lastSpace = sliced.lastIndexOf(' ');
  const base = lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced;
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

  const isNewYear = holiday.toolSlug === 'new-year-card-maker';
  const isChristmas = holiday.toolSlug === 'christmas-card-maker';
  const isBoxing = holiday.toolSlug === 'boxing-day-card-maker';

  if (isNewYear) {
    return {
      title: fitFestivalSerpTitle(tpl.newYearTitle(countryLabel)),
      description: truncateMetaDesc(tpl.newYearDesc(countryLabel)),
      heading: `${holiday.name} — ${tpl.newYearTitle(countryLabel)}`,
      subheading: `${countryLabel} · ${holiday.dateLabel} — ${holiday.description}`,
      ctaLabel: tpl.cta,
      greetingsHeading: tpl.greetings,
      customWishes,
      keywords: [
        `Happy New Year 2027 ${countryLabel}`,
        'Happy New Year 2027 greeting card maker',
        `${holiday.name} cards`,
        'New Year 2027 wishes GIF PDF',
        tpl.cardKeyword,
        SITE_NAME,
      ],
    };
  }

  if (isChristmas) {
    return {
      title: fitFestivalSerpTitle(tpl.christmasTitle(countryLabel)),
      description: truncateMetaDesc(tpl.christmasDesc(countryLabel)),
      heading: `${holiday.name} — ${tpl.christmasTitle(countryLabel)}`,
      subheading: `${countryLabel} · ${holiday.dateLabel} — ${holiday.description}`,
      ctaLabel: tpl.cta,
      greetingsHeading: tpl.greetings,
      customWishes,
      keywords: [
        `Christmas Day card maker ${countryLabel}`,
        'Merry Christmas greeting cards free',
        `${holiday.name} photo cards`,
        'Christmas wishes PDF GIF',
        tpl.cardKeyword,
        SITE_NAME,
      ],
    };
  }

  if (isBoxing) {
    return {
      title: fitFestivalSerpTitle(tpl.boxingTitle(countryLabel)),
      description: truncateMetaDesc(tpl.boxingDesc(countryLabel)),
      heading: `${holiday.name} — ${tpl.boxingTitle(countryLabel)}`,
      subheading: `${countryLabel} · ${holiday.dateLabel} — ${holiday.description}`,
      ctaLabel: tpl.cta,
      greetingsHeading: tpl.greetings,
      customWishes,
      keywords: [
        `Boxing Day cards ${countryLabel}`,
        'Boxing Day greeting card maker',
        `${holiday.name} Dec 26 invites`,
        tpl.cardKeyword,
        SITE_NAME,
      ],
    };
  }

  if (lang === 'en') {
    const baseTitle = `${holiday.name} — ${tpl.suffix}`;
    const cleanTitle = fitFestivalSerpTitle(baseTitle);
    const cleanDesc = truncateMetaDesc(
      `Make free ${holiday.name} cards for ${holiday.countryName} (${holiday.dateLabel}). Edit templates & download PNG, PDF or GIF.`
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
    title: fitFestivalSerpTitle(`${holiday.name} — ${tpl.suffix}`),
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
