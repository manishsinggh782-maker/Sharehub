import type { Metadata } from 'next';
import { SITE_NAME, SITE_URL } from '@/lib/site-config';
import type { ToolDefinition } from '@/data/tools';
import { getLocalizedToolMeta } from '@/lib/tool-i18n';

export const SUPPORTED_LANGUAGES = ['en', 'fr', 'de', 'es', 'it', 'pt', 'id'] as const;
export type SupportedLang = (typeof SUPPORTED_LANGUAGES)[number];

export interface LanguageMeta {
  code: SupportedLang;
  shortLabel: string;
  nativeName: string;
  englishName: string;
  ogLocale: string;
  hreflang: string;
  regionLabel: string;
}

export const LANGUAGE_LIST: LanguageMeta[] = [
  {
    code: 'en',
    shortLabel: 'EN',
    nativeName: 'English',
    englishName: 'English',
    ogLocale: 'en_US',
    hreflang: 'en',
    regionLabel: 'USA · UK · CA · AU · NZ · IE',
  },
  {
    code: 'fr',
    shortLabel: 'FR',
    nativeName: 'Français',
    englishName: 'French',
    ogLocale: 'fr_FR',
    hreflang: 'fr',
    regionLabel: 'France · Canada · Europe',
  },
  {
    code: 'de',
    shortLabel: 'DE',
    nativeName: 'Deutsch',
    englishName: 'German',
    ogLocale: 'de_DE',
    hreflang: 'de',
    regionLabel: 'Deutschland · Österreich · Schweiz',
  },
  {
    code: 'es',
    shortLabel: 'ES',
    nativeName: 'Español',
    englishName: 'Spanish',
    ogLocale: 'es_ES',
    hreflang: 'es',
    regionLabel: 'España · USA · Internacional',
  },
  {
    code: 'it',
    shortLabel: 'IT',
    nativeName: 'Italiano',
    englishName: 'Italian',
    ogLocale: 'it_IT',
    hreflang: 'it',
    regionLabel: 'Italia · Svizzera · Europa',
  },
  {
    code: 'pt',
    shortLabel: 'PT',
    nativeName: 'Português',
    englishName: 'Portuguese',
    ogLocale: 'pt_PT',
    hreflang: 'pt',
    regionLabel: 'Portugal · Brasil · Internacional',
  },
  {
    code: 'id',
    shortLabel: 'ID',
    nativeName: 'Bahasa Indonesia',
    englishName: 'Indonesian',
    ogLocale: 'id_ID',
    hreflang: 'id',
    regionLabel: 'Indonesia · Asia Tenggara · Global',
  },
];

export const LANGUAGE_MAP: Record<SupportedLang, LanguageMeta> = LANGUAGE_LIST.reduce(
  (acc, item) => {
    acc[item.code] = item;
    return acc;
  },
  {} as Record<SupportedLang, LanguageMeta>
);

export function isSupportedLang(value: string | undefined | null): value is SupportedLang {
  return Boolean(value && (SUPPORTED_LANGUAGES as readonly string[]).includes(value));
}

export function normalizeLang(value: string | undefined | null): SupportedLang {
  const clean = value?.trim().toLowerCase();
  if (isSupportedLang(clean)) return clean;
  return 'en';
}

export interface UiCopy {
  nav: {
    tools: string;
    studio: string;
    templates: string;
    festivals: string;
    faq: string;
    about: string;
    openStudio: string;
    openCardStudio: string;
    language: string;
  };
  banner: {
    spotlight: string;
    countdownFallback: string;
    countdownUntil: string;
    title: string;
    desc: string;
    ctaNewYear: string;
    ctaChristmas: string;
    ctaCalendar: string;
    featured: string;
    tapToOpen: string;
    customizeCard: string;
  };
  hero: {
    tagline: string;
    title: string;
    desc: string;
    primaryCta: string;
    secondaryCta: string;
    workingTools: string;
    editableTemplates: string;
    exports: string;
    localPrivacy: string;
  };
  home: {
    searchTitle: string;
    searchDesc: string;
    searchPlaceholder: string;
    allLabel: string;
    noMatch: string;
    popularTitle: string;
    popularDesc: string;
    viewAllTools: string;
    festivalTitle: string;
    festivalDesc: string;
    openFestivalStudio: string;
    liveCalendar: string;
    upcomingTitle: string;
    upcomingDesc: string;
    allRegions: string;
    today: string;
    inDays: string;
    createCard: string;
    spotlightTag: string;
    spotlightTitle: string;
    spotlightDesc: string;
    launchStudio: string;
    browseTemplates: string;
    imageTitle: string;
    imageDesc: string;
    socialTitle: string;
    socialDesc: string;
    textTitle: string;
    textDesc: string;
    generatorsTitle: string;
    generatorsDesc: string;
    trendingTitle: string;
    trendingDesc: string;
    allTemplatesLink: string;
    recentTitle: string;
    recentDesc: string;
    countriesTitle: string;
    countriesDesc: string;
    whyTitle: string;
    why1Title: string;
    why1Desc: string;
    why2Title: string;
    why2Desc: string;
    why3Title: string;
    why3Desc: string;
    faqTitle: string;
    faqDesc: string;
    viewFullFaq: string;
  };
  tool: {
    openTool: string;
    browserBased: string;
    aboutPrefix: string;
    howToUsePrefix: string;
    mainFeatures: string;
    commonUseCases: string;
    practicalExamples: string;
    faqsHeading: string;
    privacyHeading: string;
    relatedTemplates: string;
    browseAll: string;
    relatedTools: string;
    allTools: string;
  };
  pages: {
    studioTitle: string;
    studioSubtitle: string;
    templatesTitle: string;
    templatesSubtitle: string;
    festivalsTitle: string;
    festivalsSubtitle: string;
    toolsTitle: string;
    toolsSubtitle: string;
    faqTitle: string;
    faqSubtitle: string;
  };
  ad: {
    label: string;
    notice: string;
  };
  footer: {
    description: string;
    privacyBadge: string;
    creativeStudios: string;
    popularUtilities: string;
    companyLegal: string;
    supportedRegions: string;
    rightsReserved: string;
    zeroUploads: string;
  };
}

export const UI_COPY: Record<SupportedLang, UiCopy> = {
  en: {
    nav: {
      tools: 'Tools',
      studio: 'Card Studio',
      templates: 'Templates',
      festivals: 'Festivals',
      faq: 'FAQ',
      about: 'About',
      openStudio: 'Open Studio',
      openCardStudio: 'Open Card Studio',
      language: 'Language',
    },
    banner: {
      spotlight: 'NEW YEAR 2027 & HOLIDAY SEASON SPOTLIGHT',
      countdownFallback: 'Countdown to January 1, 2027',
      countdownUntil: 'until 2027',
      title: 'Craft Animated New Year 2027 & Holiday Greeting Cards',
      desc: 'Customize royal gold & midnight templates with tap-to-open envelope reveals, personal photos, wishes, and instant PNG, JPG, PDF, GIF, or video export—free and 100% browser-private.',
      ctaNewYear: 'Open New Year 2027 Maker',
      ctaChristmas: 'Christmas Card Maker',
      ctaCalendar: 'International Calendar',
      featured: 'Featured 2027 Design',
      tapToOpen: 'Tap to open envelope & edit layers in Studio',
      customizeCard: 'Customize Card',
    },
    hero: {
      tagline: 'Create. Customize. Share. · USA · Canada · UK · Australia · NZ · Ireland · Europe',
      title: 'International Creative Studio & Browser Utility Suite',
      desc: 'Design personalized greeting cards, explore 250+ editable holiday templates, format social posts, and run 45+ creative tools completely inside your browser—with zero server uploads and zero watermarks.',
      primaryCta: 'Open Greeting Card Studio',
      secondaryCta: 'Explore All Tools',
      workingTools: 'Working Tools',
      editableTemplates: 'Editable Templates',
      exports: 'PNG, JPG, PDF & GIF Export',
      localPrivacy: '100% Local Privacy',
    },
    home: {
      searchTitle: 'Search All Tools',
      searchDesc: 'Filter across browser-based card makers, formatters, generators, and utilities.',
      searchPlaceholder: 'Search tools (e.g. Christmas, QR, Discord, Collage)...',
      allLabel: 'All',
      noMatch: 'No tools matched your search. Try searching "card", "QR", or "text".',
      popularTitle: 'Popular Tools',
      popularDesc: 'Most-used studios and creators’ utilities across North America, Europe, and Oceania.',
      viewAllTools: 'View all tools →',
      festivalTitle: 'Festival Card Studio',
      festivalDesc:
        'Dedicated card makers for Christmas, New Year, Boxing Day, Thanksgiving, Halloween, Easter, Mother’s Day, and Father’s Day.',
      openFestivalStudio: 'Open Festival Studio →',
      liveCalendar: 'Live Regional Holiday Calendar',
      upcomingTitle: 'Upcoming International Festivals',
      upcomingDesc:
        'Accurate regional dates distinguishing US vs. Canadian Thanksgiving, UK Mothering Sunday, ANZAC Day, and Boxing Day.',
      allRegions: 'All Regions',
      today: 'Today',
      inDays: 'In',
      createCard: 'Create Card',
      spotlightTag: 'Flagship Browser Design Engine',
      spotlightTitle: 'Advanced Greeting Card Maker',
      spotlightDesc:
        'Edit every layer directly in your browser: upload family photos, arrange shapes and stickers, pair serif and script fonts, toggle shadows and patterns, save drafts locally, and export crisp PNG, JPG, PDF, or animated GIF cards.',
      launchStudio: 'Launch Full Studio',
      browseTemplates: 'Browse Templates',
      imageTitle: 'Image Editing Tools',
      imageDesc: 'Create multi-photo collages, resize dimensions, and compress PNG/JPG/WebP locally.',
      socialTitle: 'Social Media Design Tools',
      socialDesc:
        'Exact-ratio graphics for Instagram Stories, Facebook Covers, Pinterest Pins, YouTube Thumbnails, Posters, and Banners.',
      textTitle: 'Text & Utility Tools',
      textDesc:
        'Unicode font converters, LinkedIn & X formatters, Discord timestamps, diff checks, and list cleaners.',
      generatorsTitle: 'Random Generators & Interactive Games',
      generatorsDesc:
        'Height comparison charts, birthday & nickname generators, word puzzles, and tap-to-fill digital coloring pages.',
      trendingTitle: 'Trending Editable Templates',
      trendingDesc: 'Click any template to open its editable layers directly in ShareTara Studio.',
      allTemplatesLink: 'All templates →',
      recentTitle: 'Recently Added Tools',
      recentDesc: 'Newest interactive studios, classroom tools, and regional holiday makers.',
      countriesTitle: 'International Country Categories',
      countriesDesc: 'Tailored holidays and card templates built specifically for international regions.',
      whyTitle: 'Why Choose ShareTara?',
      why1Title: 'Zero Server Uploads',
      why1Desc:
        'Every photo, card design, image resize, and QR code is processed natively inside your browser. Nothing leaves your device.',
      why2Title: '250+ Real Editable Layers',
      why2Desc:
        'Never static image placeholders—every template opens with draggable text, photo slots, shapes, patterns, and local draft saving.',
      why3Title: 'Built for International Dates',
      why3Desc:
        'Dedicated calendars and templates for the US, Canada, UK, Australia, New Zealand, Ireland, Germany, and France.',
      faqTitle: 'Frequently Asked Questions',
      faqDesc: 'Answers about browser privacy, card exports, templates, and regional holiday dates.',
      viewFullFaq: 'View Complete FAQ & Policy Guide →',
    },
    tool: {
      openTool: 'Open Tool',
      browserBased: '100% Browser-Based',
      aboutPrefix: 'About',
      howToUsePrefix: 'How to Use',
      mainFeatures: 'Main Features',
      commonUseCases: 'Common Use Cases',
      practicalExamples: 'Practical Examples',
      faqsHeading: 'Frequently Asked Questions',
      privacyHeading: 'Privacy & Local Processing',
      relatedTemplates: 'Related Templates',
      browseAll: 'Browse all',
      relatedTools: 'Related Tools',
      allTools: 'Tools',
    },
    pages: {
      studioTitle: 'Greeting Card & Design Studio',
      studioSubtitle:
        'Browse 250+ editable templates, upload local photos, edit every layer, and download PNG, JPG, PDF, GIF, or Video.',
      templatesTitle: 'Editable Card & Design Templates',
      templatesSubtitle:
        'Every template opens directly in ShareTara Studio with customizable text blocks, replaceable photo frames, shapes, patterns, and local PNG/JPG/PDF/GIF export.',
      festivalsTitle: 'International Festival & Holiday Studio',
      festivalsSubtitle:
        'Explore accurate upcoming public holidays and cultural celebrations across the USA, Canada, UK, Australia, New Zealand, Ireland, Germany, and France—and launch a matching card maker in one click.',
      toolsTitle: 'All Creative & Utility Tools',
      toolsSubtitle:
        'Every ShareTara tool runs directly in your browser without file uploads, watermarks, or forced signups.',
      faqTitle: 'Frequently Asked Questions',
      faqSubtitle:
        'Everything you need to know about designing New Year 2027 & holiday cards, exporting GIF/PDF/PNG files, international calendars, local browser privacy, and advertising policies.',
    },
    ad: {
      label: 'ADVERTISEMENT',
      notice: 'Sponsored placement supporting free browser-based creative tools · Zero file uploads',
    },
    footer: {
      description:
        'An international creative studio and browser-based utility suite built for everyday celebrations, design, and formatting across North America, Europe, and Oceania.',
      privacyBadge: '100% browser-based processing · No file uploads',
      creativeStudios: 'Creative Studios',
      popularUtilities: 'Popular Utilities',
      companyLegal: 'Company & Legal',
      supportedRegions: 'Supported Regions',
      rightsReserved: 'All rights reserved.',
      zeroUploads: 'Create. Customize. Share. · Zero server uploads',
    },
  },
  fr: {
    nav: {
      tools: 'Outils',
      studio: 'Studio Cartes',
      templates: 'Modèles',
      festivals: 'Fêtes',
      faq: 'FAQ',
      about: 'À propos',
      openStudio: 'Ouvrir Studio',
      openCardStudio: 'Ouvrir le Studio Cartes',
      language: 'Langue',
    },
    banner: {
      spotlight: 'SPÉCIAL NOUVEL AN 2027 & FÊTES INTERNATIONALES',
      countdownFallback: 'Compte à rebours du 1er janvier 2027',
      countdownUntil: 'avant 2027',
      title: 'Créez des Cartes Animées du Nouvel An 2027 & des Fêtes',
      desc: 'Personnalisez des modèles or royal et nuit étoilée avec ouverture d’enveloppe animée, photos privées, vœux et export PNG, JPG, PDF, GIF ou vidéo—gratuit et 100 % privé dans votre navigateur.',
      ctaNewYear: 'Créer une carte 2027',
      ctaChristmas: 'Créateur Cartes Noël',
      ctaCalendar: 'Calendrier International',
      featured: 'Modèle 2027 en vedette',
      tapToOpen: 'Touchez pour ouvrir l’enveloppe et modifier dans le Studio',
      customizeCard: 'Personnaliser',
    },
    hero: {
      tagline: 'Créer. Personnaliser. Partager. · France · Canada · USA · Royaume-Uni · Europe',
      title: 'Studio Créatif International & Boîte à Outils en Ligne',
      desc: 'Créez des cartes de vœux personnalisées, explorez plus de 250 modèles modifiables, formatez vos publications sociales et utilisez plus de 45 outils directement dans votre navigateur, sans transfert sur serveur.',
      primaryCta: 'Ouvrir le Studio Cartes',
      secondaryCta: 'Explorer tous les outils',
      workingTools: 'Outils Actifs',
      editableTemplates: 'Modèles Modifiables',
      exports: 'Export PNG, JPG, PDF & GIF',
      localPrivacy: '100 % Privé en Local',
    },
    home: {
      searchTitle: 'Rechercher parmi tous les outils',
      searchDesc: 'Filtrez nos créateurs de cartes, éditeurs d’images, formateurs et utilitaires web.',
      searchPlaceholder: 'Rechercher un outil (ex : Noël, QR, Discord, Collage)...',
      allLabel: 'Tous',
      noMatch: 'Aucun outil trouvé pour cette recherche. Essayez « carte », « QR » ou « texte ».',
      popularTitle: 'Outils Populaires',
      popularDesc: 'Studios et utilitaires les plus appréciés en Europe, Amérique du Nord et Océanie.',
      viewAllTools: 'Voir tous les outils →',
      festivalTitle: 'Studio des Fêtes Internationales',
      festivalDesc:
        'Outils dédiés pour Noël, Nouvel An, Saint-Valentin, Pâques, Fête des Mères, Halloween et Thanksgiving.',
      openFestivalStudio: 'Ouvrir le Studio Fêtes →',
      liveCalendar: 'Calendrier Régional en Direct',
      upcomingTitle: 'Prochaines Fêtes Internationales',
      upcomingDesc:
        'Dates précises selon chaque pays : France, Canada, États-Unis, Royaume-Uni, Irlande, Allemagne, Australie et Nouvelle-Zélande.',
      allRegions: 'Toutes les régions',
      today: "Aujourd'hui",
      inDays: 'Dans',
      createCard: 'Créer la carte',
      spotlightTag: 'Moteur Graphique Navigateur',
      spotlightTitle: 'Créateur de Cartes de Vœux Avancé',
      spotlightDesc:
        'Modifiez chaque calque en direct : importez vos photos locales, ajoutez formes et autocollants, choisissez vos polices, sauvegardez localement et exportez en PNG, JPG, PDF ou GIF animé.',
      launchStudio: 'Lancer le Studio Complet',
      browseTemplates: 'Parcourir les modèles',
      imageTitle: 'Outils d’Édition Photo',
      imageDesc: 'Créez des collages photo, redimensionnez et compressez vos images PNG/JPG/WebP en local.',
      socialTitle: 'Design Réseaux Sociaux',
      socialDesc:
        'Visuels aux dimensions exactes pour Stories Instagram, Facebook, Pinterest, YouTube, affiches et bannières.',
      textTitle: 'Outils Texte & Productivité',
      textDesc:
        'Polices Unicode fantaisie, formateurs LinkedIn et X, horodatages Discord, comparateurs de texte et nettoyeurs.',
      generatorsTitle: 'Générateurs & Jeux Interactifs',
      generatorsDesc:
        'Comparateur de tailles, générateurs de pseudos, jeux de mots et pages de coloriage numériques.',
      trendingTitle: 'Modèles Modifiables Tendances',
      trendingDesc: 'Cliquez sur un modèle pour éditer ses calques directement dans ShareTara Studio.',
      allTemplatesLink: 'Tous les modèles →',
      recentTitle: 'Outils Récemment Ajoutés',
      recentDesc: 'Derniers studios interactifs, fiches éducatives et créateurs saisonniers.',
      countriesTitle: 'Catégories par Pays Internationaux',
      countriesDesc: 'Modèles et jours fériés adaptés à chaque marché international.',
      whyTitle: 'Pourquoi choisir ShareTara ?',
      why1Title: 'Zéro Envoi Serveur',
      why1Desc:
        'Vos photos, cartes, redimensionnements et codes QR sont traités localement dans votre navigateur.',
      why2Title: '250+ Calques Modifiables',
      why2Desc:
        'Aucun aperçu figé : textes, cadres photo, formes et motifs sont entièrement modifiables.',
      why3Title: 'Calendriers Internationaux',
      why3Desc:
        'Fêtes dédiées pour la France, l’Allemagne, le Royaume-Uni, les États-Unis, le Canada, l’Irlande, l’Australie et la Nouvelle-Zélande.',
      faqTitle: 'Questions Fréquentes (FAQ)',
      faqDesc: 'Tout savoir sur la confidentialité locale, les exports et les calendriers internationaux.',
      viewFullFaq: 'Voir la FAQ complète →',
    },
    tool: {
      openTool: 'Ouvrir l’outil',
      browserBased: '100 % Navigateur',
      aboutPrefix: 'À propos de',
      howToUsePrefix: 'Comment utiliser',
      mainFeatures: 'Fonctionnalités Principales',
      commonUseCases: 'Cas d’Utilisation Courants',
      practicalExamples: 'Exemples Pratiques',
      faqsHeading: 'Questions Fréquentes',
      privacyHeading: 'Confidentialité & Traitement Local',
      relatedTemplates: 'Modèles Associés',
      browseAll: 'Tout voir',
      relatedTools: 'Outils Similaires',
      allTools: 'Outils',
    },
    pages: {
      studioTitle: 'Studio Cartes de Vœux & Design',
      studioSubtitle:
        'Personnalisez plus de 250 modèles modifiables avec photos locales et export PNG, JPG, PDF, GIF ou Vidéo.',
      templatesTitle: 'Modèles de Cartes & Visuels Modifiables',
      templatesSubtitle:
        'Ouvrez chaque modèle dans ShareTara Studio pour modifier textes, cadres photo, couleurs et polices.',
      festivalsTitle: 'Studio des Fêtes & Jours Fériés Internationaux',
      festivalsSubtitle:
        'Consultez les prochaines fêtes en France, Europe, Amérique du Nord et Océanie et créez une carte assortie.',
      toolsTitle: 'Tous les Outils Créatifs & Utilitaires',
      toolsSubtitle:
        'Chaque outil ShareTara fonctionne sans inscription ni transfert de fichiers sur serveur.',
      faqTitle: 'Questions Fréquentes (FAQ)',
      faqSubtitle:
        'Réponses sur le Studio Nouvel An 2027, l’export GIF/PDF/PNG, la confidentialité navigateur et la transparence publicitaire.',
    },
    ad: {
      label: 'PUBLICITÉ',
      notice: 'Espace sponsorisé finançant nos outils créatifs gratuits · Aucun transfert de fichier',
    },
    footer: {
      description:
        'Plateforme internationale de création de cartes de vœux et d’utilitaires web 100 % privés pour l’Europe, l’Amérique du Nord et l’Océanie.',
      privacyBadge: 'Traitement 100 % navigateur · Aucun envoi de fichier',
      creativeStudios: 'Studios Créatifs',
      popularUtilities: 'Utilitaires Populaires',
      companyLegal: 'Entreprise & Mentions',
      supportedRegions: 'Régions Prises en Charge',
      rightsReserved: 'Tous droits réservés.',
      zeroUploads: 'Créer. Personnaliser. Partager. · Zéro transfert serveur',
    },
  },
  de: {
    nav: {
      tools: 'Werkzeuge',
      studio: 'Karten-Studio',
      templates: 'Vorlagen',
      festivals: 'Feiertage',
      faq: 'FAQ',
      about: 'Über uns',
      openStudio: 'Studio öffnen',
      openCardStudio: 'Karten-Studio öffnen',
      language: 'Sprache',
    },
    banner: {
      spotlight: 'NEUJAHR 2027 & FESTTAGS-HIGHLIGHT',
      countdownFallback: 'Countdown bis 1. Januar 2027',
      countdownUntil: 'bis 2027',
      title: 'Animierte Neujahr-2027- & Festtagskarten gestalten',
      desc: 'Gestalten Sie Gold- & Mitternachts-Vorlagen mit animiertem Umschlag-Effekt, eigenen Fotos, Glückwünschen und sofortigem PNG-, JPG-, PDF-, GIF- oder Video-Export – kostenlos & 100 % lokal im Browser.',
      ctaNewYear: 'Neujahr 2027 Karte erstellen',
      ctaChristmas: 'Weihnachtskarten-Studio',
      ctaCalendar: 'Feiertagskalender',
      featured: 'Empfohlenes Design 2027',
      tapToOpen: 'Antippen zum Öffnen des Umschlags & Bearbeiten im Studio',
      customizeCard: 'Anpassen',
    },
    hero: {
      tagline: 'Erstellen. Anpassen. Teilen. · Deutschland · Europa · USA · Kanada · UK',
      title: 'Internationales Kreativ-Studio & Browser-Werkzeuge',
      desc: 'Gestalten Sie individuelle Grußkarten, entdecken Sie über 250 editierbare Vorlagen, formatieren Sie Social-Media-Beiträge und nutzen Sie 45+ Tools direkt im Browser – ohne Server-Upload oder Wasserzeichen.',
      primaryCta: 'Grußkarten-Studio öffnen',
      secondaryCta: 'Alle Werkzeuge entdecken',
      workingTools: 'Aktive Tools',
      editableTemplates: 'Editierbare Vorlagen',
      exports: 'PNG, JPG, PDF & GIF Export',
      localPrivacy: '100 % Lokaler Datenschutz',
    },
    home: {
      searchTitle: 'Alle Werkzeuge durchsuchen',
      searchDesc: 'Filtern Sie browserbasierte Karten-Studios, Bildeditoren, Text-Tools und Generatoren.',
      searchPlaceholder: 'Tools suchen (z. B. Weihnachten, QR, Discord, Collage)...',
      allLabel: 'Alle',
      noMatch: 'Keine passenden Tools gefunden. Versuchen Sie „Karte“, „QR“ oder „Text“.',
      popularTitle: 'Beliebte Werkzeuge',
      popularDesc: 'Meistgenutzte Design-Studios und Online-Tools in Europa, Nordamerika und Ozeanien.',
      viewAllTools: 'Alle Werkzeuge →',
      festivalTitle: 'Feiertags-Karten-Studio',
      festivalDesc:
        'Spezielle Karten-Editoren für Weihnachten, Neujahr, Silvester, Ostern, Muttertag, Vatertag und Halloween.',
      openFestivalStudio: 'Feiertags-Studio öffnen →',
      liveCalendar: 'Live-Feiertagskalender',
      upcomingTitle: 'Bevorstehende Internationale Feiertage',
      upcomingDesc:
        'Präzise regionale Termine für Deutschland, Frankreich, Großbritannien, Irland, USA, Kanada, Australien und Neuseeland.',
      allRegions: 'Alle Regionen',
      today: 'Heute',
      inDays: 'In',
      createCard: 'Karte gestalten',
      spotlightTag: 'Browser-Design-Engine',
      spotlightTitle: 'Professioneller Grußkarten-Editor',
      spotlightDesc:
        'Bearbeiten Sie jede Ebene direkt im Browser: eigene Fotos hochladen, Formen und Sticker platzieren, Schriften kombinieren, lokal speichern und als PNG, JPG, PDF oder GIF exportieren.',
      launchStudio: 'Studio starten',
      browseTemplates: 'Vorlagen ansehen',
      imageTitle: 'Bildbearbeitung',
      imageDesc: 'Fotocollagen erstellen, Maße exakt anpassen und PNG/JPG/WebP lokal komprimieren.',
      socialTitle: 'Social-Media-Grafiken',
      socialDesc:
        'Exakte Formate für Instagram Stories, Facebook-Titelbilder, Pinterest-Pins, YouTube-Thumbnails und Poster.',
      textTitle: 'Text- & Produktivitäts-Tools',
      textDesc:
        'Unicode-Schriftgeneratoren, LinkedIn- & X-Formatter, Discord-Zeitstempel, Textvergleich und Listen-Bereinigung.',
      generatorsTitle: 'Zufallsgeneratoren & Lernspiele',
      generatorsDesc:
        'Größenvergleich-Diagramme, Namensgeneratoren, Worträtsel und digitale Ausmalbilder.',
      trendingTitle: 'Beliebte Editierbare Vorlagen',
      trendingDesc: 'Klicken Sie auf eine Vorlage, um alle Ebenen direkt in ShareTara Studio zu öffnen.',
      allTemplatesLink: 'Alle Vorlagen →',
      recentTitle: 'Neu hinzugefügte Tools',
      recentDesc: 'Neueste Kreativ-Studios, Unterrichtsvorlagen und saisonale Kartendesigner.',
      countriesTitle: 'Internationale Länder-Kategorien',
      countriesDesc: 'Abgestimmte Feiertage und Kartenvorlagen für internationale Regionen.',
      whyTitle: 'Warum ShareTara wählen?',
      why1Title: 'Kein Server-Upload',
      why1Desc:
        'Alle Fotos, Designs, Bildgrößenänderungen und QR-Codes werden vollständig lokal im Browser verarbeitet.',
      why2Title: '250+ Echte Ebenen-Vorlagen',
      why2Desc:
        'Keine starren Bildvorlagen – Texte, Fotorahmen, Formen und Muster bleiben jederzeit editierbar.',
      why3Title: 'Internationale Feiertagsdaten',
      why3Desc:
        'Eigene Kalender und Vorlagen für Deutschland, Frankreich, UK, Irland, USA, Kanada, Australien und Neuseeland.',
      faqTitle: 'Häufig gestellte Fragen',
      faqDesc: 'Antworten zu Datenschutz im Browser, Karten-Exporten und internationalen Terminen.',
      viewFullFaq: 'Komplette FAQ & Richtlinien →',
    },
    tool: {
      openTool: 'Tool öffnen',
      browserBased: '100 % Browserbasiert',
      aboutPrefix: 'Über',
      howToUsePrefix: 'Anleitung:',
      mainFeatures: 'Hauptfunktionen',
      commonUseCases: 'Typische Anwendungsfälle',
      practicalExamples: 'Praktische Beispiele',
      faqsHeading: 'Häufig gestellte Fragen',
      privacyHeading: 'Datenschutz & Lokale Verarbeitung',
      relatedTemplates: 'Passende Vorlagen',
      browseAll: 'Alle ansehen',
      relatedTools: 'Ähnliche Tools',
      allTools: 'Werkzeuge',
    },
    pages: {
      studioTitle: 'Grußkarten- & Design-Studio',
      studioSubtitle:
        'Wählen Sie aus über 250 editierbaren Vorlagen, fügen Sie Fotos hinzu und exportieren Sie PNG, JPG, PDF, GIF oder Video.',
      templatesTitle: 'Editierbare Karten- & Design-Vorlagen',
      templatesSubtitle:
        'Jede Vorlage öffnet sich direkt mit bearbeitbaren Texten, Fotorahmen und Ebenen im ShareTara Studio.',
      festivalsTitle: 'Internationales Feiertags-Studio',
      festivalsSubtitle:
        'Entdecken Sie kommende Feiertage in Deutschland, Europa, Nordamerika und Ozeanien mit passendem Kartendesigner.',
      toolsTitle: 'Alle Kreativ- & Online-Werkzeuge',
      toolsSubtitle:
        'Jedes ShareTara-Werkzeug läuft lokal im Browser – ohne Registrierung, Wasserzeichen oder Datei-Upload.',
      faqTitle: 'Häufig gestellte Fragen (FAQ)',
      faqSubtitle:
        'Informationen zu Neujahr-2027-Karten, GIF/PDF/PNG-Exporten, lokalem Datenschutz und Werberichtlinien.',
    },
    ad: {
      label: 'ANZEIGE',
      notice: 'Werbefinanzierte kostenlose Browser-Tools · Keine Server-Uploads',
    },
    footer: {
      description:
        'Internationales Kreativ-Studio und datenschutzfreundliche Browser-Tools für Feiertage, Design und Textformatierung.',
      privacyBadge: '100 % Verarbeitung im Browser · Kein Datei-Upload',
      creativeStudios: 'Kreativ-Studios',
      popularUtilities: 'Beliebte Werkzeuge',
      companyLegal: 'Unternehmen & Rechtliches',
      supportedRegions: 'Unterstützte Regionen',
      rightsReserved: 'Alle Rechte vorbehalten.',
      zeroUploads: 'Erstellen. Anpassen. Teilen. · Ohne Server-Upload',
    },
  },
  es: {
    nav: {
      tools: 'Herramientas',
      studio: 'Estudio Tarjetas',
      templates: 'Plantillas',
      festivals: 'Festividades',
      faq: 'FAQ',
      about: 'Acerca de',
      openStudio: 'Abrir Estudio',
      openCardStudio: 'Abrir Estudio de Tarjetas',
      language: 'Idioma',
    },
    banner: {
      spotlight: 'ESPECIAL AÑO NUEVO 2027 Y FESTIVIDADES',
      countdownFallback: 'Cuenta regresiva al 1 de enero de 2027',
      countdownUntil: 'para 2027',
      title: 'Crea Tarjetas Animadas de Año Nuevo 2027 y Fiestas',
      desc: 'Personaliza plantillas doradas y nocturnas con apertura de sobre interactiva, tus fotos, dedicatorias y exportación en PNG, JPG, PDF, GIF o video—gratis y 100 % privado en tu navegador.',
      ctaNewYear: 'Crear tarjeta Año Nuevo 2027',
      ctaChristmas: 'Tarjetas de Navidad',
      ctaCalendar: 'Calendario Internacional',
      featured: 'Diseño destacado 2027',
      tapToOpen: 'Toca para abrir el sobre y editar capas en el Estudio',
      customizeCard: 'Personalizar',
    },
    hero: {
      tagline: 'Crear. Personalizar. Compartir. · EE. UU. · Europa · Canadá · Reino Unido',
      title: 'Estudio Creativo Internacional y Herramientas Web',
      desc: 'Diseña tarjetas personalizadas, explora más de 250 plantillas editables, da formato a tus redes sociales y usa más de 45 utilidades en tu navegador sin subir archivos al servidor.',
      primaryCta: 'Abrir Estudio de Tarjetas',
      secondaryCta: 'Explorar herramientas',
      workingTools: 'Herramientas Activas',
      editableTemplates: 'Plantillas Editables',
      exports: 'Exportación PNG, JPG, PDF y GIF',
      localPrivacy: '100 % Privacidad Local',
    },
    home: {
      searchTitle: 'Buscar todas las herramientas',
      searchDesc: 'Filtra creadores de tarjetas, editores de fotos, formateadores y utilidades.',
      searchPlaceholder: 'Buscar herramientas (ej. Navidad, QR, Discord, Collage)...',
      allLabel: 'Todas',
      noMatch: 'No se encontraron herramientas. Prueba buscando "tarjeta", "QR" o "texto".',
      popularTitle: 'Herramientas Populares',
      popularDesc: 'Estudios y utilidades más usadas en América del Norte, Europa y Oceanía.',
      viewAllTools: 'Ver todas →',
      festivalTitle: 'Estudio de Festividades',
      festivalDesc:
        'Creadores dedicados para Navidad, Año Nuevo, San Valentín, Pascua, Día de la Madre, Padre y Halloween.',
      openFestivalStudio: 'Abrir Estudio de Fiestas →',
      liveCalendar: 'Calendario Regional en Vivo',
      upcomingTitle: 'Próximas Festividades Internacionales',
      upcomingDesc:
        'Fechas exactas por país incluyendo EE. UU., Canadá, Reino Unido, Irlanda, Alemania, Francia, Australia y Nueva Zelanda.',
      allRegions: 'Todas las regiones',
      today: 'Hoy',
      inDays: 'En',
      createCard: 'Crear tarjeta',
      spotlightTag: 'Motor Gráfico en Navegador',
      spotlightTitle: 'Creador Avanzado de Tarjetas',
      spotlightDesc:
        'Edita cada capa en tu navegador: sube fotos locales, combina formas y pegatinas, elige tipografías, guarda borradores y descarga en PNG, JPG, PDF o GIF animado.',
      launchStudio: 'Abrir Estudio Completo',
      browseTemplates: 'Ver plantillas',
      imageTitle: 'Edición de Imágenes',
      imageDesc: 'Crea collages de fotos, cambia dimensiones y comprime PNG/JPG/WebP localmente.',
      socialTitle: 'Diseño para Redes Sociales',
      socialDesc:
        'Medidas exactas para Instagram Stories, portadas de Facebook, Pinterest, miniaturas de YouTube y carteles.',
      textTitle: 'Texto y Utilidades',
      textDesc:
        'Conversores de fuentes Unicode, formateadores para LinkedIn y X, marcas de Discord y comparadores de texto.',
      generatorsTitle: 'Generadores y Juegos Interactivos',
      generatorsDesc:
        'Gráficos de altura, generadores de nombres, sopas de letras y libro para colorear digital.',
      trendingTitle: 'Plantillas Editables en Tendencia',
      trendingDesc: 'Haz clic en cualquier plantilla para editar sus capas en ShareTara Studio.',
      allTemplatesLink: 'Todas las plantillas →',
      recentTitle: 'Herramientas Recientes',
      recentDesc: 'Nuevos estudios interactivos, fichas escolares y calendarios festivos.',
      countriesTitle: 'Categorías por Países',
      countriesDesc: 'Festividades y diseños adaptados a mercados internacionales.',
      whyTitle: '¿Por qué elegir ShareTara?',
      why1Title: 'Cero Subidas al Servidor',
      why1Desc:
        'Todas tus fotos, tarjetas, recortes y códigos QR se procesan localmente en tu dispositivo.',
      why2Title: '250+ Capas Editables Reales',
      why2Desc:
        'Sin plantillas estáticas: modifica textos, fotos, formas, fondos y bordes libremente.',
      why3Title: 'Fechas Internacionales Precisas',
      why3Desc:
        'Calendarios dedicados para Estados Unidos, Canadá, Reino Unido, Irlanda, Alemania, Francia, Australia y Nueva Zelanda.',
      faqTitle: 'Preguntas Frecuentes',
      faqDesc: 'Respuestas sobre privacidad local, formatos de exportación y fechas internacionales.',
      viewFullFaq: 'Ver guía completa de FAQ →',
    },
    tool: {
      openTool: 'Abrir herramienta',
      browserBased: '100 % en Navegador',
      aboutPrefix: 'Acerca de',
      howToUsePrefix: 'Cómo usar',
      mainFeatures: 'Características Principales',
      commonUseCases: 'Casos de Uso Comunes',
      practicalExamples: 'Ejemplos Prácticos',
      faqsHeading: 'Preguntas Frecuentes',
      privacyHeading: 'Privacidad y Procesamiento Local',
      relatedTemplates: 'Plantillas Relacionadas',
      browseAll: 'Ver todas',
      relatedTools: 'Herramientas Relacionadas',
      allTools: 'Herramientas',
    },
    pages: {
      studioTitle: 'Estudio de Tarjetas y Diseño',
      studioSubtitle:
        'Personaliza más de 250 plantillas editables, añade fotos locales y descarga en PNG, JPG, PDF, GIF o Video.',
      templatesTitle: 'Plantillas Editables de Tarjetas y Diseño',
      templatesSubtitle:
        'Cada plantilla se abre en ShareTara Studio con capas de texto, marcos de foto y colores modificables.',
      festivalsTitle: 'Estudio Internacional de Festividades',
      festivalsSubtitle:
        'Consulta próximos festivos en América del Norte, Europa y Oceanía y crea una tarjeta al instante.',
      toolsTitle: 'Todas las Herramientas Creativas',
      toolsSubtitle:
        'Cada herramienta funciona directamente en tu navegador sin registros, marcas de agua ni subidas.',
      faqTitle: 'Preguntas Frecuentes (FAQ)',
      faqSubtitle:
        'Todo sobre tarjetas de Año Nuevo 2027, exportación GIF/PDF/PNG, privacidad local y políticas publicitarias.',
    },
    ad: {
      label: 'PUBLICIDAD',
      notice: 'Espacio patrocinado que mantiene gratuitas nuestras herramientas · Sin subir archivos',
    },
    footer: {
      description:
        'Estudio creativo internacional y suite de utilidades en navegador para celebraciones, diseño y texto en América del Norte, Europa y Oceanía.',
      privacyBadge: 'Procesamiento 100 % en navegador · Sin subida de archivos',
      creativeStudios: 'Estudios Creativos',
      popularUtilities: 'Utilidades Populares',
      companyLegal: 'Empresa y Legal',
      supportedRegions: 'Regiones Compatibles',
      rightsReserved: 'Todos los derechos reservados.',
      zeroUploads: 'Crear. Personalizar. Compartir. · Sin envíos al servidor',
    },
  },
  it: {
    nav: {
      tools: 'Strumenti',
      studio: 'Studio Biglietti',
      templates: 'Modelli',
      festivals: 'Festività',
      faq: 'FAQ',
      about: 'Info',
      openStudio: 'Apri Studio',
      openCardStudio: 'Apri Studio Biglietti',
      language: 'Lingua',
    },
    banner: {
      spotlight: 'SPECIALE CAPODANNO 2027 & FESTIVITÀ',
      countdownFallback: 'Conto alla rovescia al 1° gennaio 2027',
      countdownUntil: 'al 2027',
      title: 'Crea Biglietti Animati per Capodanno 2027 e Feste',
      desc: 'Personalizza modelli oro reale e notte stellata con apertura animata della busta, foto personali, dediche ed esportazione in PNG, JPG, PDF, GIF o video—gratis e 100% privato nel browser.',
      ctaNewYear: 'Crea biglietto 2027',
      ctaChristmas: 'Biglietti di Natale',
      ctaCalendar: 'Calendario Internazionale',
      featured: 'Modello 2027 in evidenza',
      tapToOpen: 'Tocca per aprire la busta e modificare i livelli in Studio',
      customizeCard: 'Personalizza',
    },
    hero: {
      tagline: 'Crea. Personalizza. Condividi. · Italia · Europa · USA · Canada · Regno Unito',
      title: 'Studio Creativo Internazionale e Strumenti Web',
      desc: 'Progetta biglietti d’auguri personalizzati, esplora oltre 250 modelli modificabili, formatta post social e usa 45+ strumenti direttamente nel browser senza caricamenti su server.',
      primaryCta: 'Apri Studio Biglietti',
      secondaryCta: 'Esplora gli strumenti',
      workingTools: 'Strumenti Attivi',
      editableTemplates: 'Modelli Modificabili',
      exports: 'Export PNG, JPG, PDF e GIF',
      localPrivacy: '100% Privacy Locale',
    },
    home: {
      searchTitle: 'Cerca tra tutti gli strumenti',
      searchDesc: 'Filtra creatori di biglietti, editor immagini, formattatori di testo e utility.',
      searchPlaceholder: 'Cerca strumenti (es. Natale, QR, Discord, Collage)...',
      allLabel: 'Tutti',
      noMatch: 'Nessuno strumento trovato. Prova a cercare "card", "QR" o "testo".',
      popularTitle: 'Strumenti Popolari',
      popularDesc: 'Gli studi e le utility più usati in Europa, Nord America e Oceania.',
      viewAllTools: 'Vedi tutti →',
      festivalTitle: 'Studio Biglietti Festivi',
      festivalDesc:
        'Editor dedicati per Natale, Capodanno, San Valentino, Pasqua, Festa della Mamma, Papà e Halloween.',
      openFestivalStudio: 'Apri Studio Feste →',
      liveCalendar: 'Calendario Regionale Live',
      upcomingTitle: 'Prossime Festività Internazionali',
      upcomingDesc:
        'Date regionali accurate per Europa, USA, Canada, Regno Unito, Irlanda, Australia e Nuova Zelanda.',
      allRegions: 'Tutte le regioni',
      today: 'Oggi',
      inDays: 'Tra',
      createCard: 'Crea biglietto',
      spotlightTag: 'Motore Grafico Browser',
      spotlightTitle: 'Creatore Avanzato di Biglietti d’Auguri',
      spotlightDesc:
        'Modifica ogni livello nel browser: carica foto locali, sposta forme e adesivi, abbina font eleganti, salva bozze in locale ed esporta in PNG, JPG, PDF o GIF animata.',
      launchStudio: 'Avvia Studio Completo',
      browseTemplates: 'Sfoglia modelli',
      imageTitle: 'Strumenti Immagini',
      imageDesc: 'Crea collage fotografici, ridimensiona e comprimi immagini PNG/JPG/WebP in locale.',
      socialTitle: 'Grafica Social Media',
      socialDesc:
        'Formati perfetti per Storie Instagram, copertine Facebook, Pinterest, miniature YouTube e poster.',
      textTitle: 'Testo e Utility',
      textDesc:
        'Generatori di font Unicode, formattatori LinkedIn e X, timestamp Discord e confronto testi.',
      generatorsTitle: 'Generatori e Giochi Interattivi',
      generatorsDesc:
        'Confronto altezze, generatori di nomi, crucipuzzle e pagine digitali da colorare.',
      trendingTitle: 'Modelli Modificabili di Tendenza',
      trendingDesc: 'Clicca su un modello per modificare subito i livelli in ShareTara Studio.',
      allTemplatesLink: 'Tutti i modelli →',
      recentTitle: 'Strumenti Aggiunti di Recente',
      recentDesc: 'Nuovi studi interattivi, schede scolastiche e festività internazionali.',
      countriesTitle: 'Categorie Internazionali per Paese',
      countriesDesc: 'Festività e modelli creati per i mercati internazionali.',
      whyTitle: 'Perché scegliere ShareTara?',
      why1Title: 'Zero Caricamenti su Server',
      why1Desc:
        'Foto, progetti grafici, ridimensionamenti e codici QR vengono elaborati interamente nel browser.',
      why2Title: '250+ Modelli a Livelli Reali',
      why2Desc:
        'Nessuna immagine statica: ogni testo, cornice foto, forma e sfondo è personalizzabile.',
      why3Title: 'Pensato per Date Internazionali',
      why3Desc:
        'Calendari dedicati per Europa, Nord America, Regno Unito, Irlanda, Australia e Nuova Zelanda.',
      faqTitle: 'Domande Frequenti',
      faqDesc: 'Risposte su privacy locale, formati di esportazione e festività internazionali.',
      viewFullFaq: 'Vedi tutte le FAQ →',
    },
    tool: {
      openTool: 'Apri strumento',
      browserBased: '100% nel Browser',
      aboutPrefix: 'Informazioni su',
      howToUsePrefix: 'Come usare',
      mainFeatures: 'Caratteristiche Principali',
      commonUseCases: 'Casi d’Uso Comuni',
      practicalExamples: 'Esempi Pratici',
      faqsHeading: 'Domande Frequenti',
      privacyHeading: 'Privacy ed Elaborazione Locale',
      relatedTemplates: 'Modelli Correlati',
      browseAll: 'Vedi tutti',
      relatedTools: 'Strumenti Correlati',
      allTools: 'Strumenti',
    },
    pages: {
      studioTitle: 'Studio Biglietti d’Auguri e Design',
      studioSubtitle:
        'Personalizza oltre 250 modelli modificabili con foto locali ed esportazione PNG, JPG, PDF, GIF o Video.',
      templatesTitle: 'Modelli Modificabili per Biglietti e Grafica',
      templatesSubtitle:
        'Ogni modello si apre in ShareTara Studio con livelli modificabili e zero filigrane.',
      festivalsTitle: 'Studio Internazionale delle Festività',
      festivalsSubtitle:
        'Scopri le prossime feste in Europa, Nord America e Oceania e crea il tuo biglietto.',
      toolsTitle: 'Tutti gli Strumenti Creativi e Utility',
      toolsSubtitle:
        'Ogni strumento funziona nel browser senza account obbligatori, filigrane o caricamenti.',
      faqTitle: 'Domande Frequenti (FAQ)',
      faqSubtitle:
        'Informazioni su biglietti di Capodanno 2027, export GIF/PDF/PNG, privacy locale e policy pubblicitarie.',
    },
    ad: {
      label: 'PUBBLICITÀ',
      notice: 'Spazio sponsorizzato a supporto degli strumenti gratuiti · Zero caricamenti su server',
    },
    footer: {
      description:
        'Studio creativo internazionale e suite di strumenti web privati per celebrazioni, grafica e testi in Europa, Nord America e Oceania.',
      privacyBadge: 'Elaborazione 100% locale · Nessun caricamento file',
      creativeStudios: 'Studi Creativi',
      popularUtilities: 'Utility Popolari',
      companyLegal: 'Azienda e Note Legali',
      supportedRegions: 'Regioni Supportate',
      rightsReserved: 'Tutti i diritti riservati.',
      zeroUploads: 'Crea. Personalizza. Condividi. · Zero upload su server',
    },
  },
  pt: {
    nav: {
      tools: 'Ferramentas',
      studio: 'Estúdio Cartões',
      templates: 'Modelos',
      festivals: 'Feriados',
      faq: 'FAQ',
      about: 'Sobre',
      openStudio: 'Abrir Estúdio',
      openCardStudio: 'Abrir Estúdio de Cartões',
      language: 'Idioma',
    },
    banner: {
      spotlight: 'DESTAQUE ANO NOVO 2027 & FESTIVIDADES',
      countdownFallback: 'Contagem regressiva para 1º de janeiro de 2027',
      countdownUntil: 'para 2027',
      title: 'Crie Cartões Animados de Ano Novo 2027 e Feriados',
      desc: 'Personalize modelos dourados e noturnos com abertura de envelope interativa, suas fotos, mensagens e exportação instantânea em PNG, JPG, PDF, GIF ou vídeo—grátis e 100% privado no navegador.',
      ctaNewYear: 'Criar cartão Ano Novo 2027',
      ctaChristmas: 'Cartões de Natal',
      ctaCalendar: 'Calendário Internacional',
      featured: 'Design 2027 em destaque',
      tapToOpen: 'Toque para abrir o envelope e editar camadas no Estúdio',
      customizeCard: 'Personalizar',
    },
    hero: {
      tagline: 'Criar. Personalizar. Compartilhar. · Europa · EUA · Canadá · Reino Unido',
      title: 'Estúdio Criativo Internacional e Ferramentas Web',
      desc: 'Crie cartões personalizados, explore mais de 250 modelos editáveis, formate textos para redes sociais e use mais de 45 ferramentas direto no navegador, sem enviar arquivos para servidores.',
      primaryCta: 'Abrir Estúdio de Cartões',
      secondaryCta: 'Explorar ferramentas',
      workingTools: 'Ferramentas Ativas',
      editableTemplates: 'Modelos Editáveis',
      exports: 'Exportação PNG, JPG, PDF e GIF',
      localPrivacy: '100% Privacidade Local',
    },
    home: {
      searchTitle: 'Pesquisar todas as ferramentas',
      searchDesc: 'Filtre estúdios de cartões, editores de fotos, formatadores e utilidades.',
      searchPlaceholder: 'Buscar ferramentas (ex: Natal, QR, Discord, Colagem)...',
      allLabel: 'Todas',
      noMatch: 'Nenhuma ferramenta encontrada. Tente buscar "cartão", "QR" ou "texto".',
      popularTitle: 'Ferramentas Populares',
      popularDesc: 'Estúdios e utilitários mais usados na América do Norte, Europa e Oceania.',
      viewAllTools: 'Ver todas →',
      festivalTitle: 'Estúdio de Feriados e Festas',
      festivalDesc:
        'Criadores dedicados para Natal, Ano Novo, Dia dos Namorados, Páscoa, Dia das Mães, Pais e Halloween.',
      openFestivalStudio: 'Abrir Estúdio de Festas →',
      liveCalendar: 'Calendário Regional ao Vivo',
      upcomingTitle: 'Próximas Datas Internacionais',
      upcomingDesc:
        'Datas precisas para Estados Unidos, Canadá, Reino Unido, Irlanda, Alemanha, França, Austrália e Nova Zelândia.',
      allRegions: 'Todas as regiões',
      today: 'Hoje',
      inDays: 'Em',
      createCard: 'Criar cartão',
      spotlightTag: 'Motor Gráfico no Navegador',
      spotlightTitle: 'Criador Avançado de Cartões',
      spotlightDesc:
        'Edite cada camada no navegador: envie fotos locais, ajuste formas e adesivos, escolha fontes, salve rascunhos e exporte em PNG, JPG, PDF ou GIF animado.',
      launchStudio: 'Abrir Estúdio Completo',
      browseTemplates: 'Ver modelos',
      imageTitle: 'Edição de Imagens',
      imageDesc: 'Crie colagens de fotos, redimensione dimensões e comprima PNG/JPG/WebP localmente.',
      socialTitle: 'Design para Redes Sociais',
      socialDesc:
        'Dimensões exatas para Instagram Stories, capas de Facebook, Pinterest, miniaturas do YouTube e pôsteres.',
      textTitle: 'Texto e Utilidades',
      textDesc:
        'Conversores de fontes Unicode, formatadores LinkedIn e X, timestamps do Discord e comparação de texto.',
      generatorsTitle: 'Geradores e Jogos Interativos',
      generatorsDesc:
        'Comparador de alturas, geradores de nomes, caça-palavras e livro de colorir digital.',
      trendingTitle: 'Modelos Editáveis em Alta',
      trendingDesc: 'Clique em qualquer modelo para abrir suas camadas direto no ShareTara Studio.',
      allTemplatesLink: 'Todos os modelos →',
      recentTitle: 'Adicionados Recentemente',
      recentDesc: 'Novos estúdios interativos, planilhas escolares e cartões regionais.',
      countriesTitle: 'Categorias Internacionais por País',
      countriesDesc: 'Datas comemorativas e modelos criados para mercados internacionais.',
      whyTitle: 'Por que escolher o ShareTara?',
      why1Title: 'Zero Envio ao Servidor',
      why1Desc:
        'Suas fotos, cartões, redimensionamentos e QR codes são processados localmente no dispositivo.',
      why2Title: '250+ Camadas Editáveis Reais',
      why2Desc:
        'Nada de imagens fixas: textos, molduras de fotos, formas e padrões podem ser alterados livremente.',
      why3Title: 'Datas Internacionais Precisas',
      why3Desc:
        'Calendários dedicados para EUA, Canadá, Reino Unido, Irlanda, Alemanha, França, Austrália e Nova Zelândia.',
      faqTitle: 'Perguntas Frequentes',
      faqDesc: 'Respostas sobre privacidade no navegador, exportações e calendários regionais.',
      viewFullFaq: 'Ver guia completo de FAQ →',
    },
    tool: {
      openTool: 'Abrir ferramenta',
      browserBased: '100% no Navegador',
      aboutPrefix: 'Sobre',
      howToUsePrefix: 'Como usar',
      mainFeatures: 'Principais Recursos',
      commonUseCases: 'Casos de Uso Comuns',
      practicalExamples: 'Exemplos Práticos',
      faqsHeading: 'Perguntas Frequentes',
      privacyHeading: 'Privacidade e Processamento Local',
      relatedTemplates: 'Modelos Relacionados',
      browseAll: 'Ver todos',
      relatedTools: 'Ferramentas Relacionadas',
      allTools: 'Ferramentas',
    },
    pages: {
      studioTitle: 'Estúdio de Cartões e Design',
      studioSubtitle:
        'Personalize mais de 250 modelos editáveis com fotos locais e download em PNG, JPG, PDF, GIF ou Vídeo.',
      templatesTitle: 'Modelos Editáveis de Cartões e Design',
      templatesSubtitle:
        'Cada modelo abre direto no ShareTara Studio com camadas personalizáveis e sem marca d’água.',
      festivalsTitle: 'Estúdio Internacional de Feriados',
      festivalsSubtitle:
        'Confira próximos feriados na América do Norte, Europa e Oceania e crie seu cartão.',
      toolsTitle: 'Todas as Ferramentas Criativas',
      toolsSubtitle:
        'Todas as ferramentas rodam direto no navegador sem cadastro, marca d’água ou upload.',
      faqTitle: 'Perguntas Frequentes (FAQ)',
      faqSubtitle:
        'Tudo sobre cartões de Ano Novo 2027, exportação GIF/PDF/PNG, privacidade local e políticas de anúncios.',
    },
    ad: {
      label: 'PUBLICIDADE',
      notice: 'Espaço patrocinado que mantém nossas ferramentas gratuitas · Sem envio de arquivos',
    },
    footer: {
      description:
        'Estúdio criativo internacional e conjunto de ferramentas no navegador para celebrações, design e textos na América do Norte, Europa e Oceania.',
      privacyBadge: 'Processamento 100% local · Sem envio de arquivos',
      creativeStudios: 'Estúdios Criativos',
      popularUtilities: 'Utilidades Populares',
      companyLegal: 'Empresa e Legal',
      supportedRegions: 'Regiões Suportadas',
      rightsReserved: 'Todos os direitos reservados.',
      zeroUploads: 'Criar. Personalizar. Compartilhar. · Zero envios ao servidor',
    },
  },
  id: {
    nav: {
      tools: 'Alat',
      studio: 'Studio Kartu',
      templates: 'Templat',
      festivals: 'Festival',
      faq: 'FAQ',
      about: 'Tentang',
      openStudio: 'Buka Studio',
      openCardStudio: 'Buka Studio Kartu',
      language: 'Bahasa',
    },
    banner: {
      spotlight: 'SOROTAN TAHUN BARU 2027 & FESTIVAL INTERNASIONAL',
      countdownFallback: 'Hitung mundur menuju 1 Januari 2027',
      countdownUntil: 'menuju 2027',
      title: 'Buat Kartu Ucapan Animasi Tahun Baru 2027 & Hari Raya',
      desc: 'Kustomisasi templat emas kerajaan & malam berbintang dengan animasi buka amplop, foto pribadi, ucapan, serta ekspor instan PNG, JPG, PDF, GIF, atau video—gratis dan 100% privasi di browser.',
      ctaNewYear: 'Buat Kartu Tahun Baru 2027',
      ctaChristmas: 'Kartu Natal',
      ctaCalendar: 'Kalender Festival',
      featured: 'Desain Unggulan 2027',
      tapToOpen: 'Ketuk untuk membuka amplop & edit lapisan di Studio',
      customizeCard: 'Kustomisasi Kartu',
    },
    hero: {
      tagline: 'Buat. Kustomisasi. Bagikan. · Indonesia · AS · Inggris · Eropa · Australia',
      title: 'Studio Kreatif Internasional & Utilitas Browser',
      desc: 'Desain kartu ucapan pribadi, jelajahi 290+ templat perayaan yang dapat diedit, atur teks media sosial, dan jalankan 50+ alat kreatif langsung di browser Anda—tanpa unggah file ke server dan tanpa watermark.',
      primaryCta: 'Buka Studio Kartu Ucapan',
      secondaryCta: 'Jelajahi Semua Alat',
      workingTools: 'Alat Aktif',
      editableTemplates: 'Templat Dapat Diedit',
      exports: 'Ekspor PNG, JPG, PDF & GIF',
      localPrivacy: '100% Privasi Lokal',
    },
    home: {
      searchTitle: 'Cari Semua Alat',
      searchDesc: 'Filter pembuat kartu ucapan, editor foto, pemformat teks, dan generator interaktif.',
      searchPlaceholder: 'Cari alat (mis. Natal, Tahun Baru, Lebaran, QR, Kolase)...',
      allLabel: 'Semua',
      noMatch: 'Tidak ada alat yang cocok. Coba cari "kartu", "QR", atau "teks".',
      popularTitle: 'Alat Populer',
      popularDesc: 'Studio dan utilitas yang paling sering digunakan di seluruh dunia.',
      viewAllTools: 'Lihat semua alat →',
      festivalTitle: 'Studio Kartu Festival Internasional',
      festivalDesc:
        'Pembuat kartu khusus untuk Tahun Baru, Natal, Idul Fitri / Lebaran, Imlek, St. Patrick, Halloween, Paskah, Hari Ibu, dan Hari Kemerdekaan.',
      openFestivalStudio: 'Buka Studio Festival →',
      liveCalendar: 'Kalender Hari Raya Internasional Live',
      upcomingTitle: 'Festival Internasional Mendatang',
      upcomingDesc:
        'Tanggal akurat untuk Indonesia, Amerika Serikat, Kanada, Inggris, Irlandia, Jerman, Prancis, Australia, dan Selandia Baru.',
      allRegions: 'Semua Negara',
      today: 'Hari Ini',
      inDays: 'Dalam',
      createCard: 'Buat Kartu',
      spotlightTag: 'Mesin Desain Browser Unggulan',
      spotlightTitle: 'Pembuat Kartu Ucapan Tingkat Lanjut',
      spotlightDesc:
        'Edit setiap lapisan langsung di browser: unggah foto keluarga, atur stiker dan bentuk, padukan font elegan, simpan draf lokal, dan ekspor PNG, JPG, PDF, atau GIF animasi.',
      launchStudio: 'Luncurkan Studio Lengkap',
      browseTemplates: 'Lihat Templat',
      imageTitle: 'Alat Edit Foto & Gambar',
      imageDesc: 'Buat kolase foto, ubah ukuran piksel, dan kompres PNG/JPG/WebP secara lokal.',
      socialTitle: 'Alat Desain Media Sosial',
      socialDesc:
        'Ukuran presisi untuk Instagram Story, Sampul Facebook, Pin Pinterest, Thumbnail YouTube, Poster, dan Spanduk.',
      textTitle: 'Alat Teks & Produktivitas',
      textDesc:
        'Konverter font Unicode keren, pemformat LinkedIn & X, timestamp Discord, pembanding teks, dan penghapus duplikat.',
      generatorsTitle: 'Generator Acak & Permainan Edukasi',
      generatorsDesc:
        'Grafik perbandingan tinggi badan, generator nama panggilan game, teka-teki kata, dan buku mewarnai digital.',
      trendingTitle: 'Templat Editan Terpopuler',
      trendingDesc: 'Klik templat mana saja untuk mengedit lapisannya langsung di ShareTara Studio.',
      allTemplatesLink: 'Semua templat →',
      recentTitle: 'Alat Terbaru Ditambahkan',
      recentDesc: 'Studio festival internasional terbaru, pembuat kartu ucapan, dan alat kelas.',
      countriesTitle: 'Kategori Negara Internasional',
      countriesDesc: 'Hari raya dan templat kartu ucapan yang disesuaikan untuk berbagai negara.',
      whyTitle: 'Mengapa Memilih ShareTara?',
      why1Title: 'Tanpa Unggah ke Server',
      why1Desc:
        'Setiap foto, kartu ucapan, kompresi gambar, dan kode QR diproses langsung di browser perangkat Anda.',
      why2Title: '290+ Lapisan Benar-Benar Bisa Diedit',
      why2Desc:
        'Bukan gambar statis—setiap templat memiliki teks, bingkai foto, stiker, dan warna yang dapat diubah bebas.',
      why3Title: 'Kalender Festival Internasional',
      why3Desc:
        'Cakupan hari besar lengkap untuk Indonesia, AS, Kanada, Inggris, Australia, Selandia Baru, Irlandia, Jerman, dan Prancis.',
      faqTitle: 'Pertanyaan yang Sering Diajukan (FAQ)',
      faqDesc: 'Jawaban tentang privasi browser, ekspor kartu, templat, dan tanggal festival internasional.',
      viewFullFaq: 'Lihat Panduan FAQ Lengkap →',
    },
    tool: {
      openTool: 'Buka Alat',
      browserBased: '100% Berbasis Browser',
      aboutPrefix: 'Tentang',
      howToUsePrefix: 'Cara Menggunakan',
      mainFeatures: 'Fitur Utama',
      commonUseCases: 'Contoh Penggunaan',
      practicalExamples: 'Inspirasi Desain',
      faqsHeading: 'Pertanyaan Umum',
      privacyHeading: 'Privasi & Pemrosesan Lokal',
      relatedTemplates: 'Templat Terkait',
      browseAll: 'Lihat semua',
      relatedTools: 'Alat Terkait',
      allTools: 'Alat',
    },
    pages: {
      studioTitle: 'Studio Kartu Ucapan & Desain',
      studioSubtitle:
        'Jelajahi 290+ templat yang dapat diedit, unggah foto lokal, edit setiap lapisan, dan unduh PNG, JPG, PDF, GIF, atau Video.',
      templatesTitle: 'Templat Kartu & Desain Dapat Diedit',
      templatesSubtitle:
        'Setiap templat langsung terbuka di ShareTara Studio dengan teks, bingkai foto, dan warna yang bebas disesuaikan.',
      festivalsTitle: 'Studio Festival & Hari Raya Internasional',
      festivalsSubtitle:
        'Temukan tanggal festival mendatang di Indonesia, Amerika, Eropa, dan Oseania serta buat kartu ucapan beserta teks salamnya dalam satu klik.',
      toolsTitle: 'Semua Alat Kreatif & Utilitas',
      toolsSubtitle:
        'Setiap alat ShareTara berjalan langsung di browser Anda tanpa unggah file, tanpa watermark, dan tanpa wajib daftar.',
      faqTitle: 'Pertanyaan yang Sering Diajukan (FAQ)',
      faqSubtitle:
        'Informasi lengkap mengenai pembuatan kartu Tahun Baru 2027, ekspor GIF/PDF/PNG, kalender internasional, privasi browser, dan kebijakan iklan.',
    },
    ad: {
      label: 'IKLAN',
      notice: 'Slot sponsor mendukung alat kreatif gratis · Tanpa unggah file ke server',
    },
    footer: {
      description:
        'Studio kreatif internasional dan rangkaian utilitas browser untuk kartu ucapan, perayaan festival, desain sosial, dan pemformatan teks lintas negara.',
      privacyBadge: 'Pemrosesan 100% di browser · Tanpa unggah file',
      creativeStudios: 'Studio Kreatif',
      popularUtilities: 'Utilitas Populer',
      companyLegal: 'Perusahaan & Kebijakan',
      supportedRegions: 'Negara yang Didukung',
      rightsReserved: 'Hak cipta dilindungi.',
      zeroUploads: 'Buat. Kustomisasi. Bagikan. · Tanpa unggah server',
    },
  },
};

export interface LocalizedPageSeo {
  homeTitle: string;
  homeDescription: string;
  homeKeywords: string[];
  studioTitle: string;
  studioDescription: string;
  studioKeywords: string[];
  templatesTitle: string;
  templatesDescription: string;
  templatesKeywords: string[];
  festivalsTitle: string;
  festivalsDescription: string;
  festivalsKeywords: string[];
  toolsTitle: string;
  toolsDescription: string;
  toolsKeywords: string[];
  faqTitle: string;
  faqDescription: string;
  faqKeywords: string[];
  toolSuffix: string;
  toolFreeModifier: string;
}

export const SEO_BY_LANG: Record<SupportedLang, LocalizedPageSeo> = {
  en: {
    homeTitle: `${SITE_NAME} – International Creative Studio, Card Maker & 46+ Free Browser Tools`,
    homeDescription:
      'Design animated New Year 2027 & holiday greeting cards, edit 250+ multi-layer templates, create photo collages, generate QR codes, and use 46+ free browser-private tools with PNG, JPG, PDF & GIF export.',
    homeKeywords: [
      'ShareTara',
      'online greeting card maker',
      'New Year 2027 card maker',
      'Christmas card maker free',
      'animated envelope greeting card',
      'photo collage maker online',
      'image resizer no upload',
      'QR code generator free',
      'fancy text generator',
      'Discord name generator',
      'international holiday calendar',
      'editable card templates',
      'browser utility tools',
      'free online design studio',
      'download PNG JPG PDF GIF card',
    ],
    studioTitle: `Greeting Card & Design Studio — Free Animated Card Maker`,
    studioDescription:
      'Design animated tap-to-open greeting cards for New Year 2027, Christmas, Birthdays, and Weddings with 250+ editable layers, personal photo uploads, and PNG/JPG/PDF/GIF/Video export.',
    studioKeywords: [
      'greeting card studio',
      'animated greeting card maker',
      'New Year 2027 card editor',
      'digital card creator no watermark',
      'editable holiday card layers',
      'PDF greeting card maker',
      'GIF card export online',
    ],
    templatesTitle: '250+ Editable Card, Invitation & Holiday Templates',
    templatesDescription:
      'Browse 250+ customizable card templates for New Year 2027, Christmas, Birthday, Valentine’s Day, Boxing Day, Thanksgiving, Halloween, Easter, and Weddings.',
    templatesKeywords: [
      'editable card templates',
      'New Year 2027 templates',
      'Christmas invitation templates',
      'birthday card templates free',
      'printable greeting card PDF',
      'digital ecard templates',
    ],
    festivalsTitle: 'International Festival & Public Holiday Card Studio',
    festivalsDescription:
      'Live countdowns and regional holiday card makers for USA, Canada, UK, Australia, New Zealand, Ireland, Germany, and France.',
    festivalsKeywords: [
      'international holiday calendar',
      'public holidays 2027 USA UK Canada Australia',
      'ANZAC Day card maker',
      'Boxing Day templates',
      'Thanksgiving card creator',
      'St Patricks Day card maker',
    ],
    toolsTitle: 'All 46+ Free Browser Creative & Utility Tools',
    toolsDescription:
      'Explore 46+ browser-private tools: greeting card makers, photo collage, image resizer, image compressor, QR code generator, Discord fonts, word puzzles, and teacher worksheets.',
    toolsKeywords: [
      'browser utility tools',
      'free online creative tools',
      'image compressor no upload',
      'photo collage grid maker',
      'Discord timestamp builder',
      'LinkedIn post formatter',
      'teacher worksheet studio',
      'word search puzzle generator',
    ],
    faqTitle: `Frequently Asked Questions (FAQ) — ${SITE_NAME}`,
    faqDescription:
      'Answers about ShareTara New Year 2027 card maker, PNG/JPG/PDF/GIF exports, browser privacy, international calendars, and Google AdSense transparency.',
    faqKeywords: [
      'ShareTara FAQ',
      'free card maker privacy',
      'how to export animated GIF card',
      'international holiday card dates',
      'browser local image editing',
    ],
    toolSuffix: 'Free Browser Tool (No Upload)',
    toolFreeModifier: 'free online tool, no server upload, instant PNG JPG PDF download',
  },
  fr: {
    homeTitle: `${SITE_NAME} – Studio Créatif International, Cartes 2027 & 46+ Outils Gratuits`,
    homeDescription:
      'Créez des cartes animées du Nouvel An 2027 et de Noël, modifiez 250+ modèles, réalisez des collages photo, générez des QR codes et utilisez 46+ outils gratuits 100 % privés dans votre navigateur.',
    homeKeywords: [
      'ShareTara',
      'créateur carte de vœux en ligne gratuit',
      'carte Nouvel An 2027 animée',
      'carte de Noël personnalisée PDF',
      'modèles cartes gratuits modifiables',
      'collage photo en ligne sans inscription',
      'compresseur image navigateur',
      'générateur QR code gratuit',
      'générateur texte stylé polices Unicode',
      'créateur pseudo Discord',
      'outils créatifs navigateur sans upload',
      'télécharger carte PNG JPG PDF GIF',
    ],
    studioTitle: 'Studio Cartes de Vœux & Design Animé Gratuit',
    studioDescription:
      'Concevez des cartes de vœux animées pour le Nouvel An 2027, Noël, anniversaires et mariages avec 250+ modèles et export PNG, JPG, PDF, GIF et Vidéo.',
    studioKeywords: [
      'studio carte de vœux en ligne',
      'carte animée Nouvel An 2027',
      'créer carte anniversaire photo gratuit',
      'export PDF GIF carte vœux',
    ],
    templatesTitle: '250+ Modèles de Cartes, Invitations & Fêtes Modifiables',
    templatesDescription:
      'Parcourez 250+ modèles personnalisables pour Nouvel An 2027, Noël, Anniversaire, Saint-Valentin, Pâques, Halloween et Mariage.',
    templatesKeywords: [
      'modèles cartes vœux gratuits',
      'modèles Nouvel An 2027',
      'carte Noël modifiable PDF',
      'modèles invitation anniversaire',
    ],
    festivalsTitle: 'Studio des Fêtes & Jours Fériés Internationaux',
    festivalsDescription:
      'Comptes à rebours en direct et créateurs de cartes pour France, Canada, États-Unis, Royaume-Uni, Allemagne, Irlande et Australie.',
    festivalsKeywords: [
      'calendrier fêtes internationales',
      'jours fériés France Canada Europe',
      'cartes fêtes de fin d’année',
      'créateur cartes Noël et Pâques',
    ],
    toolsTitle: '46+ Outils Créatifs & Utilitaires Gratuits en Ligne',
    toolsDescription:
      'Découvrez 46+ outils locaux sans transfert serveur : cartes de vœux, collage photo, redimensionneur d’image, QR code, polices fantaisie et jeux.',
    toolsKeywords: [
      'outils en ligne gratuits',
      'collage photo navigateur',
      'redimensionner image sans envoi',
      'générateur QR code WiFi URL',
      'formateur post LinkedIn',
    ],
    faqTitle: `Questions Fréquentes (FAQ) — ${SITE_NAME}`,
    faqDescription:
      'Tout savoir sur le créateur de cartes Nouvel An 2027, l’export GIF/PDF/PNG, la confidentialité locale et les calendriers internationaux.',
    faqKeywords: [
      'ShareTara FAQ français',
      'confidentialité outil navigateur',
      'exporter carte GIF PDF',
      'cartes vœux gratuites sans filigrane',
    ],
    toolSuffix: 'Outil Gratuit Sans Envoi Serveur',
    toolFreeModifier: 'outil gratuit en ligne, sans inscription, confidentialité navigateur',
  },
  de: {
    homeTitle: `${SITE_NAME} – Internationales Kreativ-Studio, Karten 2027 & 46+ Online-Tools`,
    homeDescription:
      'Erstellen Sie animierte Neujahr-2027- & Weihnachtskarten, bearbeiten Sie 250+ Vorlagen, gestalten Sie Fotocollagen und nutzen Sie 46+ kostenlose Browser-Tools ohne Server-Upload.',
    homeKeywords: [
      'ShareTara',
      'Grußkarten kostenlos online gestalten',
      'Neujahr 2027 Karte animiert',
      'Weihnachtskarten selbst gestalten PDF',
      'Fotocollage online erstellen kostenlos',
      'Bilder verkleinern ohne Upload',
      'QR Code Generator kostenlos',
      'Coole Schriftarten Generator Unicode',
      'Discord Namen Generator',
      'editierbare Kartenvorlagen',
      'Browser Werkzeuge ohne Anmeldung',
      'Karte als PNG JPG PDF GIF speichern',
    ],
    studioTitle: 'Grußkarten- & Design-Studio – Kostenloser Karten-Editor',
    studioDescription:
      'Gestalten Sie animierte Grußkarten für Neujahr 2027, Weihnachten, Geburtstag und Hochzeit mit 250+ Ebenen-Vorlagen und PNG/JPG/PDF/GIF/Video-Export.',
    studioKeywords: [
      'Karten Studio online',
      'animierte Neujahrskarte 2027',
      'Geburtstagskarte mit Foto gestalten',
      'PDF GIF Karte exportieren',
    ],
    templatesTitle: '250+ Editierbare Karten-, Einladungs- & Feiertags-Vorlagen',
    templatesDescription:
      'Entdecken Sie 250+ anpassbare Vorlagen für Neujahr 2027, Weihnachten, Geburtstag, Valentinstag, Ostern, Halloween und Hochzeit.',
    templatesKeywords: [
      'Kartenvorlagen kostenlos bearbeiten',
      'Neujahr 2027 Vorlagen',
      'Weihnachtskarten Vorlage PDF',
      'Einladungskarten Vorlagen gratis',
    ],
    festivalsTitle: 'Internationales Feiertags- & Festtagskarten-Studio',
    festivalsDescription:
      'Live-Countdowns und regionale Kartendesigner für Deutschland, Frankreich, Großbritannien, USA, Kanada, Australien und Irland.',
    festivalsKeywords: [
      'Feiertagskalender international',
      'Feiertage Deutschland Europa USA',
      'Silvester und Neujahr Karten',
      'Weihnachten und Ostern Karten',
    ],
    toolsTitle: 'Alle 46+ Kostenlosen Browser- & Kreativ-Tools',
    toolsDescription:
      '46+ datenschutzsichere Browser-Tools: Grußkarten-Editor, Fotocollage, Bildkomprimierung, QR-Code-Generator, Schrift-Tools und Rätsel.',
    toolsKeywords: [
      'kostenlose Online Tools Browser',
      'Bildkompressor ohne Upload',
      'Fotocollage Raster erstellen',
      'Discord Zeitstempel Generator',
      'Arbeitsblatt Generator Schule',
    ],
    faqTitle: `Häufig gestellte Fragen (FAQ) — ${SITE_NAME}`,
    faqDescription:
      'Antworten zu Neujahr-2027-Karten, PNG/JPG/PDF/GIF-Export, lokalem Datenschutz im Browser und internationalen Feiertagen.',
    faqKeywords: [
      'ShareTara FAQ Deutsch',
      'Datenschutz Browser Tools',
      'animierte GIF Karte exportieren',
      'kostenlose Grußkarten ohne Wasserzeichen',
    ],
    toolSuffix: 'Kostenloses Browser-Tool',
    toolFreeModifier: 'kostenlos online, kein Server-Upload, sofortiger Download',
  },
  es: {
    homeTitle: `${SITE_NAME} – Estudio Creativo Internacional, Tarjetas 2027 y 46+ Herramientas`,
    homeDescription:
      'Diseña tarjetas animadas de Año Nuevo 2027 y Navidad, edita 250+ plantillas, crea collages de fotos, genera códigos QR y usa 46+ herramientas web gratis sin subir archivos.',
    homeKeywords: [
      'ShareTara',
      'crear tarjetas de felicitación gratis',
      'tarjetas Año Nuevo 2027 animadas',
      'tarjetas de Navidad personalizadas PDF',
      'hacer collage de fotos online gratis',
      'redimensionar imágenes sin subir archivos',
      'generador código QR gratis',
      'generador de letras bonitas Unicode',
      'generador nombres Discord',
      'plantillas editables tarjetas',
      'herramientas online navegador gratis',
      'descargar tarjeta PNG JPG PDF GIF',
    ],
    studioTitle: 'Estudio de Tarjetas y Diseño — Editor Animado Gratis',
    studioDescription:
      'Crea tarjetas animadas para Año Nuevo 2027, Navidad, cumpleaños y bodas con más de 250 plantillas editables y exportación PNG, JPG, PDF, GIF y Video.',
    studioKeywords: [
      'estudio tarjetas online',
      'tarjeta animada Año Nuevo 2027',
      'tarjeta cumpleaños foto gratis',
      'exportar tarjeta PDF GIF',
    ],
    templatesTitle: '250+ Plantillas Editables de Tarjetas e Invitaciones',
    templatesDescription:
      'Explora más de 250 plantillas editables para Año Nuevo 2027, Navidad, Cumpleaños, San Valentín, Pascua, Halloween y Bodas.',
    templatesKeywords: [
      'plantillas tarjetas editables gratis',
      'plantillas Año Nuevo 2027',
      'plantillas invitaciones Navidad',
      'tarjetas imprimibles PDF',
    ],
    festivalsTitle: 'Estudio Internacional de Festividades y Feriados',
    festivalsDescription:
      'Cuentas regresivas en vivo y creadores de tarjetas para EE. UU., Canadá, Reino Unido, Alemania, Francia, Irlanda, Australia y Nueva Zelanda.',
    festivalsKeywords: [
      'calendario festivos internacionales',
      'días festivos Estados Unidos Europa',
      'creador tarjetas Acción de Gracias',
      'tarjetas Halloween y Pascua',
    ],
    toolsTitle: 'Todas las 46+ Herramientas Creativas y Utilidades Gratis',
    toolsDescription:
      'Descubre 46+ herramientas privadas en navegador: creador de tarjetas, collage de fotos, compresor de imagen, QR, fuentes Unicode y juegos.',
    toolsKeywords: [
      'herramientas web gratis',
      'compresor de imágenes sin servidor',
      'collage de fotos online',
      'formateador publicaciones LinkedIn',
      'generador sopas de letras',
    ],
    faqTitle: `Preguntas Frecuentes (FAQ) — ${SITE_NAME}`,
    faqDescription:
      'Respuestas sobre el creador de tarjetas Año Nuevo 2027, exportación GIF/PDF/PNG, privacidad local y calendarios internacionales.',
    faqKeywords: [
      'ShareTara FAQ español',
      'privacidad herramientas navegador',
      'descargar tarjeta GIF animada',
      'tarjetas digitales sin marca de agua',
    ],
    toolSuffix: 'Herramienta Gratuita en Navegador',
    toolFreeModifier: 'herramienta gratis online, sin registros, sin subir archivos',
  },
  it: {
    homeTitle: `${SITE_NAME} – Studio Creativo Internazionale, Biglietti 2027 e 46+ Strumenti`,
    homeDescription:
      'Crea biglietti animati di Capodanno 2027 e Natale, modifica 250+ modelli, realizza collage fotografici, genera codici QR e usa 46+ strumenti gratuiti nel browser senza caricamenti.',
    homeKeywords: [
      'ShareTara',
      'creare biglietti auguri gratis online',
      'biglietto Capodanno 2027 animato',
      'biglietti Natale personalizzati PDF',
      'collage foto online gratis',
      'ridimensionare immagini senza upload',
      'generatore QR code gratis',
      'generatore scritte belle Unicode',
      'generatore nomi Discord',
      'modelli modificabili biglietti',
      'strumenti browser senza registrazione',
      'scaricare biglietto PNG JPG PDF GIF',
    ],
    studioTitle: 'Studio Biglietti d’Auguri e Design — Editor Animato',
    studioDescription:
      'Crea biglietti d’auguri animati per Capodanno 2027, Natale, compleanni e matrimoni con oltre 250 modelli ed esportazione PNG, JPG, PDF, GIF e Video.',
    studioKeywords: [
      'studio biglietti auguri online',
      'biglietto animato Capodanno 2027',
      'crea biglietto compleanno foto',
      'esporta biglietto PDF GIF',
    ],
    templatesTitle: '250+ Modelli Modificabili di Biglietti e Inviti',
    templatesDescription:
      'Sfoglia oltre 250 modelli personalizzabili per Capodanno 2027, Natale, Compleanno, San Valentino, Pasqua, Halloween e Matrimoni.',
    templatesKeywords: [
      'modelli biglietti auguri gratis',
      'modelli Capodanno 2027',
      'inviti Natale modificabili PDF',
      'biglietti stampabili gratis',
    ],
    festivalsTitle: 'Studio Internazionale delle Festività',
    festivalsDescription:
      'Conto alla rovescia dal vivo e biglietti regionali per Europa, Italia, Francia, Germania, Regno Unito, USA, Canada e Australia.',
    festivalsKeywords: [
      'calendario festività internazionali',
      'feste Europa USA Canada',
      'biglietti Natale e Pasqua',
      'creatore biglietti festivi',
    ],
    toolsTitle: 'Tutti i 46+ Strumenti Creativi e Utility Gratuiti',
    toolsDescription:
      'Oltre 46 strumenti privati nel browser: biglietti d’auguri, collage foto, compressore immagini, QR code, font Unicode e giochi.',
    toolsKeywords: [
      'strumenti creativi online gratis',
      'compressore immagini senza server',
      'collage foto griglia gratis',
      'formattatore post LinkedIn',
      'pagine da colorare digitali',
    ],
    faqTitle: `Domande Frequenti (FAQ) — ${SITE_NAME}`,
    faqDescription:
      'Risposte su biglietti di Capodanno 2027, export GIF/PDF/PNG, privacy locale nel browser e trasparenza pubblicitaria.',
    faqKeywords: [
      'ShareTara FAQ italiano',
      'privacy strumenti browser',
      'esportare biglietto GIF animato',
      'biglietti auguri senza filigrana',
    ],
    toolSuffix: 'Strumento Gratuito nel Browser',
    toolFreeModifier: 'strumento online gratis, zero upload, privacy locale',
  },
  pt: {
    homeTitle: `${SITE_NAME} – Estúdio Criativo Internacional, Cartões 2027 e 46+ Ferramentas`,
    homeDescription:
      'Crie cartões animados de Ano Novo 2027 e Natal, edite 250+ modelos, faça colagens de fotos, gere QR codes e use 46+ ferramentas grátis direto no navegador sem envio de arquivos.',
    homeKeywords: [
      'ShareTara',
      'criar cartões personalizados grátis online',
      'cartão Ano Novo 2027 animado',
      'cartão de Natal personalizado PDF',
      'fazer colagem de fotos online grátis',
      'redimensionar imagem sem upload',
      'gerador QR code grátis',
      'gerador letras diferentes Unicode',
      'gerador nomes Discord',
      'modelos editáveis de cartões',
      'ferramentas online navegador grátis',
      'baixar cartão PNG JPG PDF GIF',
    ],
    studioTitle: 'Estúdio de Cartões e Design — Editor Animado Grátis',
    studioDescription:
      'Crie cartões animados para Ano Novo 2027, Natal, aniversários e casamentos com mais de 250 modelos editáveis e download PNG, JPG, PDF, GIF e Vídeo.',
    studioKeywords: [
      'estúdio cartões online',
      'cartão animado Ano Novo 2027',
      'cartão aniversário com foto grátis',
      'exportar cartão PDF GIF',
    ],
    templatesTitle: '250+ Modelos Editáveis de Cartões e Convites',
    templatesDescription:
      'Explore mais de 250 modelos personalizáveis para Ano Novo 2027, Natal, Aniversário, Dia dos Namorados, Páscoa, Halloween e Casamento.',
    templatesKeywords: [
      'modelos de cartões grátis editáveis',
      'modelos Ano Novo 2027',
      'convites de Natal editáveis PDF',
      'cartões digitais sem marca d’água',
    ],
    festivalsTitle: 'Estúdio Internacional de Feriados e Festas',
    festivalsDescription:
      'Contagens regressivas ao vivo e criadores de cartões para EUA, Canadá, Reino Unido, Alemanha, França, Irlanda, Austrália e Nova Zelândia.',
    festivalsKeywords: [
      'calendário feriados internacionais',
      'feriados EUA Europa Canadá',
      'cartões Natal e Ano Novo',
      'criador cartões festivos',
    ],
    toolsTitle: 'Todas as 46+ Ferramentas Criativas e Utilidades Grátis',
    toolsDescription:
      'Mais de 46 ferramentas locais no navegador: criador de cartões, colagem de fotos, compressor de imagem, QR code, fontes Unicode e jogos.',
    toolsKeywords: [
      'ferramentas web grátis',
      'compressor imagem sem servidor',
      'colagem de fotos grade grátis',
      'formatador posts LinkedIn',
      'gerador caça palavras',
    ],
    faqTitle: `Perguntas Frequentes (FAQ) — ${SITE_NAME}`,
    faqDescription:
      'Respostas sobre cartões de Ano Novo 2027, exportação GIF/PDF/PNG, privacidade no navegador e calendários internacionais.',
    faqKeywords: [
      'ShareTara FAQ português',
      'privacidade ferramentas navegador',
      'baixar cartão GIF animado',
      'cartões grátis sem marca d’água',
    ],
    toolSuffix: 'Ferramenta Grátis no Navegador',
    toolFreeModifier: 'ferramenta grátis online, sem cadastro, sem upload',
  },
  id: {
    homeTitle: `${SITE_NAME} – Studio Kreatif Internasional, Pembuat Kartu Ucapan & 50+ Alat Gratis`,
    homeDescription:
      'Buat kartu ucapan animasi Tahun Baru 2027, Natal, Idul Fitri, Imlek & festival internasional, edit 290+ templat, buat kolase foto & kode QR gratis 100% privat di browser.',
    homeKeywords: [
      'ShareTara',
      'pembuat kartu ucapan online gratis',
      'kartu ucapan Tahun Baru 2027 animasi',
      'kartu ucapan Idul Fitri Lebaran gratis',
      'kartu ucapan Imlek Tahun Baru Cina',
      'pembuat kartu festival internasional',
      'kolase foto online tanpa daftar',
      'kompres ukuran foto tanpa upload',
      'buat kode QR gratis online',
      'generator tulisan keren Unicode',
      'pembuat nama Discord keren',
      'templat kartu ucapan bisa diedit',
      'download kartu PNG JPG PDF GIF gratis',
    ],
    studioTitle: 'Studio Kartu Ucapan & Desain — Editor Animasi Gratis',
    studioDescription:
      'Desain kartu ucapan animasi Tahun Baru 2027, Natal, Lebaran, Ulang Tahun, dan Pernikahan dengan 290+ templat yang dapat diedit serta ekspor PNG, JPG, PDF, GIF & Video.',
    studioKeywords: [
      'studio kartu ucapan online',
      'kartu animasi Tahun Baru 2027',
      'buat kartu ulang tahun pakai foto gratis',
      'kartu ucapan Lebaran Idul Fitri keren',
      'ekspor kartu ucapan PDF GIF',
    ],
    templatesTitle: '290+ Templat Kartu Ucapan, Undangan & Festival Bisa Diedit',
    templatesDescription:
      'Jelajahi 290+ templat siap edit untuk Tahun Baru 2027, Natal, Idul Fitri, Imlek, Ulang Tahun, Valentine, Halloween, Paskah, dan Pernikahan.',
    templatesKeywords: [
      'templat kartu ucapan gratis',
      'templat Tahun Baru 2027',
      'desain kartu Natal dan Lebaran PDF',
      'templat undangan pernikahan digital',
    ],
    festivalsTitle: 'Studio Festival & Hari Raya Internasional + Pembuat Kartu',
    festivalsDescription:
      'Hitung mundur hari besar, ucapan salam siap pakai, dan pembuat kartu untuk Indonesia, AS, Kanada, Inggris, Australia, Selandia Baru, Irlandia, Jerman & Prancis.',
    festivalsKeywords: [
      'kalender festival internasional 2027',
      'hari libur nasional Indonesia dan dunia',
      'pembuat kartu festival internasional',
      'ucapan Idul Fitri Natal Tahun Baru',
    ],
    toolsTitle: 'Semua 50+ Alat Kreatif & Utilitas Browser Gratis',
    toolsDescription:
      'Gunakan 50+ alat privat di browser: pembuat kartu ucapan, kolase foto, pengubah ukuran gambar, kode QR, font Unicode, dan lembar kerja guru.',
    toolsKeywords: [
      'alat online gratis tanpa upload',
      'kompres foto JPG PNG lokal',
      'pembuat kolase foto grid',
      'pembuat barcode QR code WiFi URL',
      'generator teka teki kata',
    ],
    faqTitle: `Pertanyaan yang Sering Diajukan (FAQ) — ${SITE_NAME}`,
    faqDescription:
      'Jawaban mengenai pembuat kartu Tahun Baru 2027, ekspor GIF/PDF/PNG, privasi lokal browser, dan kalender festival internasional.',
    faqKeywords: [
      'ShareTara FAQ Indonesia',
      'privasi editor foto browser',
      'cara download kartu GIF animasi',
      'kartu ucapan gratis tanpa watermark',
    ],
    toolSuffix: 'Alat Browser Gratis Tanpa Upload',
    toolFreeModifier: 'alat gratis online, tanpa daftar, privasi penuh di browser',
  },
};

const TOOL_TITLE_PREFIX: Record<SupportedLang, string> = {
  en: 'Free Online',
  fr: 'En ligne gratuit :',
  de: 'Kostenlos online:',
  es: 'Gratis online:',
  it: 'Online gratis:',
  pt: 'Grátis online:',
  id: 'Gratis online:',
};

export function localizedPath(basePath: string, lang: SupportedLang): string {
  const clean = basePath.startsWith('/') ? basePath : `/${basePath}`;
  if (lang === 'en') return clean;
  return clean === '/' ? `/${lang}` : `/${lang}${clean}`;
}

export function stripLangPrefix(pathname: string): string {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length > 0 && isSupportedLang(segments[0])) {
    const rest = segments.slice(1).join('/');
    return rest ? `/${rest}` : '/';
  }
  return pathname || '/';
}

export function buildLanguageAlternates(
  basePath: string,
  mode: 'home' | 'path' | 'query' = 'path',
  currentLang: SupportedLang = 'en',
  isLocalizedRoute = false
): Metadata['alternates'] {
  const cleanPath = basePath === '/' ? '' : basePath.startsWith('/') ? basePath : `/${basePath}`;
  const languages: Record<string, string> = {};

  if (mode === 'home') {
    languages['x-default'] = SITE_URL;
    for (const lang of SUPPORTED_LANGUAGES) {
      languages[lang] = `${SITE_URL}/${lang}`;
    }
    return {
      canonical: isLocalizedRoute ? `/${currentLang}` : cleanPath || '/',
      languages,
    };
  }

  languages['x-default'] = `${SITE_URL}${cleanPath}`;
  for (const lang of SUPPORTED_LANGUAGES) {
    languages[lang] = `${SITE_URL}/${lang}${cleanPath}`;
  }
  return {
    canonical: isLocalizedRoute ? `/${currentLang}${cleanPath}` : cleanPath || '/',
    languages,
  };
}

export function buildToolLocalizedSeo(tool: ToolDefinition, lang: SupportedLang) {
  const meta = getLocalizedToolMeta(tool, lang);
  const seo = SEO_BY_LANG[lang];

  if (lang === 'en') {
    return {
      name: meta.name,
      categoryLabel: meta.categoryLabel,
      shortDescription: meta.shortDescription,
      title: meta.seoTitle,
      description: meta.seoDescription,
      keywords: Array.from(
        new Set([
          ...meta.keywords,
          'PNG JPG PDF GIF export',
          seo.toolFreeModifier,
        ])
      ),
    };
  }

  const keywords = Array.from(
    new Set([
      ...meta.keywords,
      meta.name,
      `${TOOL_TITLE_PREFIX[lang]} ${meta.name}`,
      meta.categoryLabel,
      seo.toolFreeModifier,
      SITE_NAME,
      ...seo.homeKeywords.slice(0, 4),
    ])
  );

  return {
    name: meta.name,
    categoryLabel: meta.categoryLabel,
    shortDescription: meta.shortDescription,
    title: meta.seoTitle,
    description: meta.seoDescription,
    keywords,
  };
}
