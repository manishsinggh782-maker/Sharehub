export interface UnicodeStyle {
  id: string;
  name: string;
  sample: string;
  transform: (input: string) => string;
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

const CIRCLED_U = rangeChars(0x24b6, 26);
const CIRCLED_L = rangeChars(0x24d0, 26);
const CIRCLED_D = ['⓪', '①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨'];

const SMALL_CAPS_L = [
  'ᴀ','ʙ','ᴄ','ᴅ','ᴇ','ғ','ɢ','ʜ','ɪ','ᴊ','ᴋ','ʟ','ᴍ','ɴ','ᴏ','ᴘ','ǫ','ʀ','s','ᴛ','ᴜ','ᴠ','ᴡ','x','ʏ','ᴢ',
];

const FULLWIDTH_U = rangeChars(0xff21, 26);
const FULLWIDTH_L = rangeChars(0xff41, 26);
const FULLWIDTH_D = rangeChars(0xff10, 10);

export const UNICODE_STYLES: UnicodeStyle[] = [
  { id: 'sans-bold', name: 'Bold Sans', sample: '𝐒𝐚𝐧𝐬 𝐁𝐨𝐥𝐝', transform: (s) => mapChars(s, SANS_BOLD_U, SANS_BOLD_L, SANS_BOLD_D) },
  { id: 'sans-italic', name: 'Italic Sans', sample: '𝘐𝘵𝘢𝘭𝘪𝘤 𝘚𝘢𝘯𝘴', transform: (s) => mapChars(s, SANS_ITALIC_U, SANS_ITALIC_L) },
  { id: 'sans-bi', name: 'Bold Italic Sans', sample: '𝘽𝙤𝙡𝙙 𝙄𝙩𝙖𝙡𝙞𝙘', transform: (s) => mapChars(s, SANS_BI_U, SANS_BI_L) },
  { id: 'serif-bold', name: 'Bold Serif', sample: '𝐁𝐨𝐥𝐝 𝐒𝐞𝐫𝐢𝐟', transform: (s) => mapChars(s, BOLD_SERIF_U, BOLD_SERIF_L, BOLD_DIGITS) },
  { id: 'serif-italic', name: 'Italic Serif', sample: '𝐼𝑡𝑎𝑙𝑖𝑐 𝑆𝑒𝑟𝑖𝑓', transform: (s) => mapChars(s, ITALIC_U, ITALIC_L) },
  { id: 'serif-bi', name: 'Bold Italic Serif', sample: '𝑩𝒐𝒍𝒅 𝑰𝒕𝒂𝒍𝒊𝒄', transform: (s) => mapChars(s, BOLD_ITALIC_U, BOLD_ITALIC_L) },
  { id: 'script', name: 'Calligraphy Script', sample: '𝒮𝒸𝓇𝒾𝓅𝓉', transform: (s) => mapChars(s, SCRIPT_U, SCRIPT_L) },
  { id: 'bold-script', name: 'Bold Script', sample: '𝓑𝓸𝓵𝓭 𝓢𝓬𝓻𝓲𝓹𝓽', transform: (s) => mapChars(s, BOLD_SCRIPT_U, BOLD_SCRIPT_L) },
  { id: 'small-caps', name: 'Small Caps', sample: 'Sᴍᴀʟʟ Cᴀᴘs', transform: (s) => mapChars(s, Array.from(UPPER), SMALL_CAPS_L) },
  { id: 'mono', name: 'Monospace', sample: '𝙼𝚘𝚗𝚘𝚜𝚙𝚊𝚌𝚎', transform: (s) => mapChars(s, MONO_U, MONO_L, MONO_D) },
  { id: 'double', name: 'Double-Struck', sample: '𝔻𝕠𝕦𝕓𝕝𝕖', transform: (s) => mapChars(s, DOUBLE_U, DOUBLE_L, DOUBLE_D) },
  { id: 'fraktur', name: 'Gothic Fraktur', sample: '𝔊𝔬𝔱𝔥𝔦𝔠', transform: (s) => mapChars(s, FRAKTUR_U, FRAKTUR_L) },
  { id: 'circled', name: 'Circled Bubble', sample: 'Ⓒⓘⓡⓒⓛⓔⓓ', transform: (s) => mapChars(s, CIRCLED_U, CIRCLED_L, CIRCLED_D) },
  { id: 'fullwidth', name: 'Wide Aesthetic', sample: 'Ｗｉｄｅ', transform: (s) => mapChars(s, FULLWIDTH_U, FULLWIDTH_L, FULLWIDTH_D) },
  { id: 'strikethrough', name: 'Strikethrough', sample: 'S̶t̶r̶i̶k̶e̶', transform: (s) => Array.from(s).map((c) => (c === ' ' || c === '\n' ? c : `${c}\u0336`)).join('') },
  { id: 'underline', name: 'Underlined', sample: 'U̲n̲d̲e̲r̲l̲i̲n̲e̲', transform: (s) => Array.from(s).map((c) => (c === ' ' || c === '\n' ? c : `${c}\u0332`)).join('') },
];

export function transformByStyleId(text: string, styleId: string): string {
  const found = UNICODE_STYLES.find((st) => st.id === styleId);
  return found ? found.transform(text) : text;
}
