export interface UnicodeStyle {
  id: string;
  name: string;
  sample: string;
  transform: (input: string) => string;
}

export type BoldStyleCategory = 'bold' | 'bold-italic' | 'italic' | 'combos' | 'display';

export interface BoldGeneratorStyle extends UnicodeStyle {
  category: BoldStyleCategory;
  bestFor: string;
  supportsDigits: boolean;
  accessibleTip?: string;
}

const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = 'abcdefghijklmnopqrstuvwxyz';
const DIGITS = '0123456789';

function mapChars(
  input: string,
  upperMap: string[],
  lowerMap: string[],
  digitMap?: string[]
): string {
  return Array.from(input)
    .map((ch) => {
      const ui = UPPER.indexOf(ch);
      if (ui !== -1 && upperMap[ui]) return upperMap[ui];
      const li = LOWER.indexOf(ch);
      if (li !== -1 && lowerMap[li]) return lowerMap[li];
      if (digitMap) {
        const di = DIGITS.indexOf(ch);
        if (di !== -1 && digitMap[di]) return digitMap[di];
      }
      return ch;
    })
    .join('');
}

function addCombining(input: string, mark: string): string {
  return Array.from(input)
    .map((c) => (c === ' ' || c === '\n' || c === '\t' || c === '\r' ? c : `${c}${mark}`))
    .join('');
}

function rangeChars(startCp: number, count: number): string[] {
  return Array.from({ length: count }, (_, i) => String.fromCodePoint(startCp + i));
}

const BOLD_SERIF_U = rangeChars(0x1d400, 26);
const BOLD_SERIF_L = rangeChars(0x1d41a, 26);
const BOLD_DIGITS = rangeChars(0x1d7ce, 10);

const ITALIC_U = rangeChars(0x1d434, 26);
const ITALIC_L = [
  '𝑎','𝑏','𝑐','𝑑','𝑒','𝑓','𝑔','ℎ','𝑖','𝑗','𝑘','𝑙','𝑚','𝑛','𝑜','𝑝','𝑞','𝑟','𝑠','𝑡','𝑢','𝑣','𝑤','𝑥','𝑦','𝑧',
];

const BOLD_ITALIC_U = rangeChars(0x1d468, 26);
const BOLD_ITALIC_L = rangeChars(0x1d482, 26);

const SANS_BOLD_U = rangeChars(0x1d5d4, 26);
const SANS_BOLD_L = rangeChars(0x1d5ee, 26);
const SANS_BOLD_D = rangeChars(0x1d7ec, 10);

const SANS_ITALIC_U = rangeChars(0x1d608, 26);
const SANS_ITALIC_L = rangeChars(0x1d622, 26);

const SANS_BI_U = rangeChars(0x1d63c, 26);
const SANS_BI_L = rangeChars(0x1d656, 26);

const SCRIPT_U = [
  '𝒜','ℬ','𝒞','𝒟','ℰ','ℱ','𝒢','ℋ','ℐ','𝒥','𝒦','ℒ','ℳ','𝒩','𝒪','𝒫','𝒬','ℛ','𝒮','𝒯','𝒰','𝒱','𝒲','𝒳','𝒴','𝒵',
];
const SCRIPT_L = [
  '𝒶','𝒷','𝒸','𝒹','ℯ','𝒻','ℊ','𝒽','𝒾','𝒿','𝓀','𝓁','𝓂','𝓃','ℴ','𝓅','𝓆','𝓇','𝓈','𝓉','𝓊','𝓋','𝓌','𝓍','𝓎','𝓏',
];

const BOLD_SCRIPT_U = rangeChars(0x1d4d0, 26);
const BOLD_SCRIPT_L = rangeChars(0x1d4ea, 26);

const DOUBLE_U = [
  '𝔸','𝔹','ℂ','𝔻','𝔼','𝔽','𝔾','ℍ','𝕀','𝕁','𝕂','𝕃','𝕄','ℕ','𝕆','ℙ','ℚ','ℝ','𝕊','𝕋','𝕌','𝕍','𝕎','𝕏','𝕐','ℤ',
];
const DOUBLE_L = rangeChars(0x1d552, 26);
const DOUBLE_D = rangeChars(0x1d7d8, 10);

const MONO_U = rangeChars(0x1d670, 26);
const MONO_L = rangeChars(0x1d68a, 26);
const MONO_D = rangeChars(0x1d7f6, 10);

const FRAKTUR_U = [
  '𝔄','𝔅','ℭ','𝔇','𝔈','𝔉','𝔊','ℌ','ℑ','𝔍','𝔎','𝔏','𝔐','𝔑','𝔒','𝔓','𝔔','ℜ','𝔖','𝔗','𝔘','𝔙','𝔚','𝔛','𝔜','ℨ',
];
const FRAKTUR_L = rangeChars(0x1d51e, 26);

const BOLD_FRAKTUR_U = rangeChars(0x1d56c, 26);
const BOLD_FRAKTUR_L = rangeChars(0x1d586, 26);

const CIRCLED_U = rangeChars(0x24b6, 26);
const CIRCLED_L = rangeChars(0x24d0, 26);
const CIRCLED_D = ['⓪', '①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨'];

const NEG_CIRCLED_U = rangeChars(0x1f150, 26);
const NEG_CIRCLED_D = ['⓿', '❶', '❷', '❸', '❹', '❺', '❻', '❼', '❽', '❾'];

const SQUARED_U = rangeChars(0x1f130, 26);
const NEG_SQUARED_U = rangeChars(0x1f170, 26);

const SMALL_CAPS_L = [
  'ᴀ','ʙ','ᴄ','ᴅ','ᴇ','ғ','ɢ','ʜ','ɪ','ᴊ','ᴋ','ʟ','ᴍ','ɴ','ᴏ','ᴘ','ǫ','ʀ','s','ᴛ','ᴜ','ᴠ','ᴡ','x','ʏ','ᴢ',
];

const FULLWIDTH_U = rangeChars(0xff21, 26);
const FULLWIDTH_L = rangeChars(0xff41, 26);
const FULLWIDTH_D = rangeChars(0xff10, 10);

const toSansBold = (s: string) => mapChars(s, SANS_BOLD_U, SANS_BOLD_L, SANS_BOLD_D);
const toSerifBold = (s: string) => mapChars(s, BOLD_SERIF_U, BOLD_SERIF_L, BOLD_DIGITS);
const toSansItalic = (s: string) => mapChars(s, SANS_ITALIC_U, SANS_ITALIC_L);
const toSerifItalic = (s: string) => mapChars(s, ITALIC_U, ITALIC_L);
const toSansBI = (s: string) => mapChars(s, SANS_BI_U, SANS_BI_L);
const toSerifBI = (s: string) => mapChars(s, BOLD_ITALIC_U, BOLD_ITALIC_L);

/** Normalize styled Mathematical Alphanumeric Unicode characters back to plain ASCII */
export function stripUnicodeStyling(input: string): string {
  const tables: Array<{ map: string[]; plain: string }> = [
    { map: BOLD_SERIF_U, plain: UPPER },
    { map: BOLD_SERIF_L, plain: LOWER },
    { map: BOLD_DIGITS, plain: DIGITS },
    { map: SANS_BOLD_U, plain: UPPER },
    { map: SANS_BOLD_L, plain: LOWER },
    { map: SANS_BOLD_D, plain: DIGITS },
    { map: ITALIC_U, plain: UPPER },
    { map: ITALIC_L, plain: LOWER },
    { map: SANS_ITALIC_U, plain: UPPER },
    { map: SANS_ITALIC_L, plain: LOWER },
    { map: BOLD_ITALIC_U, plain: UPPER },
    { map: BOLD_ITALIC_L, plain: LOWER },
    { map: SANS_BI_U, plain: UPPER },
    { map: SANS_BI_L, plain: LOWER },
    { map: SCRIPT_U, plain: UPPER },
    { map: SCRIPT_L, plain: LOWER },
    { map: BOLD_SCRIPT_U, plain: UPPER },
    { map: BOLD_SCRIPT_L, plain: LOWER },
    { map: DOUBLE_U, plain: UPPER },
    { map: DOUBLE_L, plain: LOWER },
    { map: DOUBLE_D, plain: DIGITS },
    { map: MONO_U, plain: UPPER },
    { map: MONO_L, plain: LOWER },
    { map: MONO_D, plain: DIGITS },
    { map: FRAKTUR_U, plain: UPPER },
    { map: FRAKTUR_L, plain: LOWER },
    { map: BOLD_FRAKTUR_U, plain: UPPER },
    { map: BOLD_FRAKTUR_L, plain: LOWER },
    { map: FULLWIDTH_U, plain: UPPER },
    { map: FULLWIDTH_L, plain: LOWER },
    { map: FULLWIDTH_D, plain: DIGITS },
  ];

  const lookup = new Map<string, string>();
  for (const t of tables) {
    t.map.forEach((glyph, i) => {
      if (glyph && t.plain[i]) lookup.set(glyph, t.plain[i]);
    });
  }

  return Array.from(input.replace(/[\u0332\u0333\u0336\u0305]/g, ''))
    .map((ch) => lookup.get(ch) ?? ch)
    .join('');
}

export const UNICODE_STYLES: UnicodeStyle[] = [
  { id: 'sans-bold', name: 'Bold Sans', sample: '𝗦𝗮𝗻𝘀 𝗕𝗼𝗹𝗱', transform: toSansBold },
  { id: 'sans-italic', name: 'Italic Sans', sample: '𝘐𝘵𝘢𝘭𝘪𝘤 𝘚𝘢𝘯𝘴', transform: toSansItalic },
  { id: 'sans-bi', name: 'Bold Italic Sans', sample: '𝘽𝙤𝙡𝙙 𝙄𝙩𝙖𝙡𝙞𝙘', transform: toSansBI },
  { id: 'serif-bold', name: 'Bold Serif', sample: '𝐁𝐨𝐥𝐝 𝐒𝐞𝐫𝐢𝐟', transform: toSerifBold },
  { id: 'serif-italic', name: 'Italic Serif', sample: '𝐼𝑡𝑎𝑙𝑖𝑐 𝑆𝑒𝑟𝑖𝑓', transform: toSerifItalic },
  { id: 'serif-bi', name: 'Bold Italic Serif', sample: '𝑩𝒐𝒍𝒅 𝑰𝒕𝒂𝒍𝒊𝒄', transform: toSerifBI },
  { id: 'script', name: 'Calligraphy Script', sample: '𝒮𝒸𝓇𝒾𝓅𝓉', transform: (s) => mapChars(s, SCRIPT_U, SCRIPT_L) },
  { id: 'bold-script', name: 'Bold Script', sample: '𝓑𝓸𝓵𝓭 𝓢𝓬𝓻𝓲𝓹𝓽', transform: (s) => mapChars(s, BOLD_SCRIPT_U, BOLD_SCRIPT_L) },
  { id: 'small-caps', name: 'Small Caps', sample: 'Sᴍᴀʟʟ Cᴀᴘs', transform: (s) => mapChars(s, Array.from(UPPER), SMALL_CAPS_L) },
  { id: 'mono', name: 'Monospace', sample: '𝙼𝚘𝚗𝚘𝚜𝚙𝚊𝚌𝚎', transform: (s) => mapChars(s, MONO_U, MONO_L, MONO_D) },
  { id: 'double', name: 'Double-Struck', sample: '𝔻𝕠𝕦𝕓𝕝𝕖', transform: (s) => mapChars(s, DOUBLE_U, DOUBLE_L, DOUBLE_D) },
  { id: 'fraktur', name: 'Gothic Fraktur', sample: '𝔊𝔬𝔱𝔥𝔦𝔠', transform: (s) => mapChars(s, FRAKTUR_U, FRAKTUR_L) },
  { id: 'circled', name: 'Circled Bubble', sample: 'Ⓒⓘⓡⓒⓛⓔⓓ', transform: (s) => mapChars(s, CIRCLED_U, CIRCLED_L, CIRCLED_D) },
  { id: 'fullwidth', name: 'Wide Aesthetic', sample: 'Ｗｉｄｅ', transform: (s) => mapChars(s, FULLWIDTH_U, FULLWIDTH_L, FULLWIDTH_D) },
  { id: 'strikethrough', name: 'Strikethrough', sample: 'S̶t̶r̶i̶k̶e̶', transform: (s) => addCombining(s, '\u0336') },
  { id: 'underline', name: 'Underlined', sample: 'U̲n̲d̲e̲r̲l̲i̲n̲e̲', transform: (s) => addCombining(s, '\u0332') },
];

export const BOLD_GENERATOR_STYLES: BoldGeneratorStyle[] = [
  // Primary Bold
  {
    id: 'sans-bold',
    name: 'Bold Sans (Clean)',
    sample: '𝗦𝗮𝗻𝘀 𝗕𝗼𝗹𝗱',
    category: 'bold',
    bestFor: 'LinkedIn & Instagram',
    supportsDigits: true,
    transform: toSansBold,
  },
  {
    id: 'serif-bold',
    name: 'Bold Serif (Editorial)',
    sample: '𝐁𝐨𝐥𝐝 𝐒𝐞𝐫𝐢𝐟',
    category: 'bold',
    bestFor: 'Headlines & X Posts',
    supportsDigits: true,
    transform: toSerifBold,
  },
  {
    id: 'double',
    name: 'Double-Struck Bold',
    sample: '𝔹𝕠𝕝𝕕',
    category: 'bold',
    bestFor: 'Titles & Highlights',
    supportsDigits: true,
    transform: (s) => mapChars(s, DOUBLE_U, DOUBLE_L, DOUBLE_D),
  },
  {
    id: 'bold-fraktur',
    name: 'Bold Gothic Fraktur',
    sample: '𝕭𝖔𝖑𝖉 𝕲𝖔𝖙𝖍𝖎𝖈',
    category: 'bold',
    bestFor: 'Gaming & Branding',
    supportsDigits: false,
    transform: (s) => mapChars(s, BOLD_FRAKTUR_U, BOLD_FRAKTUR_L),
  },
  {
    id: 'mono',
    name: 'Bold Typewriter Mono',
    sample: '𝙼𝚘𝚗𝚘𝚜𝚙𝚊𝚌𝚎',
    category: 'bold',
    bestFor: 'Code & Tech Posts',
    supportsDigits: true,
    transform: (s) => mapChars(s, MONO_U, MONO_L, MONO_D),
  },
  {
    id: 'small-caps',
    name: 'Small Caps Header',
    sample: 'Sᴍᴀʟʟ Cᴀᴘs',
    category: 'bold',
    bestFor: 'Subheadings & Bios',
    supportsDigits: false,
    transform: (s) => mapChars(s, Array.from(UPPER), SMALL_CAPS_L),
  },

  // Bold Italic
  {
    id: 'sans-bi',
    name: 'Bold Italic Sans',
    sample: '𝘽𝙤𝙡𝙙 𝙄𝙩𝙖𝙡𝙞𝙘',
    category: 'bold-italic',
    bestFor: 'LinkedIn Emphasis',
    supportsDigits: false,
    transform: toSansBI,
  },
  {
    id: 'serif-bi',
    name: 'Bold Italic Serif',
    sample: '𝑩𝒐𝒍𝒅 𝑰𝒕𝒂𝒍𝒊𝒄',
    category: 'bold-italic',
    bestFor: 'Quotes & Articles',
    supportsDigits: false,
    transform: toSerifBI,
  },
  {
    id: 'bold-script',
    name: 'Bold Cursive Script',
    sample: '𝓑𝓸𝓵𝓭 𝓢𝓬𝓻𝓲𝓹𝓽',
    category: 'bold-italic',
    bestFor: 'Instagram Bios & Cards',
    supportsDigits: false,
    transform: (s) => mapChars(s, BOLD_SCRIPT_U, BOLD_SCRIPT_L),
  },

  // Italic
  {
    id: 'sans-italic',
    name: 'Italic Sans',
    sample: '𝘐𝘵𝘢𝘭𝘪𝘤 𝘚𝘢𝘯𝘴',
    category: 'italic',
    bestFor: 'LinkedIn & Threads',
    supportsDigits: false,
    transform: toSansItalic,
  },
  {
    id: 'serif-italic',
    name: 'Italic Serif',
    sample: '𝐼𝑡𝑎𝑙𝑖𝑐 𝑆𝑒𝑟𝑖𝑓',
    category: 'italic',
    bestFor: 'Quotes & Captions',
    supportsDigits: false,
    transform: toSerifItalic,
  },
  {
    id: 'script',
    name: 'Calligraphy Italic',
    sample: '𝒮𝒸𝓇𝒾𝓅𝓉',
    category: 'italic',
    bestFor: 'Names & Invitations',
    supportsDigits: false,
    transform: (s) => mapChars(s, SCRIPT_U, SCRIPT_L),
  },

  // Underline, Strike & Combos
  {
    id: 'bold-underline',
    name: 'Bold + Underline',
    sample: '𝗕̲𝗼̲𝗹̲𝗱̲ ̲𝗟̲𝗶̲𝗻̲𝗲̲',
    category: 'combos',
    bestFor: 'Section Titles',
    supportsDigits: true,
    transform: (s) => addCombining(toSansBold(s), '\u0332'),
  },
  {
    id: 'serif-bold-underline',
    name: 'Serif Bold + Underline',
    sample: '𝐁̲𝐨̲𝐥̲𝐝̲',
    category: 'combos',
    bestFor: 'Newsletters & X',
    supportsDigits: true,
    transform: (s) => addCombining(toSerifBold(s), '\u0332'),
  },
  {
    id: 'bold-strike',
    name: 'Bold + Strikethrough',
    sample: '𝗕̶𝗼̶𝗹̶𝗱̶ ̶𝗦̶𝘁̶𝗿̶𝗶̶𝗸̶𝗲̶',
    category: 'combos',
    bestFor: 'Old Price / Edits',
    supportsDigits: true,
    transform: (s) => addCombining(toSansBold(s), '\u0336'),
  },
  {
    id: 'double-underline',
    name: 'Bold + Double Underline',
    sample: '𝗕̳𝗼̳𝗹̳𝗱̳',
    category: 'combos',
    bestFor: 'Key Announcements',
    supportsDigits: true,
    transform: (s) => addCombining(toSansBold(s), '\u0333'),
  },
  {
    id: 'underline',
    name: 'Clean Underline',
    sample: 'U̲n̲d̲e̲r̲l̲i̲n̲e̲',
    category: 'combos',
    bestFor: 'Links & CTAs',
    supportsDigits: true,
    transform: (s) => addCombining(s, '\u0332'),
  },
  {
    id: 'strikethrough',
    name: 'Clean Strikethrough',
    sample: 'S̶t̶r̶i̶k̶e̶',
    category: 'combos',
    bestFor: 'Crossed-Out Text',
    supportsDigits: true,
    transform: (s) => addCombining(s, '\u0336'),
  },
  {
    id: 'bold-overline',
    name: 'Bold + Overline',
    sample: '𝗕̅𝗼̅𝗹̅𝗱̅',
    category: 'combos',
    bestFor: 'Badges & Headers',
    supportsDigits: true,
    transform: (s) => addCombining(toSansBold(s), '\u0305'),
  },

  // Display & Social Framed
  {
    id: 'neg-squared',
    name: 'Solid Block Bold',
    sample: '🅱🅾🅻🅳',
    category: 'display',
    bestFor: 'Badges & Handles',
    supportsDigits: false,
    transform: (s) => mapChars(s.toUpperCase(), NEG_SQUARED_U, NEG_SQUARED_U),
  },
  {
    id: 'squared',
    name: 'Boxed Squared Bold',
    sample: '🄱🄾🄻🄳',
    category: 'display',
    bestFor: 'Discord & IG Bio',
    supportsDigits: false,
    transform: (s) => mapChars(s.toUpperCase(), SQUARED_U, SQUARED_U),
  },
  {
    id: 'neg-circled',
    name: 'Dark Bubble Bold',
    sample: '🅑🅞🅛🅓',
    category: 'display',
    bestFor: 'Profile Headers',
    supportsDigits: true,
    transform: (s) => mapChars(s.toUpperCase(), NEG_CIRCLED_U, NEG_CIRCLED_U, NEG_CIRCLED_D),
  },
  {
    id: 'circled',
    name: 'Circled Bubble',
    sample: 'Ⓒⓘⓡⓒⓛⓔⓓ',
    category: 'display',
    bestFor: 'Tags & Highlights',
    supportsDigits: true,
    transform: (s) => mapChars(s, CIRCLED_U, CIRCLED_L, CIRCLED_D),
  },
  {
    id: 'fullwidth',
    name: 'Wide Aesthetic Bold',
    sample: 'Ｗｉｄｅ',
    category: 'display',
    bestFor: 'Aesthetic Banners',
    supportsDigits: true,
    transform: (s) => mapChars(s, FULLWIDTH_U, FULLWIDTH_L, FULLWIDTH_D),
  },
  {
    id: 'bold-bracket',
    name: 'Bold Bracketed Header',
    sample: '【 𝗕𝗼𝗹𝗱 】',
    category: 'display',
    bestFor: 'LinkedIn Hooks',
    supportsDigits: true,
    transform: (s) => `【 ${toSansBold(s)} 】`,
  },
  {
    id: 'bold-sparkle',
    name: 'Bold Sparkle Frame',
    sample: '✦ 𝗕𝗼𝗹𝗱 ✦',
    category: 'display',
    bestFor: 'IG & TikTok Bios',
    supportsDigits: true,
    transform: (s) => `✦ ${toSansBold(s)} ✦`,
  },
];

export function transformByStyleId(text: string, styleId: string): string {
  const found =
    BOLD_GENERATOR_STYLES.find((st) => st.id === styleId) ||
    UNICODE_STYLES.find((st) => st.id === styleId);
  return found ? found.transform(text) : text;
}
