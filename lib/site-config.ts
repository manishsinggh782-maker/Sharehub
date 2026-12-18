export const SITE_URL = 'https://www.sharetara.pdftara.com';
export const SITE_NAME = 'ShareTara';
export const SITE_TAGLINE = 'Create. Customize. Share.';
export const SITE_DESCRIPTION =
  'Create Happy New Year 2027, Christmas & festival greeting cards plus 50+ free browser-private creative tools with PNG & PDF export.';
export const ADSENSE_PUBLISHER_ID = 'pub-4129411618696895';
export const ADSENSE_CLIENT =
  process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim() || `ca-${ADSENSE_PUBLISHER_ID}`;
export const ADSENSE_SLOT = process.env.NEXT_PUBLIC_ADSENSE_SLOT?.trim() || '9551281171';

export interface CountryInfo {
  code: 'US' | 'CA' | 'GB' | 'AU' | 'NZ' | 'IE' | 'DE' | 'FR' | 'ID' | 'CH' | 'NL' | 'SE';
  name: string;
  shortName: string;
  regionLabel: string;
  description: string;
  highlightOccasions: string[];
}

export const INTERNATIONAL_COUNTRIES: CountryInfo[] = [
  {
    code: 'US',
    name: 'United States',
    shortName: 'USA',
    regionLabel: 'North America',
    description:
      'Federal holidays, Thanksgiving, Independence Day, Mother’s Day, Father’s Day, Halloween, and seasonal celebrations.',
    highlightOccasions: ['Independence Day', 'Thanksgiving', 'Memorial Day', 'Halloween'],
  },
  {
    code: 'CA',
    name: 'Canada',
    shortName: 'Canada',
    regionLabel: 'North America',
    description:
      'Canada Day, Victoria Day, Family Day, Canadian Thanksgiving in October, Remembrance Day, and Boxing Day.',
    highlightOccasions: ['Canada Day', 'Victoria Day', 'Thanksgiving (Oct)', 'Boxing Day'],
  },
  {
    code: 'GB',
    name: 'United Kingdom',
    shortName: 'UK',
    regionLabel: 'Europe',
    description:
      'Mothering Sunday, Burns Night, Pancake Day, Bonfire Night, Remembrance Day, Christmas, and Boxing Day.',
    highlightOccasions: ['Mothering Sunday', 'Bonfire Night', 'Burns Night', 'Boxing Day'],
  },
  {
    code: 'CH',
    name: 'Switzerland',
    shortName: 'Switzerland',
    regionLabel: 'Central Europe',
    description:
      'Swiss National Day (1 August), Basler Fasnacht, Sechseläuten Zürich, Samichlaus, Muttertag, and Alpine Christmas.',
    highlightOccasions: ['Swiss National Day', 'Basler Fasnacht', 'Sechseläuten', 'Samichlaus'],
  },
  {
    code: 'NL',
    name: 'Netherlands',
    shortName: 'Netherlands',
    regionLabel: 'Western Europe',
    description:
      'King’s Day (Koningsdag), Sinterklaas Pakjesavond, Liberation Day (Bevrijdingsdag), Moederdag, and Kerstmis.',
    highlightOccasions: ['King’s Day', 'Sinterklaas', 'Bevrijdingsdag', 'Kerstmis'],
  },
  {
    code: 'SE',
    name: 'Sweden',
    shortName: 'Sweden',
    regionLabel: 'Nordics',
    description:
      'Midsommar, Swedish National Day (6 June), Saint Lucia’s Day, Walpurgis Night (Valborg), Mors dag, and Jul.',
    highlightOccasions: ['Midsommar', 'Saint Lucia', 'Sveriges nationaldag', 'Valborg'],
  },
  {
    code: 'AU',
    name: 'Australia',
    shortName: 'Australia',
    regionLabel: 'Oceania',
    description:
      'Australia Day, ANZAC Day, King’s Birthday, summer Christmas traditions, Boxing Day, and New Year’s Eve.',
    highlightOccasions: ['Australia Day', 'ANZAC Day', 'King’s Birthday', 'Boxing Day'],
  },
  {
    code: 'NZ',
    name: 'New Zealand',
    shortName: 'New Zealand',
    regionLabel: 'Oceania',
    description:
      'Waitangi Day, Matariki celebrations, ANZAC Day, King’s Birthday, Labour Day, and Boxing Day.',
    highlightOccasions: ['Waitangi Day', 'Matariki', 'ANZAC Day', 'Boxing Day'],
  },
  {
    code: 'IE',
    name: 'Ireland',
    shortName: 'Ireland',
    regionLabel: 'Europe',
    description:
      'St. Patrick’s Day, St. Brigid’s Day, Mother’s Day, bank holiday weekends, Halloween (Samhain), and St. Stephen’s Day.',
    highlightOccasions: ['St. Patrick’s Day', 'St. Brigid’s Day', 'Halloween', 'St. Stephen’s Day'],
  },
  {
    code: 'DE',
    name: 'Germany',
    shortName: 'Germany',
    regionLabel: 'Europe',
    description:
      'German Unity Day, Christmas Markets & Advent, Oktoberfest, Mother’s Day, and New Year’s Eve (Silvester).',
    highlightOccasions: ['German Unity Day', 'Oktoberfest', 'Advent & Christmas', 'Silvester'],
  },
  {
    code: 'FR',
    name: 'France',
    shortName: 'France',
    regionLabel: 'Europe',
    description:
      'Bastille Day, Fête de la Musique, Valentine’s Day, Mother’s Day (Fête des Mères), and Noël.',
    highlightOccasions: ['Bastille Day', 'Fête de la Musique', 'Noël', 'Fête des Mères'],
  },
  {
    code: 'ID',
    name: 'Indonesia',
    shortName: 'Indonesia',
    regionLabel: 'Southeast Asia',
    description:
      'Independence Day (17 Agustus), Eid al-Fitr / Lebaran greetings, Lunar New Year (Imlek), Hari Batik, Hari Ibu, and New Year.',
    highlightOccasions: ['Hari Kemerdekaan', 'Idul Fitri / Lebaran', 'Imlek', 'Hari Ibu'],
  },
];

export const HEADER_NAV_LINKS = [
  { label: 'Tools', href: '/tools' },
  { label: 'Card Studio', href: '/studio' },
  { label: 'Templates', href: '/templates' },
  { label: 'Festivals', href: '/festivals' },
  { label: 'FAQ', href: '/faq' },
  { label: 'About', href: '/about' },
];

export const LEGAL_LINKS = [
  { label: 'FAQ', href: '/faq' },
  { label: 'About Us', href: '/about' },
  { label: 'Contact Us', href: '/contact' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms & Conditions', href: '/terms' },
  { label: 'Cookie Policy', href: '/cookie-policy' },
  { label: 'Disclaimer', href: '/disclaimer' },
  { label: 'Copyright Policy', href: '/copyright' },
  { label: 'Accessibility', href: '/accessibility' },
];
