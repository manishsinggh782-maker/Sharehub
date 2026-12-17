export interface WishCategory {
  category: string;
  wishes: string[];
}

export const CURATED_WISHES: WishCategory[] = [
  {
    category: 'New Year',
    wishes: [
      'Wishing you a brilliant New Year 2027 filled with bold dreams, calm mornings, and unforgettable victories.',
      'Cheers to fresh chapters, radiant health, and bright days ahead in 2027!',
      'May every month of 2027 bring steady progress, warm laughter, and moments worth celebrating.',
      'Happy New Year 2027! Selamat Tahun Baru 2027—semoga penuh berkah, kesehatan, dan kebahagiaan.',
    ],
  },
  {
    category: 'Christmas',
    wishes: [
      'Wishing you warmth, laughter, and peaceful moments this Christmas season.',
      'May your home be filled with festive cheer, bright lights, and cherished company.',
      'Sending heartfelt holiday wishes from our family to yours across the miles.',
      'Selamat Hari Natal! Semoga damai dan sukacita Natal menyertai keluarga Anda.',
    ],
  },
  {
    category: 'Switzerland, Netherlands & Sweden',
    wishes: [
      'Happy 1st of August! Alles Gueti zum Nationalfeiertag! Joyeux 1er Août! Buon 1° Agosto!',
      'Scheeni Basler Fasnacht! May glowing Morgenstraich lanterns and joyful melodies brighten your week.',
      'Fijne Koningsdag! Oranje boven! Wishing you sunny Dutch canal festivities, music, and warm company.',
      'Fijne Sinterklaasavond! May your Pakjesavond be full of clever poems, sweet pepernoten, and laughter.',
      'Glad Midsommar! Wishing you wildflower crowns, endless Nordic summer light, and warm celebration nights.',
      'Glad Lucia! May gentle candlelight, golden saffron buns, and peaceful warmth fill your home.',
    ],
  },
  {
    category: 'International Festivals',
    wishes: [
      'Wishing you and your loved ones a proud, joyful celebration filled with heritage, music, and community spirit.',
      'Happy National Day! May today bring unity, gratitude, and unforgettable memories with family and friends.',
      'Dirgahayu Kemerdekaan! Wishing everyone in Indonesia a bright, united, and inspiring Independence Day.',
      'Joyeux 14 Juillet / Frohe Festtage / Happy Canada & Australia Day—cheers to celebrating together!',
    ],
  },
  {
    category: 'Eid Mubarak & Idul Fitri',
    wishes: [
      'Eid Mubarak! May peace, gratitude, and abundant joy illuminate your home today and throughout the year.',
      'Selamat Hari Raya Idul Fitri — Mohon Maaf Lahir dan Batin. Semoga keberkahan dan kedamaian menyertai keluarga Anda.',
      'Wishing you warm family gatherings, forgiveness, and heartfelt blessings this Eid celebration.',
      'Taqabbalallahu minna wa minkum. Sending warmest Eid al-Fitr greetings across the miles.',
    ],
  },
  {
    category: 'Lunar New Year',
    wishes: [
      'Happy Lunar New Year! Wishing you abundant health, wisdom, prosperity, and joyful reunions.',
      'Gong Xi Fa Cai! Selamat Tahun Baru Imlek—semoga tahun ini membawa keberuntungan dan keharmonisan keluarga.',
      'May bright red lanterns guide your path toward peace, creativity, and good fortune all year long.',
    ],
  },
  {
    category: "St. Patrick's Day",
    wishes: [
      'Wishing you emerald skies, warm laughter, and good fortune this St. Patrick’s Day!',
      'May your pockets be heavy and your heart be light—Happy St. Patrick’s Day!',
      'Raising a glass to heritage, friendship, and good luck wherever you celebrate today.',
    ],
  },
  {
    category: 'Birthday',
    wishes: [
      'Wishing you a birthday filled with good food, great company, and effortless joy.',
      'Another year wiser, kinder, and more inspiring. Have the happiest birthday!',
      'Here’s to celebrating you today and every milestone coming your way this year.',
      'Selamat Ulang Tahun! Semoga panjang umur, sehat selalu, dan segala impian tercapai.',
    ],
  },
  {
    category: "Valentine's Day",
    wishes: [
      'Every ordinary day feels richer with you by my side. Happy Valentine’s Day.',
      'To the one who makes every room warmer and every laugh louder—happy Valentine’s!',
      'Thank you for being my favorite partner in everyday adventures.',
      'Sending all my love and gratitude to you today and always.',
    ],
  },
  {
    category: 'Boxing Day',
    wishes: [
      'Wishing you a relaxed Boxing Day filled with leftovers, laughter, and cozy downtime.',
      'Happy Boxing Day! Enjoy the quiet calm after the holiday rush with family and friends.',
      'May your Boxing Day bring great matches, warm drinks, and cheerful company.',
    ],
  },
  {
    category: 'Thanksgiving',
    wishes: [
      'Grateful today and every day for your kindness, friendship, and steady support.',
      'Wishing you a warm Thanksgiving table surrounded by the people who matter most.',
      'Thank you for bringing warmth and generosity into our lives this season.',
    ],
  },
  {
    category: 'Halloween',
    wishes: [
      'Wishing you a delightfully spooky evening of treats, costumes, and autumn fun!',
      'Grab a pumpkin spice treat and enjoy a hauntingly good Halloween night.',
      'Enter if you dare—wishing you thrills, chills, and plenty of candy!',
    ],
  },
  {
    category: 'Easter',
    wishes: [
      'Wishing you bright spring mornings, fresh blooms, and a joyful Easter weekend.',
      'May your Easter be filled with hope, sunshine, and sweet time together.',
      'Happy Easter! Sending warm spring greetings to you and your loved ones.',
    ],
  },
  {
    category: "Mother's Day",
    wishes: [
      'Thank you for every lesson, every warm meal, and every quiet act of love.',
      'To the heart of our family—wishing you a peaceful and deeply appreciated Mother’s Day.',
      'Selamat Hari Ibu! Terima kasih atas kasih sayang, kesabaran, dan doa yang tak pernah putus.',
    ],
  },
  {
    category: "Father's Day",
    wishes: [
      'Thank you for your steady guidance, terrible jokes, and unwavering support. Happy Father’s Day!',
      'To a remarkable dad—wishing you a relaxing day doing everything you enjoy most.',
      'Grateful for every mile you’ve driven and every bit of wisdom you’ve shared.',
    ],
  },
  {
    category: 'Graduation',
    wishes: [
      'Your hard work, late nights, and curiosity paid off. Congratulations, Graduate!',
      'The tassel was worth the hassle—wishing you bold opportunities in your next chapter.',
      'So proud of everything you’ve accomplished and excited for what comes next.',
    ],
  },
  {
    category: 'Wedding',
    wishes: [
      'Wishing you a lifetime of patience, laughter, and quiet Sunday mornings together.',
      'May your marriage grow richer in joy and understanding with every passing year.',
      'Together is a wonderful place to be. Congratulations on your wedding day!',
    ],
  },
  {
    category: 'General & Thank You',
    wishes: [
      'Thank you so much for your generosity and thoughtful support—it meant the world.',
      'Just a small note to let you know how deeply your kindness is appreciated.',
      'Wishing you every success and happiness on this wonderful occasion.',
    ],
  },
];

export const STUDIO_STICKERS = [
  { emoji: '✨', label: 'Sparkles' },
  { emoji: '🎄', label: 'Christmas Tree' },
  { emoji: '❄️', label: 'Snowflake' },
  { emoji: '🎁', label: 'Gift Box' },
  { emoji: '🥂', label: 'Celebration' },
  { emoji: '🎆', label: 'Fireworks' },
  { emoji: '🏮', label: 'Festive Lantern' },
  { emoji: '🌙', label: 'Crescent Moon' },
  { emoji: '🍀', label: 'Lucky Clover' },
  { emoji: '🎂', label: 'Birthday Cake' },
  { emoji: '🎈', label: 'Balloon' },
  { emoji: '🎉', label: 'Party Popper' },
  { emoji: '❤️', label: 'Heart' },
  { emoji: '💐', label: 'Bouquet' },
  { emoji: '🌺', label: 'Hibiscus' },
  { emoji: '🍂', label: 'Autumn Leaf' },
  { emoji: '🎃', label: 'Pumpkin' },
  { emoji: '👻', label: 'Friendly Ghost' },
  { emoji: '🐣', label: 'Spring Chick' },
  { emoji: '🌷', label: 'Tulip' },
  { emoji: '🎓', label: 'Graduation Cap' },
  { emoji: '💍', label: 'Wedding Rings' },
  { emoji: '🕊️', label: 'Dove' },
  { emoji: '🌟', label: 'Gold Star' },
  { emoji: '☕', label: 'Warm Cup' },
  { emoji: '📸', label: 'Camera' },
];
