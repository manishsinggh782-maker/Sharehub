import type {
  BorderStyleKind,
  CanvasBackground,
  CanvasLayer,
  CardTemplate,
  ImageLayer,
  PatternKind,
  ShapeLayer,
  StickerLayer,
  TextLayer,
} from '@/types/studio';

function createPlaceholderPhotoDataUri(bg: string, accent: string, label: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg}"/>
        <stop offset="100%" stop-color="${accent}"/>
      </linearGradient>
    </defs>
    <rect width="800" height="600" fill="url(#g)"/>
    <circle cx="400" cy="240" r="64" fill="rgba(255,255,255,0.22)"/>
    <path d="M220 470 L345 330 L445 430 L515 360 L600 470 Z" fill="rgba(255,255,255,0.28)"/>
    <text x="400" y="535" text-anchor="middle" font-family="sans-serif" font-size="24" font-weight="600" fill="rgba(255,255,255,0.88)">${label}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const DEFAULT_SHADOW = {
  enabled: false,
  color: 'rgba(15, 23, 42, 0.25)',
  blur: 14,
  offsetX: 0,
  offsetY: 6,
};

function makeText(
  id: string,
  name: string,
  text: string,
  x: number,
  y: number,
  width: number,
  height: number,
  opts: Partial<TextLayer> = {}
): TextLayer {
  return {
    id,
    type: 'text',
    name,
    x,
    y,
    width,
    height,
    rotation: 0,
    opacity: 1,
    visible: true,
    locked: false,
    flipX: false,
    flipY: false,
    shadow: { ...DEFAULT_SHADOW },
    text,
    fontFamily: 'var(--font-card-playfair), Georgia, serif',
    fontSize: 48,
    fontWeight: '700',
    fontStyle: 'normal',
    textAlign: 'center',
    color: '#0f172a',
    lineHeight: 1.2,
    letterSpacing: 0,
    backgroundColor: 'transparent',
    padding: 8,
    borderRadius: 0,
    ...opts,
  };
}

function makeShape(
  id: string,
  name: string,
  x: number,
  y: number,
  width: number,
  height: number,
  opts: Partial<ShapeLayer> = {}
): ShapeLayer {
  return {
    id,
    type: 'shape',
    name,
    x,
    y,
    width,
    height,
    rotation: 0,
    opacity: 1,
    visible: true,
    locked: false,
    flipX: false,
    flipY: false,
    shadow: { ...DEFAULT_SHADOW },
    shape: 'rect',
    fill: '#4f46e5',
    stroke: 'transparent',
    strokeWidth: 0,
    borderRadius: 16,
    ...opts,
  };
}

function makeSticker(
  id: string,
  emoji: string,
  label: string,
  x: number,
  y: number,
  size: number
): StickerLayer {
  return {
    id,
    type: 'sticker',
    name: label,
    x,
    y,
    width: size,
    height: size,
    rotation: 0,
    opacity: 1,
    visible: true,
    locked: false,
    flipX: false,
    flipY: false,
    shadow: { ...DEFAULT_SHADOW },
    emoji,
    label,
  };
}

function makePhotoSlot(
  id: string,
  x: number,
  y: number,
  width: number,
  height: number,
  bgColor: string,
  accentColor: string,
  label = 'Replace With Your Photo',
  borderRadius = 24
): ImageLayer {
  return {
    id,
    type: 'image',
    name: 'Photo Frame',
    x,
    y,
    width,
    height,
    rotation: 0,
    opacity: 1,
    visible: true,
    locked: false,
    flipX: false,
    flipY: false,
    shadow: { enabled: true, color: 'rgba(15, 23, 42, 0.16)', blur: 18, offsetX: 0, offsetY: 8 },
    src: createPlaceholderPhotoDataUri(bgColor, accentColor, label),
    objectFit: 'cover',
    cropZoom: 1,
    cropX: 0,
    cropY: 0,
    borderRadius,
    borderWidth: 6,
    borderColor: '#ffffff',
    filter: 'none',
  };
}

interface PaletteSpec {
  name: string;
  bgType: 'solid' | 'gradient';
  bgColor: string;
  gradFrom: string;
  gradTo: string;
  angle: number;
  ink: string;
  mutedInk: string;
  accent: string;
  surface: string;
  pattern: PatternKind;
  borderStyle: BorderStyleKind;
}

interface CategorySpec {
  category: string;
  toolSlug: string;
  count: number;
  width: number;
  height: number;
  region: string;
  titles: string[];
  subtitles: string[];
  bodies: string[];
  signatures: string[];
  emojis: string[];
  palettes: PaletteSpec[];
}

const FONT_PAIRINGS = [
  {
    display: 'var(--font-card-playfair), Georgia, serif',
    body: 'var(--font-body), sans-serif',
    script: 'var(--font-card-script), cursive',
    label: 'Editorial Serif',
  },
  {
    display: 'var(--font-card-fraunces), Georgia, serif',
    body: 'var(--font-body), sans-serif',
    script: 'var(--font-card-caveat), cursive',
    label: 'Warm Classic',
  },
  {
    display: 'var(--font-card-outfit), sans-serif',
    body: 'var(--font-body), sans-serif',
    script: 'var(--font-card-script), cursive',
    label: 'Modern Geometric',
  },
  {
    display: 'var(--font-card-oswald), sans-serif',
    body: 'var(--font-body), sans-serif',
    script: 'var(--font-card-lora), serif',
    label: 'Bold Display',
  },
  {
    display: 'var(--font-card-lora), Georgia, serif',
    body: 'var(--font-body), sans-serif',
    script: 'var(--font-card-caveat), cursive',
    label: 'Timeless Literary',
  },
];

const ARCHETYPES = [
  'classic-framed',
  'photo-spotlight',
  'arch-editorial',
  'modern-split',
  'bold-poster',
] as const;

const CATEGORY_SPECS: CategorySpec[] = [
  {
    category: 'Christmas',
    toolSlug: 'christmas-card-maker',
    count: 40,
    width: 1200,
    height: 1600,
    region: 'International',
    titles: [
      'Merry Christmas',
      'Season’s Greetings',
      'Peace & Joy',
      'Warm Holiday Wishes',
      'Winter Wonderland',
      'Joy to the World',
      'Silent Night, Bright Lights',
      'Happy Holidays',
    ],
    subtitles: [
      'DECEMBER 25 EDITION',
      'WARMEST WINTER WISHES',
      'FROM OUR HOME TO YOURS',
      'CELEBRATING THE SEASON',
    ],
    bodies: [
      'Wishing you cozy fireside evenings, joyful gatherings, and bright memories all season long.',
      'May your Christmas sparkle with moments of love, laughter, and peaceful reflection.',
      'Sending heartfelt holiday cheer across the miles to you and everyone you hold dear.',
    ],
    signatures: ['With love, The Miller Family', 'Warmly, Claire & Liam', 'Cheers, The Dawson Household'],
    emojis: ['🎄', '❄️', '✨', '🎁', '🌟'],
    palettes: [
      { name: 'Evergreen & Gold', bgType: 'gradient', bgColor: '#0f2922', gradFrom: '#0f2922', gradTo: '#163d33', angle: 145, ink: '#fdf8ee', mutedInk: '#cbd5e1', accent: '#d4a353', surface: '#1b4a3e', pattern: 'snow', borderStyle: 'double' },
      { name: 'Crimson Velvet', bgType: 'gradient', bgColor: '#7f1d1d', gradFrom: '#69121a', gradTo: '#991b1b', angle: 135, ink: '#fffaf5', mutedInk: '#fecdd3', accent: '#f59e0b', surface: '#7f1d1d', pattern: 'dots', borderStyle: 'ornate' },
      { name: 'Nordic Cream', bgType: 'solid', bgColor: '#faf7f2', gradFrom: '#faf7f2', gradTo: '#f1ebe1', angle: 180, ink: '#1e293b', mutedInk: '#475569', accent: '#15803d', surface: '#ffffff', pattern: 'none', borderStyle: 'solid' },
      { name: 'Midnight Frost', bgType: 'gradient', bgColor: '#0f172a', gradFrom: '#0f172a', gradTo: '#1e293b', angle: 160, ink: '#f8fafc', mutedInk: '#94a3b8', accent: '#38bdf8', surface: '#1e293b', pattern: 'snow', borderStyle: 'double' },
      { name: 'Sage & Berry', bgType: 'solid', bgColor: '#edf2ed', gradFrom: '#edf2ed', gradTo: '#dce6dc', angle: 180, ink: '#1b2e22', mutedInk: '#4a5d50', accent: '#be123c', surface: '#ffffff', pattern: 'dots', borderStyle: 'ornate' },
    ],
  },
  {
    category: 'New Year',
    toolSlug: 'new-year-card-maker',
    count: 25,
    width: 1200,
    height: 1600,
    region: 'International',
    titles: [
      'Happy New Year 2027',
      'Cheers to 2027',
      'New Year 2027 Royal Gold',
      'Midnight Fireworks 2027',
      'Golden Skyline Champagne',
    ],
    subtitles: [
      'NEW YEAR · JANUARY 1, 2027',
      'DEAR ALEX · A BRIGHT BEGINNING',
      'MIDNIGHT TOAST · 2027 EDITION',
      'HELLO NEW HORIZONS · 2027',
    ],
    bodies: [
      'Wishing you a brilliant New Year 2027 filled with bold dreams, calm mornings, and unforgettable victories.',
      'May every month of 2027 bring radiant health, creative breakthroughs, and joyful company.',
      'Here is to twelve sparkling chapters of adventure, peace, and celebration ahead.',
    ],
    signatures: ['With love, Your Friend', 'Cheers to 2027! Emma & Noah', 'Warmest wishes for 2027'],
    emojis: ['🎆', '🥂', '✨', '🌟', '🎊'],
    palettes: [
      { name: 'Royal Gold & Obsidian', bgType: 'gradient', bgColor: '#0b0d14', gradFrom: '#0b0d14', gradTo: '#1c1917', angle: 145, ink: '#fef3c7', mutedInk: '#e5e7eb', accent: '#eab308', surface: '#18181b', pattern: 'confetti', borderStyle: 'double' },
      { name: 'Golden Skyline Champagne', bgType: 'gradient', bgColor: '#111827', gradFrom: '#0f172a', gradTo: '#312e81', angle: 135, ink: '#fffbeb', mutedInk: '#cbd5e1', accent: '#f59e0b', surface: '#1e1b4b', pattern: 'confetti', borderStyle: 'ornate' },
      { name: 'Midnight Lantern Indigo', bgType: 'gradient', bgColor: '#090d1f', gradFrom: '#090d1f', gradTo: '#3730a3', angle: 150, ink: '#ffffff', mutedInk: '#c7d2fe', accent: '#fbbf24', surface: '#1e1b4b', pattern: 'dots', borderStyle: 'double' },
      { name: 'Emerald Velvet Gold', bgType: 'gradient', bgColor: '#042f2e', gradFrom: '#022c22', gradTo: '#064e3b', angle: 140, ink: '#ecfdf5', mutedInk: '#a7f3d0', accent: '#facc15', surface: '#064e3b', pattern: 'confetti', borderStyle: 'ornate' },
      { name: 'Alabaster Champagne', bgType: 'solid', bgColor: '#fcfbf7', gradFrom: '#fcfbf7', gradTo: '#f5f0e4', angle: 180, ink: '#0f172a', mutedInk: '#475569', accent: '#ca8a04', surface: '#ffffff', pattern: 'none', borderStyle: 'ornate' },
    ],
  },
  {
    category: 'Birthday',
    toolSlug: 'birthday-card-maker',
    count: 30,
    width: 1200,
    height: 1600,
    region: 'International',
    titles: [
      'Happy Birthday!',
      'Make a Wish',
      'Celebrate Today',
      'Another Bright Year',
      'Cheers to You',
    ],
    subtitles: ['SPECIAL MILESTONE', 'WISHING YOU THE BEST', 'BIRTHDAY EDITION'],
    bodies: [
      'Wishing you an unforgettable celebration surrounded by laughter, cake, and your favorite people.',
      'Here’s to another year of bold ideas, great memories, and effortless joy.',
    ],
    signatures: ['With warmest wishes!', 'Happy Birthday from all of us'],
    emojis: ['🎂', '🎈', '🎉', '✨', '🎁'],
    palettes: [
      { name: 'Indigo Pop', bgType: 'gradient', bgColor: '#4f46e5', gradFrom: '#4338ca', gradTo: '#7c3aed', angle: 135, ink: '#ffffff', mutedInk: '#e0e7ff', accent: '#fde047', surface: '#4f46e5', pattern: 'confetti', borderStyle: 'solid' },
      { name: 'Soft Blush', bgType: 'solid', bgColor: '#fff5f7', gradFrom: '#fff5f7', gradTo: '#ffe4e6', angle: 180, ink: '#1e1b4b', mutedInk: '#64748b', accent: '#e11d48', surface: '#ffffff', pattern: 'dots', borderStyle: 'double' },
      { name: 'Cobalt Breeze', bgType: 'gradient', bgColor: '#eff6ff', gradFrom: '#eff6ff', gradTo: '#dbeafe', angle: 160, ink: '#0f172a', mutedInk: '#475569', accent: '#2563eb', surface: '#ffffff', pattern: 'confetti', borderStyle: 'solid' },
      { name: 'Charcoal Gold', bgType: 'solid', bgColor: '#131622', gradFrom: '#131622', gradTo: '#1e293b', angle: 180, ink: '#f8fafc', mutedInk: '#cbd5e1', accent: '#f59e0b', surface: '#1e293b', pattern: 'confetti', borderStyle: 'ornate' },
    ],
  },
  {
    category: "Valentine's Day",
    toolSlug: 'valentines-card-maker',
    count: 20,
    width: 1200,
    height: 1600,
    region: 'International',
    titles: ['Happy Valentine’s Day', 'All My Love', 'Forever Yours', 'You & Me'],
    subtitles: ['FEBRUARY 14', 'WITH LOVE & GRATITUDE', 'MY FAVORITE PERSON'],
    bodies: [
      'Thank you for making every ordinary day feel extraordinary just by being in it.',
      'Sending you all my love today, tomorrow, and every season in between.',
    ],
    signatures: ['Yours always,', 'With all my heart'],
    emojis: ['❤️', '💐', '✨', '🕊️'],
    palettes: [
      { name: 'Rose Parchment', bgType: 'solid', bgColor: '#fff1f2', gradFrom: '#fff1f2', gradTo: '#ffe4e6', angle: 180, ink: '#4c0519', mutedInk: '#881337', accent: '#e11d48', surface: '#ffffff', pattern: 'dots', borderStyle: 'double' },
      { name: 'Wine & Velvet', bgType: 'gradient', bgColor: '#4c0519', gradFrom: '#4c0519', gradTo: '#881337', angle: 145, ink: '#fff1f2', mutedInk: '#fecdd3', accent: '#fda4af', surface: '#5e0a21', pattern: 'none', borderStyle: 'ornate' },
      { name: 'Linen & Crimson', bgType: 'solid', bgColor: '#faf7f5', gradFrom: '#faf7f5', gradTo: '#f5ebe6', angle: 180, ink: '#1e293b', mutedInk: '#64748b', accent: '#be123c', surface: '#ffffff', pattern: 'none', borderStyle: 'solid' },
    ],
  },
  {
    category: 'Boxing Day',
    toolSlug: 'boxing-day-card-maker',
    count: 15,
    width: 1200,
    height: 1600,
    region: 'UK, Canada, Australia & NZ',
    titles: ['Happy Boxing Day', 'Boxing Day Greetings', 'Cozy Winter Wishes', 'December 26'],
    subtitles: ['UK · CANADA · AUSTRALIA · NZ', 'POST-CHRISTMAS CHEER', 'FESTIVE RELAXATION'],
    bodies: [
      'Wishing you a calm and cheerful Boxing Day filled with warm drinks, leftovers, and great company.',
      'Enjoy the festive matches, family visits, and a well-earned winter afternoon rest.',
    ],
    signatures: ['Warmest Boxing Day wishes', 'Cheers from our family'],
    emojis: ['🎁', '☕', '❄️', '✨'],
    palettes: [
      { name: 'British Racing Green', bgType: 'gradient', bgColor: '#064e3b', gradFrom: '#064e3b', gradTo: '#065f46', angle: 140, ink: '#ecfdf5', mutedInk: '#a7f3d0', accent: '#fbbf24', surface: '#047857', pattern: 'stripes', borderStyle: 'double' },
      { name: 'Winter Slate', bgType: 'solid', bgColor: '#f1f5f9', gradFrom: '#f1f5f9', gradTo: '#e2e8f0', angle: 180, ink: '#0f172a', mutedInk: '#475569', accent: '#4f46e5', surface: '#ffffff', pattern: 'snow', borderStyle: 'solid' },
      { name: 'Coastal Summer', bgType: 'gradient', bgColor: '#0369a1', gradFrom: '#0284c7', gradTo: '#0369a1', angle: 145, ink: '#ffffff', mutedInk: '#bae6fd', accent: '#fde047', surface: '#075985', pattern: 'dots', borderStyle: 'solid' },
    ],
  },
  {
    category: 'Thanksgiving',
    toolSlug: 'thanksgiving-card-maker',
    count: 20,
    width: 1200,
    height: 1600,
    region: 'USA & Canada',
    titles: ['Happy Thanksgiving', 'Grateful & Blessed', 'Harvest Blessings', 'With Gratitude'],
    subtitles: ['AUTUMN HARVEST', 'COUNTING OUR BLESSINGS', 'WARM AUTUMN WISHES'],
    bodies: [
      'Wishing you a bountiful table, warm conversations, and a season rich in gratitude.',
      'Thankful today and every day for your kindness, friendship, and support.',
    ],
    signatures: ['Warm autumn wishes', 'With gratitude'],
    emojis: ['🍂', '✨', '🥧', '🌟'],
    palettes: [
      { name: 'Harvest Amber', bgType: 'gradient', bgColor: '#7c2d12', gradFrom: '#7c2d12', gradTo: '#9a3412', angle: 145, ink: '#fff7ed', mutedInk: '#fed7aa', accent: '#f59e0b', surface: '#7c2d12', pattern: 'dots', borderStyle: 'ornate' },
      { name: 'Oatmeal & Rust', bgType: 'solid', bgColor: '#faf6f0', gradFrom: '#faf6f0', gradTo: '#f3eadb', angle: 180, ink: '#292524', mutedInk: '#57534e', accent: '#c2410c', surface: '#ffffff', pattern: 'none', borderStyle: 'double' },
      { name: 'Forest Moss', bgType: 'solid', bgColor: '#1c2a1e', gradFrom: '#1c2a1e', gradTo: '#263829', angle: 160, ink: '#f7fee7', mutedInk: '#bef264', accent: '#d97706', surface: '#263829', pattern: 'dots', borderStyle: 'solid' },
    ],
  },
  {
    category: 'Halloween',
    toolSlug: 'halloween-card-maker',
    count: 20,
    width: 1200,
    height: 1600,
    region: 'International',
    titles: ['Happy Halloween', 'Trick or Treat!', 'Spooky Season', 'Haunted Evening'],
    subtitles: ['OCTOBER 31', 'COSTUME & PUMPKIN NIGHT', 'ENTER IF YOU DARE'],
    bodies: [
      'Wishing you a delightfully eerie evening filled with crisp autumn air and sweet treats.',
      'Join us under the October moonlight for costumes, music, and spooky surprises.',
    ],
    signatures: ['Have a boo-tiful night!', 'Spooky greetings'],
    emojis: ['🎃', '👻', '✨', '🦇'],
    palettes: [
      { name: 'Midnight Pumpkin', bgType: 'gradient', bgColor: '#18181b', gradFrom: '#18181b', gradTo: '#3b0764', angle: 145, ink: '#fafafa', mutedInk: '#d8b4fe', accent: '#f97316', surface: '#27272a', pattern: 'dots', borderStyle: 'ornate' },
      { name: 'Violet Moon', bgType: 'gradient', bgColor: '#2e1065', gradFrom: '#1e1b4b', gradTo: '#4c1d95', angle: 135, ink: '#ffffff', mutedInk: '#c4b5fd', accent: '#fb923c', surface: '#3b0764', pattern: 'confetti', borderStyle: 'solid' },
      { name: 'Parchment & Ink', bgType: 'solid', bgColor: '#fff7ed', gradFrom: '#fff7ed', gradTo: '#ffedd5', angle: 180, ink: '#18181b', mutedInk: '#52525b', accent: '#ea580c', surface: '#ffffff', pattern: 'grid', borderStyle: 'double' },
    ],
  },
  {
    category: 'Easter',
    toolSlug: 'easter-card-maker',
    count: 15,
    width: 1200,
    height: 1600,
    region: 'International',
    titles: ['Happy Easter', 'Spring Blessings', 'Bright Easter Wishes', 'Hello Spring'],
    subtitles: ['SPRING CELEBRATION', 'FRESH BLOOMS & SUNSHINE', 'EASTER SUNDAY'],
    bodies: [
      'Wishing you bright spring sunshine, warm family gatherings, and joyful Easter memories.',
      'May the beauty of spring fill your home with peace, renewal, and cheer.',
    ],
    signatures: ['Happy Easter from our family', 'Warm spring wishes'],
    emojis: ['🐣', '🌷', '✨', '🕊️'],
    palettes: [
      { name: 'Meadow Pastel', bgType: 'gradient', bgColor: '#f0fdf4', gradFrom: '#f0fdf4', gradTo: '#dcfce7', angle: 150, ink: '#14532d', mutedInk: '#166534', accent: '#ec4899', surface: '#ffffff', pattern: 'dots', borderStyle: 'double' },
      { name: 'Lavender Mist', bgType: 'gradient', bgColor: '#f5f3ff', gradFrom: '#f5f3ff', gradTo: '#ede9fe', angle: 160, ink: '#2e1065', mutedInk: '#5b21b6', accent: '#7c3aed', surface: '#ffffff', pattern: 'none', borderStyle: 'ornate' },
      { name: 'Buttercup Cream', bgType: 'solid', bgColor: '#fefce8', gradFrom: '#fefce8', gradTo: '#fef9c3', angle: 180, ink: '#422006', mutedInk: '#713f12', accent: '#0284c7', surface: '#ffffff', pattern: 'dots', borderStyle: 'solid' },
    ],
  },
  {
    category: "Mother's Day",
    toolSlug: 'mothers-day-card-maker',
    count: 15,
    width: 1200,
    height: 1600,
    region: 'US, CA, AU, NZ, UK & IE',
    titles: ['Happy Mother’s Day', 'Thank You, Mom', 'Happy Mothering Sunday', 'To the Heart of Home'],
    subtitles: ['WITH ENDLESS GRATITUDE', 'FOR EVERYTHING YOU DO', 'CELEBRATING YOU'],
    bodies: [
      'Thank you for your unwavering patience, warmth, and encouragement through every season.',
      'Wishing you a calm, sunlit day filled with love and well-deserved appreciation.',
    ],
    signatures: ['With all our love', 'Love always'],
    emojis: ['💐', '❤️', '🌷', '✨'],
    palettes: [
      { name: 'Peony Linen', bgType: 'solid', bgColor: '#fdf2f8', gradFrom: '#fdf2f8', gradTo: '#fce7f3', angle: 180, ink: '#500724', mutedInk: '#831843', accent: '#db2777', surface: '#ffffff', pattern: 'dots', borderStyle: 'double' },
      { name: 'Sage Botanical', bgType: 'solid', bgColor: '#f2f7f4', gradFrom: '#f2f7f4', gradTo: '#e2ede6', angle: 180, ink: '#143326', mutedInk: '#3f6253', accent: '#be185d', surface: '#ffffff', pattern: 'none', borderStyle: 'ornate' },
      { name: 'Soft Violet', bgType: 'gradient', bgColor: '#f5f3ff', gradFrom: '#f5f3ff', gradTo: '#fae8ff', angle: 135, ink: '#3b0764', mutedInk: '#6b21a8', accent: '#7c3aed', surface: '#ffffff', pattern: 'none', borderStyle: 'solid' },
    ],
  },
  {
    category: "Father's Day",
    toolSlug: 'fathers-day-card-maker',
    count: 15,
    width: 1200,
    height: 1600,
    region: 'US, CA, UK, IE, AU & NZ',
    titles: ['Happy Father’s Day', 'Best Dad Ever', 'Thank You, Dad', 'Cheers to Dad'],
    subtitles: ['APPRECIATING YOU', 'STEADY & STRONG', 'FATHER’S DAY EDITION'],
    bodies: [
      'Thank you for always showing up with steady wisdom, humor, and unmatched generosity.',
      'Wishing you a relaxing day filled with your favorite pastimes and family time.',
    ],
    signatures: ['Grateful every day', 'With love & appreciation'],
    emojis: ['🌟', '☕', '📸', '✨'],
    palettes: [
      { name: 'Navy Heritage', bgType: 'gradient', bgColor: '#0f172a', gradFrom: '#0f172a', gradTo: '#1e3a8a', angle: 145, ink: '#f8fafc', mutedInk: '#bfdbfe', accent: '#f59e0b', surface: '#1e293b', pattern: 'grid', borderStyle: 'double' },
      { name: 'Warm Stone', bgType: 'solid', bgColor: '#f4f4f5', gradFrom: '#f4f4f5', gradTo: '#e4e4e7', angle: 180, ink: '#18181b', mutedInk: '#52525b', accent: '#2563eb', surface: '#ffffff', pattern: 'stripes', borderStyle: 'solid' },
      { name: 'Forest Slate', bgType: 'solid', bgColor: '#1e293b', gradFrom: '#1e293b', gradTo: '#0f172a', angle: 180, ink: '#f8fafc', mutedInk: '#94a3b8', accent: '#38bdf8', surface: '#334155', pattern: 'none', borderStyle: 'solid' },
    ],
  },
  {
    category: 'Graduation',
    toolSlug: 'graduation-card-maker',
    count: 15,
    width: 1200,
    height: 1600,
    region: 'International',
    titles: ['Congratulations, Graduate!', 'Class of 2027', 'You Did It!', 'Onward & Upward'],
    subtitles: ['GRADUATION MILESTONE', 'NEW BEGINNINGS', 'PROUD MOMENT'],
    bodies: [
      'All those late nights, dedication, and persistence brought you here. Congrats on graduating!',
      'Wishing you courage, curiosity, and success as you step into your next adventure.',
    ],
    signatures: ['So proud of you!', 'Congratulations!'],
    emojis: ['🎓', '🌟', '🎉', '✨'],
    palettes: [
      { name: 'Academic Indigo', bgType: 'gradient', bgColor: '#1e1b4b', gradFrom: '#1e1b4b', gradTo: '#312e81', angle: 145, ink: '#ffffff', mutedInk: '#c7d2fe', accent: '#eab308', surface: '#312e81', pattern: 'confetti', borderStyle: 'double' },
      { name: 'Ivory & Navy', bgType: 'solid', bgColor: '#f8fafc', gradFrom: '#f8fafc', gradTo: '#f1f5f9', angle: 180, ink: '#0f172a', mutedInk: '#475569', accent: '#4f46e5', surface: '#ffffff', pattern: 'none', borderStyle: 'ornate' },
    ],
  },
  {
    category: 'Wedding',
    toolSlug: 'wedding-invitation-maker',
    count: 20,
    width: 1200,
    height: 1600,
    region: 'International',
    titles: ['Together With Their Families', 'Save the Date', 'You Are Invited', 'Happily Ever After'],
    subtitles: ['REQUEST THE HONOR OF YOUR PRESENCE', 'SATURDAY, JUNE 19 · 4:00 PM', 'CELEBRATION OF MARRIAGE'],
    bodies: [
      'Join us for an afternoon ceremony followed by dinner, music, and dancing under the stars.',
      'Wishing the happy couple a lifetime of laughter, partnership, and unforgettable journeys.',
    ],
    signatures: ['Kindly reply by May 15', 'Reception to follow'],
    emojis: ['💍', '🕊️', '✨', '💐'],
    palettes: [
      { name: 'Ivory Atelier', bgType: 'solid', bgColor: '#fcfbf8', gradFrom: '#fcfbf8', gradTo: '#f5f2eb', angle: 180, ink: '#1e293b', mutedInk: '#64748b', accent: '#a16207', surface: '#ffffff', pattern: 'none', borderStyle: 'ornate' },
      { name: 'Eucalyptus Mist', bgType: 'solid', bgColor: '#f2f6f3', gradFrom: '#f2f6f3', gradTo: '#e5ece7', angle: 180, ink: '#1e2923', mutedInk: '#4b5e54', accent: '#4d7c0f', surface: '#ffffff', pattern: 'none', borderStyle: 'double' },
      { name: 'Midnight Tie', bgType: 'gradient', bgColor: '#0f172a', gradFrom: '#0f172a', gradTo: '#1e293b', angle: 160, ink: '#f8fafc', mutedInk: '#cbd5e1', accent: '#d4af37', surface: '#1e293b', pattern: 'none', borderStyle: 'ornate' },
    ],
  },
  {
    category: 'International Festivals',
    toolSlug: 'international-festival-card-maker',
    count: 20,
    width: 1200,
    height: 1600,
    region: 'International (CH, NL, SE, US, CA, UK, DE, FR, ID)',
    titles: [
      'Happy Swiss National Day',
      'Fijne Koningsdag!',
      'Glad Midsommar!',
      'Happy National Day',
      'Celebrate Heritage & Unity',
      'Dirgahayu Kemerdekaan',
      'Joyeux 14 Juillet',
      'Glad Lucia & Winter Light',
    ],
    subtitles: [
      'AUGUST 1 · SWITZERLAND',
      'APRIL 27 · KONINGSDAG NETHERLANDS',
      'MIDSOMMAR · NORDIC SUMMER',
      'INTERNATIONAL CELEBRATION',
      'FIREWORKS · MUSIC · COMMUNITY',
      'WARMEST FESTIVAL WISHES',
    ],
    bodies: [
      'Wishing you and your family a joyful celebration filled with pride, music, glowing lanterns, and warm community spirit.',
      'Alles Gueti zum 1. August! Joyeux 1er Août! May alpine fireworks and bright traditions make today unforgettable.',
      'Oranje boven! Wishing you sunny canal festivities, live music, and golden Dutch celebration vibes on Koningsdag.',
      'Glad Midsommar! May wildflower crowns, endless summer light, and warm fika surround you.',
      'Semoga semangat persatuan, damai, dan kegembiraan selalu menyertai perayaan hari besar bersama keluarga.',
    ],
    signatures: ['With warm festival wishes', 'Celebrating together worldwide'],
    emojis: ['🎆', '🌟', '🎉', '🌷', '🌺', '✨'],
    palettes: [
      { name: 'Swiss Alpine Crimson & White', bgType: 'gradient', bgColor: '#991b1b', gradFrom: '#7f1d1d', gradTo: '#dc2626', angle: 145, ink: '#ffffff', mutedInk: '#fee2e2', accent: '#fbbf24', surface: '#991b1b', pattern: 'dots', borderStyle: 'double' },
      { name: 'Dutch Royal Orange', bgType: 'gradient', bgColor: '#ea580c', gradFrom: '#c2410c', gradTo: '#f97316', angle: 140, ink: '#ffffff', mutedInk: '#ffedd5', accent: '#1d4ed8', surface: '#ea580c', pattern: 'confetti', borderStyle: 'ornate' },
      { name: 'Nordic Midsommar Blue & Gold', bgType: 'gradient', bgColor: '#0c4a6e', gradFrom: '#0c4a6e', gradTo: '#0284c7', angle: 145, ink: '#f8fafc', mutedInk: '#e0f2fe', accent: '#facc15', surface: '#0369a1', pattern: 'dots', borderStyle: 'ornate' },
      { name: 'Royal Sapphire & Gold', bgType: 'gradient', bgColor: '#0f172a', gradFrom: '#0f172a', gradTo: '#1e3a8a', angle: 140, ink: '#ffffff', mutedInk: '#dbeafe', accent: '#fbbf24', surface: '#1e293b', pattern: 'confetti', borderStyle: 'ornate' },
      { name: 'Ivory Tricolor Studio', bgType: 'solid', bgColor: '#fafaf9', gradFrom: '#fafaf9', gradTo: '#f1f5f9', angle: 180, ink: '#0f172a', mutedInk: '#475569', accent: '#2563eb', surface: '#ffffff', pattern: 'none', borderStyle: 'double' },
      { name: 'Delft Blue & Porcelain', bgType: 'solid', bgColor: '#f8fafc', gradFrom: '#f8fafc', gradTo: '#eff6ff', angle: 180, ink: '#1e3a8a', mutedInk: '#3b82f6', accent: '#1d4ed8', surface: '#ffffff', pattern: 'grid', borderStyle: 'ornate' },
    ],
  },
  {
    category: "St. Patrick's Day",
    toolSlug: 'st-patricks-day-card-maker',
    count: 10,
    width: 1200,
    height: 1600,
    region: 'Ireland, US, Canada & UK',
    titles: ["Happy St. Patrick's Day", 'Luck of the Irish', 'Emerald & Gold', 'Sláinte & Good Cheer'],
    subtitles: ['MARCH 17 CELEBRATION', 'IRISH HERITAGE & FRIENDSHIP', 'SHAMROCK EDITION'],
    bodies: [
      'May your heart be light, your friendships loyal, and good fortune follow you everywhere this St. Patrick’s Day.',
      'Raising a toast to bright emerald skies, lively music, and joyful company!',
    ],
    signatures: ['Sláinte!', 'Wishing you endless luck'],
    emojis: ['🍀', '✨', '🌟', '🎉'],
    palettes: [
      { name: 'Emerald Velvet Gold', bgType: 'gradient', bgColor: '#022c22', gradFrom: '#022c22', gradTo: '#065f46', angle: 145, ink: '#ecfdf5', mutedInk: '#a7f3d0', accent: '#facc15', surface: '#064e3b', pattern: 'dots', borderStyle: 'ornate' },
      { name: 'Clover Linen', bgType: 'solid', bgColor: '#f0fdf4', gradFrom: '#f0fdf4', gradTo: '#dcfce7', angle: 180, ink: '#052e16', mutedInk: '#166534', accent: '#15803d', surface: '#ffffff', pattern: 'none', borderStyle: 'double' },
    ],
  },
  {
    category: 'Lunar New Year',
    toolSlug: 'lunar-new-year-card-maker',
    count: 10,
    width: 1200,
    height: 1600,
    region: 'International & Indonesia (Imlek)',
    titles: ['Happy Lunar New Year', 'Gong Xi Fa Cai', 'Selamat Tahun Baru Imlek', 'Year of Prosperity'],
    subtitles: ['LUNAR SPRING FESTIVAL', 'HARMONY · FORTUNE · JOY', 'LANTERN EDITION'],
    bodies: [
      'Wishing your household radiant health, lasting harmony, and joyful reunions in the Lunar New Year.',
      'Semoga terang lentera membawa keberuntungan, kesehatan, dan rezeki berlimpah bagi keluarga Anda.',
    ],
    signatures: ['Prosperous wishes always', 'Warmest Lunar greetings'],
    emojis: ['🏮', '🎆', '✨', '🌟'],
    palettes: [
      { name: 'Imperial Scarlet & Gold', bgType: 'gradient', bgColor: '#7f1d1d', gradFrom: '#69121a', gradTo: '#991b1b', angle: 140, ink: '#fef3c7', mutedInk: '#fecdd3', accent: '#fbbf24', surface: '#7f1d1d', pattern: 'dots', borderStyle: 'ornate' },
      { name: 'Lantern Midnight Gold', bgType: 'gradient', bgColor: '#18181b', gradFrom: '#18181b', gradTo: '#450a0a', angle: 150, ink: '#fffbeb', mutedInk: '#fde68a', accent: '#f59e0b', surface: '#27272a', pattern: 'confetti', borderStyle: 'double' },
    ],
  },
  {
    category: 'Eid Mubarak',
    toolSlug: 'eid-mubarak-card-maker',
    count: 12,
    width: 1200,
    height: 1600,
    region: 'Indonesia, UK, US, Canada & Europe',
    titles: [
      'Eid Mubarak',
      'Selamat Hari Raya Idul Fitri',
      'Mohon Maaf Lahir & Batin',
      'Peace & Blessings This Eid',
    ],
    subtitles: ['EID AL-FITR · LEBARAN EDITION', 'GRATITUDE · PEACE · FAMILY', 'WARM BLESSINGS FROM OUR HOME'],
    bodies: [
      'May this blessed Eid bring warmth to your heart, peace to your home, and joyful reunions with family and friends.',
      'Selamat Idul Fitri! Semoga ketulusan, kebersamaan, dan keberkahan senantiasa menerangi langkah kita semua.',
    ],
    signatures: ['With warm Eid greetings', 'Salam hangat dari keluarga kami'],
    emojis: ['🌙', '✨', '🕊️', '🌟'],
    palettes: [
      { name: 'Emerald Arch & Gold', bgType: 'gradient', bgColor: '#022c22', gradFrom: '#022c22', gradTo: '#064e3b', angle: 145, ink: '#fefce8', mutedInk: '#a7f3d0', accent: '#eab308', surface: '#064e3b', pattern: 'dots', borderStyle: 'ornate' },
      { name: 'Crescent Pearl Ivory', bgType: 'solid', bgColor: '#faf8f2', gradFrom: '#faf8f2', gradTo: '#f3ede0', angle: 180, ink: '#064e3b', mutedInk: '#475569', accent: '#ca8a04', surface: '#ffffff', pattern: 'none', borderStyle: 'double' },
      { name: 'Night Sky Crescent', bgType: 'gradient', bgColor: '#0f172a', gradFrom: '#090d1f', gradTo: '#1e293b', angle: 150, ink: '#fef3c7', mutedInk: '#cbd5e1', accent: '#fbbf24', surface: '#1e293b', pattern: 'dots', borderStyle: 'ornate' },
    ],
  },
];

// Additional categories for the remaining specialized design tools (24 total extra templates)
const EXTRA_DESIGN_SPECS: CategorySpec[] = [
  {
    category: 'Anniversary',
    toolSlug: 'anniversary-card-maker',
    count: 3,
    width: 1200,
    height: 1600,
    region: 'International',
    titles: ['Happy Anniversary', 'Years of Us', 'Still My Favorite'],
    subtitles: ['CELEBRATING LOVE & TIME'],
    bodies: ['Here’s to every memory behind us and every quiet joy still ahead.'],
    signatures: ['Always yours'],
    emojis: ['🥂', '❤️', '✨'],
    palettes: [
      { name: 'Champagne Ivory', bgType: 'solid', bgColor: '#fcfbf7', gradFrom: '#fcfbf7', gradTo: '#f5efe2', angle: 180, ink: '#1e293b', mutedInk: '#64748b', accent: '#b45309', surface: '#ffffff', pattern: 'none', borderStyle: 'double' },
    ],
  },
  {
    category: 'Baby Shower',
    toolSlug: 'baby-shower-invitation-maker',
    count: 3,
    width: 1200,
    height: 1600,
    region: 'International',
    titles: ['Oh Baby!', 'Baby Shower Invitation', 'A Little Star Arrives'],
    subtitles: ['JOIN US TO CELEBRATE'],
    bodies: ['Come share afternoon tea, games, and warm wishes for the parents-to-be.'],
    signatures: ['RSVP by Friday'],
    emojis: ['✨', '🕊️', '🎈'],
    palettes: [
      { name: 'Sky & Cloud', bgType: 'gradient', bgColor: '#f0f9ff', gradFrom: '#f0f9ff', gradTo: '#e0f2fe', angle: 160, ink: '#0c4a6e', mutedInk: '#0369a1', accent: '#6366f1', surface: '#ffffff', pattern: 'dots', borderStyle: 'double' },
    ],
  },
  {
    category: 'Party & Events',
    toolSlug: 'party-invitation-maker',
    count: 3,
    width: 1200,
    height: 1600,
    region: 'International',
    titles: ['You’re Invited!', 'Dinner & Drinks', 'Celebration Night'],
    subtitles: ['SAVE THE EVENING'],
    bodies: ['Good music, great food, and even better company—join us this Saturday evening!'],
    signatures: ['7:00 PM · Bring your smile'],
    emojis: ['🎉', '🥂', '✨'],
    palettes: [
      { name: 'Electric Indigo', bgType: 'gradient', bgColor: '#312e81', gradFrom: '#312e81', gradTo: '#6d28d9', angle: 135, ink: '#ffffff', mutedInk: '#ddd6fe', accent: '#fde047', surface: '#4338ca', pattern: 'confetti', borderStyle: 'solid' },
    ],
  },
  {
    category: 'Thank You',
    toolSlug: 'thank-you-card-maker',
    count: 3,
    width: 1200,
    height: 1600,
    region: 'International',
    titles: ['Thank You So Much', 'With Sincere Thanks', 'Deeply Grateful'],
    subtitles: ['A NOTE OF APPRECIATION'],
    bodies: ['Your thoughtful kindness and generous support brightened our entire week.'],
    signatures: ['Warmly,'],
    emojis: ['💐', '✨', '❤️'],
    palettes: [
      { name: 'Clean Studio White', bgType: 'solid', bgColor: '#ffffff', gradFrom: '#ffffff', gradTo: '#f8fafc', angle: 180, ink: '#0f172a', mutedInk: '#475569', accent: '#4f46e5', surface: '#f8fafc', pattern: 'none', borderStyle: 'double' },
    ],
  },
  {
    category: 'Gift Tags',
    toolSlug: 'christmas-gift-tag-maker',
    count: 3,
    width: 800,
    height: 1200,
    region: 'International',
    titles: ['Special Delivery', 'For Someone Special', 'Warm Holiday Wishes'],
    subtitles: ['TO: ____________  FROM: ____________'],
    bodies: ['Open with a smile—crafted with care for the holiday season.'],
    signatures: ['With love'],
    emojis: ['🎁', '🎄', '❄️'],
    palettes: [
      { name: 'Kraft & Pine', bgType: 'solid', bgColor: '#f5efe6', gradFrom: '#f5efe6', gradTo: '#eadbc8', angle: 180, ink: '#292524', mutedInk: '#57534e', accent: '#15803d', surface: '#ffffff', pattern: 'dots', borderStyle: 'dashed' },
    ],
  },
  {
    category: 'Posters',
    toolSlug: 'holiday-poster-maker',
    count: 3,
    width: 1200,
    height: 1600,
    region: 'International',
    titles: ['Winter Market Weekend', 'Community Celebration', 'Seasonal Showcase'],
    subtitles: ['LOCAL ARTISANS · MUSIC · FOOD'],
    bodies: ['Saturday & Sunday · 10:00 AM – 6:00 PM · Town Square Pavilion · Free Entry'],
    signatures: ['Hosted by Neighborhood Guild'],
    emojis: ['🌟', '🎄', '🎉'],
    palettes: [
      { name: 'Editorial Cobalt', bgType: 'gradient', bgColor: '#1e3a8a', gradFrom: '#1e3a8a', gradTo: '#4f46e5', angle: 145, ink: '#ffffff', mutedInk: '#dbeafe', accent: '#fbbf24', surface: '#1d4ed8', pattern: 'grid', borderStyle: 'solid' },
    ],
  },
  {
    category: 'Banners',
    toolSlug: 'holiday-banner-maker',
    count: 3,
    width: 1600,
    height: 600,
    region: 'International',
    titles: ['Seasonal Sale & Holiday Greeting', 'Warm Wishes From Our Team', 'Celebrate Together'],
    subtitles: ['LIMITED SEASONAL EDITION · SHARE & SAVE'],
    bodies: ['Customize headline, colors, and brand details in seconds.'],
    signatures: ['sharetara.pdftara.com'],
    emojis: ['✨', '🎁', '🌟'],
    palettes: [
      { name: 'Violet Horizon', bgType: 'gradient', bgColor: '#4f46e5', gradFrom: '#312e81', gradTo: '#7c3aed', angle: 120, ink: '#ffffff', mutedInk: '#e0e7ff', accent: '#38bdf8', surface: '#4338ca', pattern: 'dots', borderStyle: 'none' },
    ],
  },
  {
    category: 'Social Graphics',
    toolSlug: 'instagram-story-maker',
    count: 2,
    width: 1080,
    height: 1920,
    region: 'International',
    titles: ['Weekend Vibes', 'New Seasonal Collection'],
    subtitles: ['SWIPE UP · STORY EDITION'],
    bodies: ['Share crisp, full-screen vertical stories with custom typography and photos.'],
    signatures: ['@yourhandle'],
    emojis: ['📸', '✨'],
    palettes: [
      { name: 'Indigo Gradient', bgType: 'gradient', bgColor: '#4338ca', gradFrom: '#3730a3', gradTo: '#2563eb', angle: 165, ink: '#ffffff', mutedInk: '#e0e7ff', accent: '#f472b6', surface: '#4f46e5', pattern: 'dots', borderStyle: 'none' },
    ],
  },
  {
    category: 'Social Graphics',
    toolSlug: 'facebook-cover-maker',
    count: 2,
    width: 1640,
    height: 624,
    region: 'International',
    titles: ['Welcome to Our Studio', 'Seasonal Community Page'],
    subtitles: ['CREATE · CUSTOMIZE · SHARE'],
    bodies: ['Crisp cover banner formatted for desktop and mobile profile headers.'],
    signatures: ['Follow for weekly updates'],
    emojis: ['✨', '🌟'],
    palettes: [
      { name: 'Slate Indigo', bgType: 'gradient', bgColor: '#0f172a', gradFrom: '#0f172a', gradTo: '#312e81', angle: 135, ink: '#ffffff', mutedInk: '#cbd5e1', accent: '#6366f1', surface: '#1e293b', pattern: 'grid', borderStyle: 'none' },
    ],
  },
  {
    category: 'Social Graphics',
    toolSlug: 'pinterest-pin-maker',
    count: 2,
    width: 1000,
    height: 1500,
    region: 'International',
    titles: ['10 Cozy Holiday Hosting Ideas', 'DIY Card Design Guide'],
    subtitles: ['SAVE THIS PIN FOR LATER'],
    bodies: ['Step-by-step visual inspiration you can print or share immediately.'],
    signatures: ['yourblog.com'],
    emojis: ['📌', '✨'],
    palettes: [
      { name: 'Warm Editorial', bgType: 'solid', bgColor: '#faf7f2', gradFrom: '#faf7f2', gradTo: '#f3ece0', angle: 180, ink: '#1e293b', mutedInk: '#475569', accent: '#7c3aed', surface: '#ffffff', pattern: 'none', borderStyle: 'solid' },
    ],
  },
  {
    category: 'Social Graphics',
    toolSlug: 'youtube-thumbnail-maker',
    count: 2,
    width: 1280,
    height: 720,
    region: 'International',
    titles: ['HOW TO DESIGN CARDS FAST', 'TOP 5 CREATIVE WORKFLOWS'],
    subtitles: ['NO SIGNUP · 100% FREE'],
    bodies: ['High-contrast thumbnail framing built for mobile and TV screens.'],
    signatures: ['WATCH NOW'],
    emojis: ['🎥', '⚡'],
    palettes: [
      { name: 'Bold Studio', bgType: 'gradient', bgColor: '#0f172a', gradFrom: '#0f172a', gradTo: '#4f46e5', angle: 125, ink: '#ffffff', mutedInk: '#e0e7ff', accent: '#facc15', surface: '#1e293b', pattern: 'dots', borderStyle: 'none' },
    ],
  },
];

function buildLayersForArchetype(
  spec: CategorySpec,
  index: number,
  palette: PaletteSpec,
  fonts: (typeof FONT_PAIRINGS)[number],
  archetype: (typeof ARCHETYPES)[number]
): CanvasLayer[] {
  const w = spec.width;
  const h = spec.height;
  const title = spec.titles[index % spec.titles.length];
  const subtitle = spec.subtitles[index % spec.subtitles.length];
  const body = spec.bodies[index % spec.bodies.length];
  const signature = spec.signatures[index % spec.signatures.length];
  const emoji = spec.emojis[index % spec.emojis.length];
  const idPrefix = `${spec.toolSlug}-${index}`;
  const isWide = w > h;

  if (isWide) {
    // Wide banner / cover / YouTube thumbnail layout
    return [
      makeShape(`${idPrefix}-panel`, 'Accent Panel', Math.round(w * 0.04), Math.round(h * 0.1), Math.round(w * 0.56), Math.round(h * 0.8), {
        fill: palette.surface,
        borderRadius: 24,
        opacity: 0.9,
      }),
      makePhotoSlot(
        `${idPrefix}-photo`,
        Math.round(w * 0.63),
        Math.round(h * 0.12),
        Math.round(w * 0.33),
        Math.round(h * 0.76),
        palette.gradFrom,
        palette.accent,
        'Add Feature Photo',
        20
      ),
      makeText(`${idPrefix}-sub`, 'Kicker', subtitle, Math.round(w * 0.08), Math.round(h * 0.19), Math.round(w * 0.48), 44, {
        fontFamily: fonts.body,
        fontSize: Math.round(h * 0.04),
        fontWeight: '700',
        letterSpacing: 3,
        textAlign: 'left',
        color: palette.accent,
      }),
      makeText(`${idPrefix}-title`, 'Main Headline', title, Math.round(w * 0.08), Math.round(h * 0.31), Math.round(w * 0.48), Math.round(h * 0.28), {
        fontFamily: fonts.display,
        fontSize: Math.round(h * 0.11),
        fontWeight: '700',
        textAlign: 'left',
        color: palette.ink,
      }),
      makeText(`${idPrefix}-body`, 'Subtitle', body, Math.round(w * 0.08), Math.round(h * 0.62), Math.round(w * 0.48), Math.round(h * 0.18), {
        fontFamily: fonts.body,
        fontSize: Math.round(h * 0.042),
        fontWeight: '400',
        textAlign: 'left',
        color: palette.mutedInk,
      }),
    ];
  }

  switch (archetype) {
    case 'photo-spotlight':
      return [
        makePhotoSlot(
          `${idPrefix}-photo`,
          Math.round(w * 0.1),
          Math.round(h * 0.09),
          Math.round(w * 0.8),
          Math.round(h * 0.46),
          palette.gradFrom,
          palette.accent,
          'Drop Your Photo Here',
          28
        ),
        makeText(`${idPrefix}-sub`, 'Eyebrow', subtitle, Math.round(w * 0.1), Math.round(h * 0.58), Math.round(w * 0.8), 48, {
          fontFamily: fonts.body,
          fontSize: 22,
          fontWeight: '700',
          letterSpacing: 4,
          color: palette.accent,
        }),
        makeText(`${idPrefix}-title`, 'Headline', title, Math.round(w * 0.08), Math.round(h * 0.63), Math.round(w * 0.84), 140, {
          fontFamily: fonts.display,
          fontSize: 74,
          fontWeight: '700',
          color: palette.ink,
        }),
        makeText(`${idPrefix}-body`, 'Message', body, Math.round(w * 0.12), Math.round(h * 0.75), Math.round(w * 0.76), 140, {
          fontFamily: fonts.body,
          fontSize: 28,
          fontWeight: '400',
          color: palette.mutedInk,
        }),
        makeText(`${idPrefix}-sig`, 'Signature', signature, Math.round(w * 0.12), Math.round(h * 0.87), Math.round(w * 0.76), 64, {
          fontFamily: fonts.script,
          fontSize: 42,
          fontWeight: '600',
          color: palette.accent,
        }),
      ];

    case 'arch-editorial':
      return [
        makeShape(`${idPrefix}-arch`, 'Editorial Arch', Math.round(w * 0.12), Math.round(h * 0.08), Math.round(w * 0.76), Math.round(h * 0.84), {
          shape: 'arch',
          fill: palette.surface,
          stroke: palette.accent,
          strokeWidth: 4,
          opacity: 0.94,
        }),
        makeSticker(`${idPrefix}-em`, emoji, 'Accent Icon', Math.round(w * 0.44), Math.round(h * 0.14), 130),
        makeText(`${idPrefix}-sub`, 'Eyebrow', subtitle, Math.round(w * 0.18), Math.round(h * 0.27), Math.round(w * 0.64), 48, {
          fontFamily: fonts.body,
          fontSize: 22,
          fontWeight: '600',
          letterSpacing: 3,
          color: palette.accent,
        }),
        makeText(`${idPrefix}-title`, 'Headline', title, Math.round(w * 0.16), Math.round(h * 0.34), Math.round(w * 0.68), 210, {
          fontFamily: fonts.display,
          fontSize: 84,
          fontWeight: '700',
          color: palette.ink,
        }),
        makeShape(`${idPrefix}-divider`, 'Divider Line', Math.round(w * 0.38), Math.round(h * 0.51), Math.round(w * 0.24), 6, {
          shape: 'line',
          fill: palette.accent,
          borderRadius: 4,
        }),
        makeText(`${idPrefix}-body`, 'Message', body, Math.round(w * 0.18), Math.round(h * 0.56), Math.round(w * 0.64), 220, {
          fontFamily: fonts.body,
          fontSize: 30,
          fontWeight: '400',
          color: palette.mutedInk,
        }),
        makeText(`${idPrefix}-sig`, 'Signature', signature, Math.round(w * 0.18), Math.round(h * 0.78), Math.round(w * 0.64), 76, {
          fontFamily: fonts.script,
          fontSize: 44,
          fontWeight: '600',
          color: palette.ink,
        }),
      ];

    case 'modern-split':
      return [
        makeShape(`${idPrefix}-topband`, 'Header Band', 0, 0, w, Math.round(h * 0.36), {
          shape: 'rect',
          fill: palette.accent,
          borderRadius: 0,
          opacity: 0.92,
        }),
        makeText(`${idPrefix}-title`, 'Headline', title, Math.round(w * 0.1), Math.round(h * 0.08), Math.round(w * 0.8), 180, {
          fontFamily: fonts.display,
          fontSize: 78,
          fontWeight: '700',
          color: '#ffffff',
        }),
        makeText(`${idPrefix}-sub`, 'Subheading', subtitle, Math.round(w * 0.1), Math.round(h * 0.24), Math.round(w * 0.8), 52, {
          fontFamily: fonts.body,
          fontSize: 24,
          fontWeight: '600',
          letterSpacing: 3,
          color: '#ffffff',
        }),
        makePhotoSlot(
          `${idPrefix}-photo`,
          Math.round(w * 0.14),
          Math.round(h * 0.31),
          Math.round(w * 0.72),
          Math.round(h * 0.36),
          palette.gradFrom,
          palette.accent,
          'Add Your Favorite Photo',
          24
        ),
        makeText(`${idPrefix}-body`, 'Message', body, Math.round(w * 0.12), Math.round(h * 0.71), Math.round(w * 0.76), 170, {
          fontFamily: fonts.body,
          fontSize: 30,
          fontWeight: '400',
          color: palette.ink,
        }),
        makeText(`${idPrefix}-sig`, 'Signature', signature, Math.round(w * 0.12), Math.round(h * 0.86), Math.round(w * 0.76), 70, {
          fontFamily: fonts.script,
          fontSize: 44,
          fontWeight: '600',
          color: palette.accent,
        }),
      ];

    case 'bold-poster':
      return [
        makeShape(`${idPrefix}-frame`, 'Luxury Border', Math.round(w * 0.06), Math.round(h * 0.05), Math.round(w * 0.88), Math.round(h * 0.9), {
          shape: 'rect',
          fill: 'transparent',
          stroke: palette.accent,
          strokeWidth: 3,
          borderRadius: 28,
          opacity: 0.55,
        }),
        makeShape(`${idPrefix}-badge`, 'Center Glow Crest', Math.round(w * 0.4), Math.round(h * 0.095), Math.round(w * 0.2), Math.round(w * 0.2), {
          shape: 'circle',
          fill: palette.accent,
          opacity: 0.18,
        }),
        makeSticker(`${idPrefix}-em`, emoji, 'Featured Sticker', Math.round(w * 0.425), Math.round(h * 0.115), 165),
        makeText(`${idPrefix}-sub`, 'Date / Occasion', subtitle, Math.round(w * 0.1), Math.round(h * 0.25), Math.round(w * 0.8), 64, {
          fontFamily: fonts.body,
          fontSize: 24,
          fontWeight: '700',
          letterSpacing: 4,
          color: palette.accent,
        }),
        makeText(`${idPrefix}-title`, 'Hero Title', title, Math.round(w * 0.08), Math.round(h * 0.31), Math.round(w * 0.84), 260, {
          fontFamily: fonts.display,
          fontSize: 96,
          fontWeight: '700',
          lineHeight: 1.08,
          color: palette.ink,
        }),
        makeShape(`${idPrefix}-divider`, 'Gold Rule', Math.round(w * 0.38), Math.round(h * 0.51), Math.round(w * 0.24), 5, {
          shape: 'line',
          fill: palette.accent,
          borderRadius: 4,
        }),
        makeText(`${idPrefix}-body`, 'Message', body, Math.round(w * 0.12), Math.round(h * 0.56), Math.round(w * 0.76), 230, {
          fontFamily: fonts.body,
          fontSize: 32,
          fontWeight: '400',
          color: palette.mutedInk,
        }),
        makeText(`${idPrefix}-sig`, 'Signature', signature, Math.round(w * 0.12), Math.round(h * 0.8), Math.round(w * 0.76), 76, {
          fontFamily: fonts.script,
          fontSize: 48,
          fontWeight: '600',
          color: palette.accent,
        }),
      ];

    case 'classic-framed':
    default:
      return [
        makeShape(`${idPrefix}-frame`, 'Inner Frame', Math.round(w * 0.07), Math.round(h * 0.06), Math.round(w * 0.86), Math.round(h * 0.88), {
          shape: 'rect',
          fill: 'transparent',
          stroke: palette.accent,
          strokeWidth: 4,
          borderRadius: 28,
        }),
        makeShape(`${idPrefix}-halo`, 'Emblem Halo', Math.round(w * 0.41), Math.round(h * 0.18), Math.round(w * 0.18), Math.round(w * 0.18), {
          shape: 'circle',
          fill: palette.accent,
          opacity: 0.16,
        }),
        makeText(`${idPrefix}-sub`, 'Kicker', subtitle, Math.round(w * 0.12), Math.round(h * 0.11), Math.round(w * 0.76), 48, {
          fontFamily: fonts.body,
          fontSize: 22,
          fontWeight: '700',
          letterSpacing: 4,
          color: palette.accent,
        }),
        makeSticker(`${idPrefix}-em`, emoji, 'Center Emblem', Math.round(w * 0.43), Math.round(h * 0.2), 150),
        makeText(`${idPrefix}-title`, 'Main Greeting', title, Math.round(w * 0.11), Math.round(h * 0.34), Math.round(w * 0.78), 210, {
          fontFamily: fonts.display,
          fontSize: 84,
          fontWeight: '700',
          color: palette.ink,
        }),
        makeShape(`${idPrefix}-rule`, 'Accent Bar', Math.round(w * 0.39), Math.round(h * 0.52), Math.round(w * 0.22), 5, {
          shape: 'line',
          fill: palette.accent,
          borderRadius: 4,
        }),
        makeText(`${idPrefix}-body`, 'Message', body, Math.round(w * 0.14), Math.round(h * 0.56), Math.round(w * 0.72), 230, {
          fontFamily: fonts.body,
          fontSize: 31,
          fontWeight: '400',
          color: palette.mutedInk,
        }),
        makeText(`${idPrefix}-sig`, 'Signature', signature, Math.round(w * 0.14), Math.round(h * 0.79), Math.round(w * 0.72), 78, {
          fontFamily: fonts.script,
          fontSize: 46,
          fontWeight: '600',
          color: palette.accent,
        }),
      ];
  }
}

function generateTemplates(): CardTemplate[] {
  const templates: CardTemplate[] = [];
  const allSpecs = [...CATEGORY_SPECS, ...EXTRA_DESIGN_SPECS];

  for (const spec of allSpecs) {
    for (let i = 0; i < spec.count; i++) {
      const palette = spec.palettes[i % spec.palettes.length];
      const fonts = FONT_PAIRINGS[i % FONT_PAIRINGS.length];
      const archetype = ARCHETYPES[i % ARCHETYPES.length];
      const variantNum = String(i + 1).padStart(2, '0');

      const background: CanvasBackground = {
        type: palette.bgType,
        color: palette.bgColor,
        gradientFrom: palette.gradFrom,
        gradientTo: palette.gradTo,
        gradientAngle: palette.angle,
        pattern: palette.pattern,
        patternOpacity: 0.14,
        borderStyle: palette.borderStyle,
        borderColor: palette.accent,
        borderWidth: 6,
      };

      const styleNames: Record<(typeof ARCHETYPES)[number], string> = {
        'classic-framed': 'Classic Framed',
        'photo-spotlight': 'Photo Card',
        'arch-editorial': 'Editorial Arch',
        'modern-split': 'Modern Split',
        'bold-poster': 'Bold Type',
      };

      templates.push({
        id: `${spec.toolSlug}-${variantNum}`,
        title: `${spec.category} ${styleNames[archetype]} ${variantNum}`,
        category: spec.category,
        toolSlug: spec.toolSlug,
        width: spec.width,
        height: spec.height,
        region: spec.region,
        styleTag: `${palette.name} · ${fonts.label}`,
        background,
        layers: buildLayersForArchetype(spec, i, palette, fonts, archetype),
      });
    }
  }

  return templates;
}

export const ALL_TEMPLATES: CardTemplate[] = generateTemplates();

export const TEMPLATE_CATEGORIES = Array.from(
  new Set(ALL_TEMPLATES.map((t) => t.category))
);

export function getTemplatesByCategory(category: string): CardTemplate[] {
  if (!category || category === 'All') return ALL_TEMPLATES;
  return ALL_TEMPLATES.filter((t) => t.category === category);
}

export function getTemplatesForTool(toolSlug: string): CardTemplate[] {
  const exact = ALL_TEMPLATES.filter((t) => t.toolSlug === toolSlug);
  if (exact.length > 0) return exact;
  return ALL_TEMPLATES.slice(0, 12);
}

export function getTemplateById(id: string): CardTemplate | undefined {
  return ALL_TEMPLATES.find((t) => t.id === id);
}
