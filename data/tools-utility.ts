import type { ToolDefinition } from '@/data/tools-design';

export const UTILITY_TOOLS: ToolDefinition[] = [
  {
    slug: 'emoji-explorer',
    name: 'Emoji Explorer',
    shortDescription: 'Search, filter, preview, and one-click copy hundreds of emojis with Unicode info.',
    category: 'text-formatting',
    categoryLabel: 'Text & Social Formatting',
    iconName: 'Smile',
    mode: 'utility',
    popular: true,
    seoTitle: 'Emoji Explorer – Search, Filter & Copy Emojis Instantly',
    seoDescription:
      'Browse and search emojis by mood, holiday, food, travel, and symbols. One-click copy with Unicode codepoints and recent history.',
    about: [
      'Find the exact emoji for captions, Slack threads, greeting cards, or UI labels without digging through tiny operating-system pickers.',
      'Search by descriptive keywords, filter by clean category tabs, inspect Unicode hex codes, and build multi-emoji strings in a handy scratchpad tray before copying.',
    ],
    howToUseIntro: 'Search, assemble, and copy emojis with one click.',
    steps: [
      'Type any keyword such as "celebration", "snow", "coffee", or "heart" in the search bar.',
      'Click a category tab to browse Smileys, Celebrations, Nature, Food, Travel, or Objects.',
      'Click any emoji to copy it immediately or toggle Multi-Select mode to compose a sequence.',
      'Use your Recent Emojis row for fast repeat access.',
    ],
    features: [
      'Instant keyword search across curated international emoji collections',
      'Single-click copy with confirmation toast and multi-emoji composer bar',
      'Unicode codepoint inspector for developers and designers',
      'Local recent-emoji history persisted in your browser',
    ],
    useCases: [
      'Formatting engaging social media posts and newsletters',
      'Adding quick visual cues to Notion docs, Slack channels, and Discord servers',
      'Copying seasonal icons into ShareTara cards and invitations',
      'Looking up exact Unicode codepoints for web interfaces',
    ],
    examples: [
      'Searching "winter" to quickly copy ❄️ ⛄ 🎄 🧣',
      'Assembling a celebration reaction bar 🎉 🥂 ✨ 🎂',
      'Copying Unicode U+1F389 for a web frontend component',
    ],
    faqs: [
      {
        question: 'Why do emojis look slightly different on Windows, macOS, and Android?',
        answer: 'Emojis are standardized Unicode characters rendered using each operating system’s native color font.',
      },
      {
        question: 'Can I copy multiple emojis at once?',
        answer: 'Yes. Enable the Emoji Tray composer to append multiple emojis and copy the whole string in one click.',
      },
      {
        question: 'Are my recently used emojis saved?',
        answer: 'Yes, locally inside your browser’s localStorage so your favorites stay ready.',
      },
      {
        question: 'Do these emojis work in Instagram, LinkedIn, and Discord?',
        answer: 'Yes. Standard Unicode emojis paste cleanly across all major social and messaging apps.',
      },
      {
        question: 'Does Emoji Explorer require any network calls?',
        answer: 'No. The full catalog runs locally in your browser for instant zero-lag search.',
      },
    ],
    privacyNote: 'Emoji searches and your recent emoji tray are stored only in your browser’s localStorage.',
    relatedToolSlugs: ['symbol-copy-and-paste', 'fancy-text-generator', 'instagram-bio-maker', 'discord-timestamp-builder'],
  },

  {
    slug: 'bold-text-generator',
    name: 'Bold Text Generator',
    shortDescription: 'Generate copy-and-paste bold, italic & bold-italic Unicode fonts with live LinkedIn & Instagram previews.',
    category: 'text-formatting',
    categoryLabel: 'Text & Social Formatting',
    iconName: 'Type',
    mode: 'utility',
    popular: true,
    recentlyAdded: true,
    seoTitle: 'Bold Text Generator – Copy & Paste Fonts',
    seoDescription:
      'Convert plain text to bold, italic & bold italic Unicode fonts. Copy & paste for LinkedIn, Instagram, X & Discord free.',
    about: [
      'ShareTara’s Bold Text Generator converts everyday text into crisp, copy-and-paste Unicode bold, italic, bold-italic, underlined, strikethrough, and boxed styles that actually render inside LinkedIn posts, Instagram bios, X threads, Facebook captions, Discord display names, and WhatsApp messages.',
      'Unlike basic font converters, you can highlight individual words directly inside the composer to mix normal, bold, italic, and underlined text in a single block—and preview the exact result inside live LinkedIn, Instagram Bio, and X mockups before you copy.',
    ],
    howToUseIntro: 'Create mixed bold and italic copy-and-paste text in seconds.',
    steps: [
      'Type or paste your message into the composer—or click a quick preset like LinkedIn Hook or Instagram Bio.',
      'Optional: highlight specific words and tap Bold, Italic, B+I, Underline, or Strike in the toolbar to mix formatting.',
      'Browse 26 Unicode font styles filtered by Bold, Bold Italic, Italic, Underline & Strike, or Boxed & Framed.',
      'Tap Preview to inspect your text inside a realistic LinkedIn, Instagram Bio, or X card.',
      'Click Copy (or Copy All / Download TXT) and paste directly into any social app or chat.',
    ],
    features: [
      '26 copy-and-paste Unicode bold, italic, bold-italic, double-struck, fraktur, boxed & framed styles',
      'Inline mixed-word formatter to bold or italicize selected words inside one paragraph',
      'Live LinkedIn Post, Instagram Bio (150-char meter), and X Post previews',
      'Browser-saved Favorite styles, Recent Copies tray, Copy All & TXT download',
    ],
    useCases: [
      'Highlighting opening hooks and key takeaways inside LinkedIn posts',
      'Making bold, clean Instagram bios and TikTok display names that stand out',
      'Formatting bold italic emphasis inside X threads, Facebook posts & comments',
      'Creating underlined section headers and crossed-out sale prices in chats',
    ],
    examples: [
      'Bold Sans for LinkedIn hook: "𝗦𝘁𝗼𝗽 𝘀𝗰𝗿𝗼𝗹𝗹𝗶𝗻𝗴 — 𝟯 𝗹𝗲𝘀𝘀𝗼𝗻𝘀 𝗳𝗼𝗿 𝟮𝟬𝟮𝟳"',
      'Bold Italic Sans emphasis: "𝘽𝙤𝙡𝙙 𝙄𝙩𝙖𝙡𝙞𝙘 𝙃𝙚𝙖𝙙𝙡𝙞𝙣𝙚"',
      'Bold + Strikethrough promo: "𝗕̶$̶𝟰̶𝟵̶ → 𝗕𝗼𝗹𝗱 $𝟮𝟵 𝗢𝗻𝗹𝘆"',
    ],
    faqs: [
      {
        question: 'How does a bold text generator copy and paste work without HTML?',
        answer: 'It swaps standard ASCII letters with official Mathematical Alphanumeric Unicode characters (like 𝗦, 𝐁, 𝘽) that platforms treat as regular text, so bold formatting survives pasting anywhere.',
      },
      {
        question: 'Does this bold text generator work on LinkedIn and Instagram?',
        answer: 'Yes. Bold Sans, Bold Serif, Italic Sans, and Bold Italic paste cleanly into LinkedIn posts, comments, headlines, Instagram bios, captions, X, Facebook, TikTok, and Discord.',
      },
      {
        question: 'Can I make only certain words bold instead of the whole sentence?',
        answer: 'Yes. Highlight any word or phrase in the input composer and click Bold, Italic, B+I, Underline, or Strike in the inline toolbar—or click Plain to reset it.',
      },
      {
        question: 'Is there an italic text generator included too?',
        answer: 'Yes. Switch to the Italic or Bold Italic tabs to generate Italic Sans, Italic Serif, Calligraphy Italic, Bold Italic Sans, Bold Italic Serif, and Bold Cursive Script.',
      },
      {
        question: 'Are bold Unicode fonts good for accessibility and SEO?',
        answer: 'Use Unicode bold sparingly for headlines or short accents—screen readers read mathematical symbols differently, so keep body paragraphs and website headings in regular text.',
      },
    ],
    privacyNote: 'Every text conversion, favorite style, and recent copy stays 100% inside your browser.',
    relatedToolSlugs: ['fancy-text-generator', 'linkedin-post-formatter', 'instagram-bio-maker', 'symbol-copy-and-paste'],
  },

  {
    slug: 'fancy-text-generator',
    name: 'Fancy Text Generator',
    shortDescription: 'Transform normal text into 16+ copy-ready Unicode serif, script, bold, and monospace styles.',
    category: 'text-formatting',
    categoryLabel: 'Text & Social Formatting',
    iconName: 'Type',
    mode: 'utility',
    popular: true,
    seoTitle: 'Fancy Text Generator – Unicode Stylish Fonts Copy & Paste',
    seoDescription:
      'Convert plain text into bold, italic, cursive, monospace, circled, and aesthetic Unicode styles you can paste into bios, posts, and usernames.',
    about: [
      'Because social platforms like Instagram, X, TikTok, and Discord strip HTML formatting, Unicode mathematical and typographic character blocks let you add genuine visual contrast to bios, headings, and display names.',
      'Type once to preview 16 distinct Unicode font transformations in real time and copy any style with a single click.',
    ],
    howToUseIntro: 'Generate and copy stylish Unicode typography in seconds.',
    steps: [
      'Type or paste your phrase into the input box at the top.',
      'Browse live previews across Bold Serif, Script, Fraktur, Double-Struck, Monospace, Small Caps, and Circled styles.',
      'Click Copy next to any style to place it on your clipboard.',
      'Paste directly into Instagram, X, LinkedIn, or gaming profiles.',
    ],
    features: [
      'Real-time Unicode mapping across 16 distinct typographic styles',
      'Clean character-by-character transformation preserving spaces and punctuation',
      'Optional decorative framing prefixes and dividers',
      'Instant one-click clipboard copy with zero server calls',
    ],
    useCases: [
      'Highlighting key phrases inside Instagram bios and Linktree titles',
      'Creating bold section headers inside Facebook or X posts',
      'Styling Discord channel names and gaming clan tags',
      'Adding Small Caps emphasis to plain-text newsletters',
    ],
    examples: [
      'Plain "ShareTara" → Bold Serif "𝐒𝐡𝐚𝐫𝐞𝐓𝐚𝐫𝐚"',
      'Plain "Create & Share" → Script "𝒞𝓇𝑒𝒶𝓉𝑒 & 𝒮𝒽𝒶𝓇𝑒"',
      'Plain "PRO EDITION" → Small Caps "ᴘʀᴏ ᴇᴅɪᴛɪᴏɴ"',
    ],
    faqs: [
      {
        question: 'Why do fancy fonts work inside Instagram and X?',
        answer: 'They aren’t CSS fonts—they are official Unicode characters from Mathematical Alphanumeric Symbols that platforms treat as plain text.',
      },
      {
        question: 'Is there an accessibility consideration with Unicode fancy text?',
        answer: 'Yes. Screen readers sometimes read mathematical Unicode symbols letter-by-letter, so reserve fancy text for short decorative accents rather than long paragraphs.',
      },
      {
        question: 'Do all styles support numbers as well as letters?',
        answer: 'Bold, Sans Bold, Monospace, Double-Struck, and Circled styles map digits 0–9 as well as A–Z.',
      },
      {
        question: 'Will fancy text work in Discord usernames?',
        answer: 'Yes, most Unicode styles work smoothly in Discord display names and server channel descriptions.',
      },
      {
        question: 'Is anything I type logged?',
        answer: 'No. Every character transformation runs locally in JavaScript.',
      },
    ],
    privacyNote: 'All Unicode text conversion happens locally in your browser.',
    relatedToolSlugs: ['bold-text-generator', 'instagram-bio-maker', 'linkedin-post-formatter', 'gaming-nickname-generator'],
  },

  {
    slug: 'instagram-bio-maker',
    name: 'Instagram Bio Maker',
    shortDescription: 'Compose 150-character Instagram bios with line breaks, symbols, and live mobile preview.',
    category: 'text-formatting',
    categoryLabel: 'Text & Social Formatting',
    iconName: 'UserCheck',
    mode: 'utility',
    seoTitle: 'Instagram Bio Maker – Live 150-Character Bio Builder & Preview',
    seoDescription:
      'Craft clean Instagram bios with exact 150-character counting, line-break preservation, Unicode styling, and live mobile profile preview.',
    about: [
      'Your Instagram bio only gives you 150 characters to tell visitors who you are, what you do, and why they should follow. Editing directly inside the app often collapses spacing or forces awkward guesswork.',
      'ShareTara’s Instagram Bio Maker pairs a live mobile profile mockup with exact character counting, starter templates for creators/businesses/students, and one-click symbol & Unicode accents.',
    ],
    howToUseIntro: 'Write, format, and preview your Instagram bio before pasting.',
    steps: [
      'Pick a niche starter template (Creator, Small Business, Photographer, Fitness, Minimalist) or write from scratch.',
      'Insert clean dividers, location pins, or Unicode font accents with one click.',
      'Watch the live 150-character meter and mobile profile card update in real time.',
      'Click Copy Bio to preserve exact line breaks for pasting into Instagram.',
    ],
    features: [
      'Real-time 150-character limit indicator and line counter',
      'Live mobile Instagram profile card preview (avatar placeholder, handle, bio, link)',
      '12 curated international bio templates across creative, retail, and personal niches',
      'Built-in Unicode style switcher and symbol inserter',
    ],
    useCases: [
      'Refreshing creator and small-business Instagram profiles',
      'Testing seasonal holiday promotions inside the 150-character cap',
      'Formatting centered or clean stacked multi-line bios',
      'Drafting TikTok or Threads bio variations',
    ],
    examples: [
      'Photographer bio with city, booking email cue, and camera icon',
      'Bakery storefront bio with opening hours and order link callout',
      'Minimalist 3-line founder bio using clean middot separators',
    ],
    faqs: [
      {
        question: 'Does ShareTara preserve line breaks when pasting into Instagram?',
        answer: 'Yes. The formatted bio copies with clean newline characters ready for Instagram’s Edit Profile field.',
      },
      {
        question: 'What is the maximum character limit for an Instagram bio?',
        answer: 'Instagram enforces a strict 150-character cap for the bio field, separate from your display name and link.',
      },
      {
        question: 'Do emojis count toward the 150-character limit?',
        answer: 'Yes, and some complex emojis count as 2 or more code units. Our counter tracks string length accurately.',
      },
      {
        question: 'Can I test how a centered bio looks?',
        answer: 'Yes. Toggle the Centered Spacing helper or preview your layout inside the live profile mockup.',
      },
      {
        question: 'Is my draft bio saved privately?',
        answer: 'Yes, drafts stay strictly on your own device.',
      },
    ],
    privacyNote: 'Your profile drafts remain strictly in browser memory.',
    relatedToolSlugs: ['bold-text-generator', 'fancy-text-generator', 'invisible-text-generator', 'instagram-story-maker'],
  },

  {
    slug: 'discord-timestamp-builder',
    name: 'Discord Timestamp Builder',
    shortDescription: 'Generate dynamic Discord <t:...> timestamps that auto-adjust to every member’s timezone.',
    category: 'text-formatting',
    categoryLabel: 'Text & Social Formatting',
    iconName: 'Clock',
    mode: 'utility',
    popular: true,
    seoTitle: 'Discord Timestamp Builder – Timezone-Aware <t:> Code Generator',
    seoDescription:
      'Create dynamic Discord timestamps that automatically convert to every user’s local timezone. Preview all 7 Discord styles and copy in one click.',
    about: [
      'Coordinating gaming raids, community town halls, or international livestreams across New York, London, Toronto, and Sydney gets messy fast when typing static timezones.',
      'Discord’s Unix timestamp syntax (<t:1797415200:F>) automatically renders in each reader’s local clock and language. Pick any date and time, preview all 7 official Discord formats live, and copy the exact tag.',
    ],
    howToUseIntro: 'Generate timezone-safe Discord timestamps in three steps.',
    steps: [
      'Select your target date and time using the native calendar & clock inputs (or click Now / +1 Hour / Tomorrow).',
      'Choose your local timezone reference or use your browser’s current timezone.',
      'Preview all 7 Discord display formats—Relative ("in 2 hours"), Short Time, Long Date, and Full Date.',
      'Click Copy on any format to paste straight into Discord chat or announcements.',
    ],
    features: [
      'All 7 official Discord format flags (:t, :T, :d, :D, :f, :F, :R)',
      'Live browser preview showing exact rendered output and Unix epoch integer',
      'Quick offset presets (+15m, +1h, +24h, Next Weekend)',
      'Instant one-click clipboard copy for individual tags or full event lines',
    ],
    useCases: [
      'Scheduling international esports tournaments and raid nights',
      'Announcing Twitch/YouTube livestream start times in Discord servers',
      'Setting unambiguous project or giveaway deadlines across US, EU, and AU timezones',
      'Showing live relative countdowns ("in 3 days") inside pinned rules',
    ],
    examples: [
      '<t:1798761600:F> → Friday, January 1, 2027 12:00 AM',
      '<t:1798761600:R> → in 16 days (updates live inside Discord)',
      '<t:1798761600:t> → 12:00 AM (user’s local clock)',
    ],
    faqs: [
      {
        question: 'Do Discord timestamps work on both mobile and desktop apps?',
        answer: 'Yes. Discord renders <t:unix:format> natively across iOS, Android, Windows, macOS, and web.',
      },
      {
        question: 'Does the countdown (:R) update automatically inside Discord?',
        answer: 'Yes. Relative timestamps dynamically tick from "in 2 hours" to "in 1 minute" to "2 minutes ago" without editing your message.',
      },
      {
        question: 'Can I use Discord timestamps inside embeds and bot messages?',
        answer: 'Yes. They work in regular messages, embed descriptions, field values, and forum posts.',
      },
      {
        question: 'What if I am scheduling in UTC or a different timezone?',
        answer: 'Switch the timezone selector to preview and convert from UTC, US Eastern, Pacific, UK, or Sydney time.',
      },
      {
        question: 'Is an internet connection required to compute Unix epochs?',
        answer: 'No. JavaScript Date calculations run instantaneously in your browser.',
      },
    ],
    privacyNote: 'All date and timezone calculations run locally in your browser.',
    relatedToolSlugs: ['gaming-nickname-generator', 'fancy-text-generator', 'x-post-formatter', 'qr-code-generator'],
  },

  {
    slug: 'linkedin-post-formatter',
    name: 'LinkedIn Post Formatter',
    shortDescription: 'Format scannable LinkedIn posts with bold/italic Unicode, hooks, and "See more" preview.',
    category: 'text-formatting',
    categoryLabel: 'Text & Social Formatting',
    iconName: 'Briefcase',
    mode: 'utility',
    seoTitle: 'LinkedIn Post Formatter – Bold Text & Feed Hook Preview',
    seoDescription:
      'Format LinkedIn posts with clean bold/italic Unicode emphasis, structured bullet points, and a live desktop/mobile "See more" fold preview.',
    about: [
      'LinkedIn collapses posts after roughly 210 characters on mobile and 3 lines on desktop. If your opening hook doesn’t land cleanly above the fold—or if your post reads like a wall of text—readers scroll right past.',
      'Select any word or headline in your draft to apply Bold, Italic, or Monospace Unicode formatting, insert clean bullet points, and inspect exactly where the "...see more" cutoff lands.',
    ],
    howToUseIntro: 'Write, style, and check your LinkedIn fold cutoff before publishing.',
    steps: [
      'Draft or paste your LinkedIn update into the editor.',
      'Highlight any phrase and click Bold, Italic, Bold Italic, or Bullet List to format it.',
      'Check the live LinkedIn feed card preview and the Above-the-Fold hook indicator.',
      'Verify your total count against LinkedIn’s 3,000-character limit and click Copy Post.',
    ],
    features: [
      'Selection-aware Bold, Italic, Bold Italic, and Underline/Strikethrough Unicode toolbar',
      'Live LinkedIn post preview showing desktop & mobile "...see more" truncation',
      'Clean numbered and bulleted list helpers plus spacing presets',
      '3,000-character counter and reading-time estimate',
    ],
    useCases: [
      'Product launch announcements and founder updates',
      'Scannable industry takeaways, hiring posts, and case studies',
      'Checking hook clarity before scheduling weekly posts',
      'Replacing messy markdown asterisks that LinkedIn doesn’t render',
    ],
    examples: [
      'Formatting a 2-line hook in Bold Sans so it pops above "...see more"',
      'Structuring 5 key takeaways with clean bullet spacing',
      'Highlighting a hiring role title inside an engineering team post',
    ],
    faqs: [
      {
        question: 'Does LinkedIn support Markdown (**bold**)?',
        answer: 'No. LinkedIn shows literal asterisks if you paste Markdown. Unicode characters are the reliable way to render bold and italic text.',
      },
      {
        question: 'Where does LinkedIn cut off posts with "...see more"?',
        answer: 'Typically around 140–210 characters or after the first 2–3 lines depending on screen width.',
      },
      {
        question: 'What is the maximum length of a LinkedIn post?',
        answer: 'Standard LinkedIn posts allow up to 3,000 characters.',
      },
      {
        question: 'Should I put bold Unicode on my entire post?',
        answer: 'Best practice is to emphasize only short headings or key phrases so the post remains accessible and easy to read.',
      },
      {
        question: 'Are my unpublished LinkedIn drafts sent anywhere?',
        answer: 'Never. Drafts remain locally inside your browser.',
      },
    ],
    privacyNote: 'Your LinkedIn drafts are processed strictly inside your browser.',
    relatedToolSlugs: ['x-post-formatter', 'fancy-text-generator', 'email-signature-generator', 'text-difference-checker'],
  },

  {
    slug: 'x-post-formatter',
    name: 'X Post Formatter',
    shortDescription: 'Draft X (Twitter) posts and multi-tweet threads with live 280-char splitting and styling.',
    category: 'text-formatting',
    categoryLabel: 'Text & Social Formatting',
    iconName: 'MessageSquareQuote',
    mode: 'utility',
    seoTitle: 'X Post Formatter – Thread Splitter & 280-Character Counter',
    seoDescription:
      'Format X (Twitter) posts and automatically split long drafts into numbered 280-character thread posts with Unicode bolding and URL length awareness.',
    about: [
      'Turn long-form ideas into crisp, well-paced X posts or multi-part threads without manually counting characters or breaking sentences mid-thought.',
      'Apply selective Unicode bold/italic emphasis, toggle automatic thread numbering (1/5, 2/5), account for X’s 23-character t.co link rule, and copy each post individually.',
    ],
    howToUseIntro: 'Draft single posts or split full essays into clean X threads.',
    steps: [
      'Type or paste your draft into the composer.',
      'Switch between Single Post (280 chars) and Auto-Thread Splitter mode.',
      'Highlight phrases to apply Bold or Italic Unicode emphasis.',
      'Copy individual numbered thread cards one by one for clean posting.',
    ],
    features: [
      'Accurate 280-character counter with 23-char URL normalization',
      'Smart sentence/word-boundary Thread Splitter with customizable (1/N) numbering',
      'Inline Bold, Italic, and Monospace selection styling',
      'Live X post card preview in light or dark appearance',
    ],
    useCases: [
      'Breaking product changelogs into crisp 4-part threads',
      'Drafting conference live-tweet notes ahead of time',
      'Polishing announcements to fit cleanly within 280 characters',
      'Formatting technical snippets with monospace Unicode',
    ],
    examples: [
      'Splitting a 750-character launch story into 3 balanced thread posts',
      'Formatting a concise 240-character feature announcement with a link',
      'Adding bold header hooks to each thread card',
    ],
    faqs: [
      {
        question: 'How does X count links toward the 280-character limit?',
        answer: 'Every URL (regardless of original length) counts as 23 characters on X due to automatic t.co wrapping. Our counter models this accurately.',
      },
      {
        question: 'Can I disable the automatic 1/N thread numbers?',
        answer: 'Yes. Toggle thread numbering on or off anytime.',
      },
      {
        question: 'Does the splitter cut words in half?',
        answer: 'No. It splits cleanly on paragraph, sentence, or space boundaries.',
      },
      {
        question: 'Can I save thread drafts locally?',
        answer: 'Yes. Your latest draft stays in local browser storage automatically.',
      },
      {
        question: 'Is an X account login required?',
        answer: 'No. Draft offline and paste when you are ready to publish.',
      },
    ],
    privacyNote: 'Drafts and thread splits run 100% locally in your browser.',
    relatedToolSlugs: ['linkedin-post-formatter', 'fancy-text-generator', 'duplicate-line-remover', 'discord-timestamp-builder'],
  },

  {
    slug: 'invisible-text-generator',
    name: 'Invisible Text Generator',
    shortDescription: 'Copy zero-width spaces, Braille blanks, and invisible characters for bios and formatting.',
    category: 'text-formatting',
    categoryLabel: 'Text & Social Formatting',
    iconName: 'EyeOff',
    mode: 'utility',
    seoTitle: 'Invisible Text Generator – Blank Space Copy & Paste',
    seoDescription:
      'Generate and copy invisible Unicode characters (Hangul Filler, Braille Pattern Blank, Zero-Width Space) for blank messages, bios, and spacing.',
    about: [
      'Standard spacebars often get trimmed by messaging apps, social bios, and gaming profile fields. Invisible Unicode characters allow clean vertical line breaks in Instagram captions, blank Discord nicknames, or custom alignment spacing.',
      'Choose the exact invisible character type compatible with your target app, generate anywhere from 1 to 50 characters, test it inside our interactive verifier box, and copy with one tap.',
    ],
    howToUseIntro: 'Copy verified invisible Unicode characters in two clicks.',
    steps: [
      'Select a character type: Hangul Filler (U+3164), Braille Pattern Blank (U+2800), or Zero-Width Space (U+200B).',
      'Click Quick Copy (1x) or choose a custom repeat count.',
      'Paste into the built-in Test Box to verify your device renders it as clean blank space.',
    ],
    features: [
      'Four distinct Unicode blank/invisible characters with exact hex codepoints',
      'Custom length generator (1 to 100 characters)',
      'Interactive paste-test sandbox showing exact character count',
      'Clear compatibility notes for Instagram, Discord, WhatsApp, and games',
    ],
    useCases: [
      'Adding clean blank paragraph breaks inside Instagram captions',
      'Creating minimal blank display names in supported games or chat rooms',
      'Centering or indenting lines in plain-text social bios',
      'Testing whitespace edge cases in web forms (for developers)',
    ],
    examples: [
      'Braille Pattern Blank (⠀) for clean vertical spacing in Instagram bios',
      'Hangul Filler (ㅤ) for blank chat messages or minimalist profile names',
      'Zero-Width Space (​) for invisible word-break hints in long URLs',
    ],
    faqs: [
      {
        question: 'Which invisible character works best for Instagram line breaks?',
        answer: 'Braille Pattern Blank (U+2800) is the most reliable character for preserving empty lines in Instagram captions and bios.',
      },
      {
        question: 'What is the difference between U+200B and U+3164?',
        answer: 'U+200B (Zero-Width Space) takes zero horizontal width, while U+3164 (Hangul Filler) occupies visible blank width like a space.',
      },
      {
        question: 'Why does a site say "cannot be empty" on one character but accept another?',
        answer: 'Different platforms filter different whitespace ranges. Having 4 Unicode options lets you pick the one your target app accepts.',
      },
      {
        question: 'Can developers use this to test form validation?',
        answer: 'Yes. QA engineers use invisible Unicode characters to test trim() and sanitization logic.',
      },
      {
        question: 'Is this tool safe?',
        answer: 'Yes. It only copies standard Unicode characters directly from your browser.',
      },
    ],
    privacyNote: 'Runs entirely in browser memory with zero network transmission.',
    relatedToolSlugs: ['instagram-bio-maker', 'symbol-copy-and-paste', 'fancy-text-generator', 'text-difference-checker'],
  },

  {
    slug: 'symbol-copy-and-paste',
    name: 'Symbol Copy and Paste',
    shortDescription: 'Browse and copy arrows, stars, currency, math, checkmarks, and aesthetic dividers.',
    category: 'text-formatting',
    categoryLabel: 'Text & Social Formatting',
    iconName: 'Asterisk',
    mode: 'utility',
    seoTitle: 'Symbol Copy and Paste – Arrows, Stars, Checkmarks & Dividers',
    seoDescription:
      'One-click copy for hundreds of Unicode symbols including arrows, stars, math operators, currencies (£ € $), checkmarks, and text dividers.',
    about: [
      'Stop hunting through character maps for clean arrows, British Pound (£) or Euro (€) signs, em-dashes (—), stars (★), or crisp checkmarks (✓).',
      'Filter across 8 clean symbol categories, search by name, inspect Unicode codepoints, and copy single symbols or compose custom symbol strings in seconds.',
    ],
    howToUseIntro: 'Find and copy clean Unicode symbols without memorizing Alt codes.',
    steps: [
      'Filter by category: Stars & Sparkles, Arrows, Checkmarks & UI, Currency, Math, Punctuation, Music & Weather, or Dividers.',
      'Or type a keyword like "arrow", "pound", "dash", or "star" to filter instantly.',
      'Click any symbol card to copy it straight to your clipboard.',
    ],
    features: [
      '200+ curated Unicode symbols organized into 8 practical categories',
      'Includes international currency (£ € ¥ CAD AUD), typography (— – • § © ® ™), and math symbols',
      'Copyable aesthetic line dividers for plain-text emails and bios',
      'Multi-symbol scratchpad tray for combining characters',
    ],
    useCases: [
      'Copying em-dashes, trademarks, and currency symbols into web copy',
      'Adding clean checkmarks (✓) and arrows (→) to Notion docs and resumes',
      'Decorating plain-text newsletters with subtle borders',
      'Inserting math and degree (°C / °F) symbols into reports',
    ],
    examples: [
      'Typography: — (em dash), • (bullet), ™ (trademark), © (copyright)',
      'Arrows: → ↗ ↘ ↓ ↔ ↺ ➔',
      'UI & Status: ✓ ✔ ✕ ★ ☆ ⚑ ⌘',
    ],
    faqs: [
      {
        question: 'Do these symbols require special fonts to display?',
        answer: 'No. Every symbol is drawn from standard Unicode blocks supported across macOS, Windows, iOS, Android, and Linux.',
      },
      {
        question: 'Can I copy full text dividers for emails or bios?',
        answer: 'Yes. Switch to the Dividers tab to copy clean horizontal lines and star separators.',
      },
      {
        question: 'Is the symbol catalog searchable?',
        answer: 'Yes. Type any descriptive term to narrow down matching symbols immediately.',
      },
      {
        question: 'Can I see the HTML entity or Unicode hex code?',
        answer: 'Yes. Hovering or selecting a symbol displays its U+XXXX codepoint.',
      },
      {
        question: 'Are my copied symbols tracked?',
        answer: 'No. Clipboard actions stay strictly on your device.',
      },
    ],
    privacyNote: 'All symbol browsing and clipboard writes happen locally on your device.',
    relatedToolSlugs: ['emoji-explorer', 'fancy-text-generator', 'invisible-text-generator', 'instagram-bio-maker'],
  },

  {
    slug: 'random-birthday-generator',
    name: 'Random Birthday Generator',
    shortDescription: 'Generate realistic random birthdates, ages, zodiac signs, and weekday facts.',
    category: 'generators-fun',
    categoryLabel: 'Generators & Interactive Games',
    iconName: 'CalendarDays',
    mode: 'utility',
    seoTitle: 'Random Birthday Generator – Custom Age Range & Character Dates',
    seoDescription:
      'Generate random birthdates with custom year ranges, exact ages, birth day of the week, and zodiac signs for fiction writing, games, and testing.',
    about: [
      'Whether you are fleshing out character sheets for a novel or tabletop RPG, seeding realistic mock user profiles for software QA, or running classroom math/calendar activities, our Random Birthday Generator produces accurate dates including leap-year validation.',
      'Filter by minimum/maximum age or year range, generate up to 25 profiles at once, and export clean CSV or JSON.',
    ],
    howToUseIntro: 'Generate single or batch birthdates with full calendar metadata.',
    steps: [
      'Set your preferred Min Year and Max Year (or choose an age preset like Kids, Young Adults, Seniors).',
      'Pick how many birthdays to generate (1 to 25).',
      'Click Generate Birthdays to view ISO dates, US/UK formats, current age, day of week, and zodiac sign.',
      'Copy individual rows or export the full batch as JSON/CSV.',
    ],
    features: [
      'True calendar-aware random generation handling 28/29/30/31-day months accurately',
      'Displays US (MM/DD/YYYY), UK/AU/CA (DD/MM/YYYY), and ISO (YYYY-MM-DD) formats side by side',
      'Calculates exact age, birth weekday (e.g. "Born on a Thursday"), and zodiac sign',
      'Batch generation up to 25 entries with one-click JSON/CSV copy',
    ],
    useCases: [
      'Fiction writers and RPG Game Masters building believable NPC timelines',
      'QA engineers generating test user datasets with accurate ages',
      'Probability and calendar math lessons in classrooms',
      'Creative writing prompts and character bios',
    ],
    examples: [
      'October 14, 1994 · Age 32 · Born on a Friday · Libra',
      'February 29, 2004 (Leap Year) · Age 22 · Born on a Sunday · Pisces',
      '10 batch character birthdates copied as clean JSON',
    ],
    faqs: [
      {
        question: 'Does the generator support February 29 leap-year birthdays?',
        answer: 'Yes. February 29 is only generated when the randomly selected year is an actual Gregorian leap year.',
      },
      {
        question: 'Can I format dates in UK/Australian DD/MM/YYYY order?',
        answer: 'Yes. Each result displays both US and international DD/MM/YYYY formats alongside ISO 8601.',
      },
      {
        question: 'How is the age calculated?',
        answer: 'Age is computed accurately against today’s local date, accounting for whether this year’s birthday has passed.',
      },
      {
        question: 'Can I generate birthdays for characters born in the 1800s or future sci-fi eras?',
        answer: 'Yes. Type any custom start and end year from 1800 to 2150.',
      },
      {
        question: 'Is any generated test data stored on a server?',
        answer: 'No. Everything is generated randomly inside your browser.',
      },
    ],
    privacyNote: 'All random birthdates are generated locally via browser JavaScript.',
    relatedToolSlugs: ['gaming-nickname-generator', 'random-object-generator', 'height-comparison-chart', 'word-puzzle-games'],
  },

  {
    slug: 'height-comparison-chart',
    name: 'Height Comparison Chart',
    shortDescription: 'Compare up to 6 people or characters side-by-side in cm and feet/inches with PNG export.',
    category: 'generators-fun',
    categoryLabel: 'Generators & Interactive Games',
    iconName: 'Ruler',
    mode: 'utility',
    popular: true,
    seoTitle: 'Height Comparison Chart – Visual cm & Feet/Inches Tool',
    seoDescription:
      'Compare heights visually side-by-side in feet/inches and centimeters. Add up to 6 people or fictional characters and download as PNG.',
    about: [
      'Visualize exact height differences between friends, family members, couples, sports teammates, or fictional characters on a precision-scaled ruler grid.',
      'Enter measurements in either centimeters (cm) or feet and inches (ft/in)—both convert automatically—customize silhouette colors and labels, and export the comparison chart as a crisp PNG image.',
    ],
    howToUseIntro: 'Add people and compare scaled silhouettes in real time.',
    steps: [
      'Add or edit up to 6 entries with custom names, colors, and silhouette styles.',
      'Enter height in cm or toggle to ft/in—conversions sync automatically.',
      'Compare everyone against the dynamic horizontal measurement grid.',
      'Click Download Chart PNG to save and share the visual comparison.',
    ],
    features: [
      'Real-time dual-unit sync between metric (cm) and imperial (ft & in)',
      'Supports up to 6 custom silhouettes with color coding and height deltas',
      'Clean scaled background ruler grid automatically fitting the tallest entry',
      'One-click high-resolution PNG export rendered locally via Canvas',
    ],
    useCases: [
      'Couples and friend groups comparing exact visual height differences',
      'Novelists, illustrators, and comic artists keeping character scales consistent',
      'Tracking kids’ annual growth spurts side by side',
      'Comparing celebrity, athlete, or historical figure statures',
    ],
    examples: [
      'Comparing 5\'4" (163 cm) beside 6\'2" (188 cm) with an exact 25 cm delta readout',
      'Squad of 4 novel characters scaled cleanly on a 210 cm ruler',
      'Exported PNG height chart shared in a Discord art server',
    ],
    faqs: [
      {
        question: 'Can I switch between centimeters and feet/inches?',
        answer: 'Yes. Toggle the unit mode anytime and both cm and ft/in values update on every silhouette.',
      },
      {
        question: 'What is the height range supported?',
        answer: 'Any height from 50 cm (1\'8") up to 280 cm (9\'2") scales cleanly on the chart.',
      },
      {
        question: 'Can I compare fictional characters or pets?',
        answer: 'Yes. Name each silhouette anything you like and assign distinct colors.',
      },
      {
        question: 'How do I save the comparison image?',
        answer: 'Click Download Chart PNG to render the ruler grid and scaled figures locally onto a crisp PNG.',
      },
      {
        question: 'Are my entries saved anywhere online?',
        answer: 'No. All heights and names stay strictly in your browser.',
      },
    ],
    privacyNote: 'All chart calculations and PNG rendering execute locally in your browser.',
    relatedToolSlugs: ['random-birthday-generator', 'gaming-nickname-generator', 'photo-collage-maker', 'qr-code-generator'],
  },

  {
    slug: 'gaming-nickname-generator',
    name: 'Gaming Nickname Generator',
    shortDescription: 'Generate unique gamertags, clan names, and stylish Unicode handles by theme.',
    category: 'generators-fun',
    categoryLabel: 'Generators & Interactive Games',
    iconName: 'Gamepad2',
    mode: 'utility',
    seoTitle: 'Gaming Nickname Generator – Cool Gamertags & Clan Names',
    seoDescription:
      'Generate original gaming nicknames, esports handles, cozy tags, and fantasy names with optional numbers, underscores, and Unicode styling.',
    about: [
      'Tired of seeing "Username Already Taken" on Steam, Xbox, PlayStation, Riot, or Discord? Our Gaming Nickname Generator blends curated vocabulary across 5 distinct gaming vibes to craft memorable, pronounceable tags.',
      'Choose your style (Competitive Esports, Sci-Fi & Cyber, Dark Fantasy, Cozy & Casual, Retro Arcade), enter an optional base word or favorite number, and copy clean handles in one tap.',
    ],
    howToUseIntro: 'Roll fresh gamertag ideas tailored to your favorite genre.',
    steps: [
      'Pick a style preset such as Competitive, Sci-Fi, Fantasy, Cozy, or Retro.',
      'Optionally type a seed word (like your name or main hero) to weave into results.',
      'Toggle formatting options: CamelCase, Underscores, Suffix Numbers, or Clean Plain.',
      'Click Generate Batch and tap any handle to copy or bookmark it to your Favorites list.',
    ],
    features: [
      '5 curated genre lexicons with thousands of crisp combinations',
      'Optional personal keyword/seed injection and max-length filter (e.g. 12 or 16 chars)',
      'Instant availability-friendly formatting options (underscores, leetspeak, clean)',
      'Session Favorites tray to shortlist your top 5 picks',
    ],
    useCases: [
      'Creating fresh Steam, Valorant, Fortnite, or Xbox Live gamertags',
      'Naming Twitch channels, Discord servers, or esports clans',
      'Generating RPG character names for DnD or MMO campaigns',
      'Finding short 8–12 character handles without random gibberish',
    ],
    examples: [
      'Competitive: ApexValkyrie, StrafeZero, CobaltDrift',
      'Cozy: MossyTeacup, VelvetBirch, CloudPuffin',
      'Sci-Fi: OrbitalPulse, IonVector_09, NovaCipher',
    ],
    faqs: [
      {
        question: 'Can I limit nickname length for games with a 12- or 16-character cap?',
        answer: 'Yes. Set the max length slider to 12, 16, or 20 characters so every result fits your platform.',
      },
      {
        question: 'Can I include my own name or favorite word?',
        answer: 'Yes. Type your word into the Seed Word box and the generator pairs it with matching prefixes or suffixes.',
      },
      {
        question: 'Can I make the generated nickname look stylish with Unicode?',
        answer: 'Yes. Click any result to send it directly to our Fancy Text Generator or copy it plain.',
      },
      {
        question: 'Does this check live Steam or Xbox availability?',
        answer: 'No. Because ShareTara makes zero external API calls, you can shortlist several favorites locally and paste your top picks into your game client.',
      },
      {
        question: 'Are my shortlisted favorites saved?',
        answer: 'Yes, saved locally inside your browser session.',
      },
    ],
    privacyNote: 'Nickname generation and favorites run completely offline in your browser.',
    relatedToolSlugs: ['fancy-text-generator', 'discord-timestamp-builder', 'random-object-generator', 'word-puzzle-games'],
  },

  {
    slug: 'random-object-generator',
    name: 'Random Object Generator',
    shortDescription: 'Roll random everyday objects, animals, places, and drawing prompts for games & art.',
    category: 'generators-fun',
    categoryLabel: 'Generators & Interactive Games',
    iconName: 'Dices',
    mode: 'utility',
    seoTitle: 'Random Object Generator – Drawing Prompts, Pictionary & Story Ideas',
    seoDescription:
      'Generate random physical objects, household items, nature scenes, and creative prompts for sketching, Pictionary, improv, and classroom games.',
    about: [
      'Beat blank-page paralysis or run effortless party games like Pictionary, Charades, and improv storytelling with our categorized Random Object Generator.',
      'Filter across Household Items, Nature & Outdoors, Food & Kitchen, Tech & Tools, Fantasy & Adventure, or All Categories, and roll 1 to 12 distinct objects with zero repeats per roll.',
    ],
    howToUseIntro: 'Roll instant visual prompts for sketching, writing, or party games.',
    steps: [
      'Select a category filter or keep All Categories active.',
      'Choose how many objects to draw per roll (1, 3, 6, or 12).',
      'Click Roll Objects and optionally lock items you want to keep while re-rolling the rest.',
    ],
    features: [
      '200+ concrete, visually distinct objects categorized for art and games',
      'Lock-and-reroll feature for combining 3 objects into a story or illustration prompt',
      'No-repeat shuffle guarantee within each draw',
      'Includes quick creative challenge prompts ("Sketch in 60 seconds", "Write a 3-sentence scene")',
    ],
    useCases: [
      'Daily 5-minute sketching warmups and still-life challenges',
      'Family Pictionary, Charades, and classroom vocabulary games',
      'Improv comedy and creative writing mashup exercises',
      '3D modeling and game-jam prop brainstorming',
    ],
    examples: [
      '3-Object Story Mashup: "Brass Compass + Wet Umbrella + Croissant"',
      'Household Pictionary Draw: "Toaster", "Garden Hose", "Alarm Clock"',
      'Art Warmup: "Glass Terrarium" with 60-second challenge prompt',
    ],
    faqs: [
      {
        question: 'Can I keep one object and re-roll the others?',
        answer: 'Yes. Click the Lock icon on any generated card before rolling again.',
      },
      {
        question: 'Is the vocabulary kid-friendly for schools and family game nights?',
        answer: 'Yes. Every item is clean, concrete, and suitable for classrooms and all-ages parties.',
      },
      {
        question: 'Can I export or copy a list of 12 objects for a game?',
        answer: 'Yes. Click Copy List to copy all rolled items to your clipboard.',
      },
      {
        question: 'Do the same items repeat on every click?',
        answer: 'The generator uses a Fisher-Yates shuffle to prevent duplicates within each batch.',
      },
      {
        question: 'Does this work offline?',
        answer: 'Yes, the entire object library is bundled locally.',
      },
    ],
    privacyNote: 'Runs 100% locally in your browser with no external calls.',
    relatedToolSlugs: ['word-puzzle-games', 'digital-coloring-book', 'teacher-worksheet-studio', 'random-birthday-generator'],
  },

  {
    slug: 'word-puzzle-games',
    name: 'Word Puzzle Games',
    shortDescription: 'Play Word Scramble, 5-Letter Word Guess, and Word Search puzzles right in your browser.',
    category: 'generators-fun',
    categoryLabel: 'Generators & Interactive Games',
    iconName: 'Puzzle',
    mode: 'utility',
    popular: true,
    seoTitle: 'Word Puzzle Games – Free Word Guess, Scramble & Word Search',
    seoDescription:
      'Play three classic English word puzzles in your browser: 5-Letter Word Guess, Timed Word Scramble, and Interactive Word Search. Streaks saved locally.',
    about: [
      'Take a focused mental break with three crisp, ad-free English word games built right into ShareTara: a 6-try 5-Letter Word Guess game, a fast Word Scramble challenge with hints, and an interactive click-to-highlight Word Search grid.',
      'Play with full keyboard or touch input, track your personal win streaks locally, and switch difficulty or themes anytime.',
    ],
    howToUseIntro: 'Pick a game mode and start playing immediately—no account needed.',
    steps: [
      'Switch between tabs: 5-Letter Word Guess, Word Scramble, or Word Search.',
      'In Word Guess, type 5-letter English words using your physical keyboard or on-screen keys.',
      'In Word Scramble, unscramble the letters before revealing a hint or skipping.',
      'In Word Search, click start and end letters (or tap cells) to find every hidden themed word.',
    ],
    features: [
      'Three complete playable word games in one responsive workspace',
      'Physical keyboard + touch-friendly on-screen keyboard support',
      'Colorblind-safe indicators alongside text feedback',
      'Local browser win-streak and best-score tracking (never uploaded)',
    ],
    useCases: [
      'Quick coffee-break brain training for adults and commuters',
      'Classroom vocabulary warmups on interactive whiteboards or tablets',
      'Family word challenges during travel or holiday downtime',
      'Building spelling fluency for English learners',
    ],
    examples: [
      '5-Letter Word Guess: solving "CRISP" in 4 guesses with green/amber/slate hints',
      'Word Scramble: unscrambling "T R E N W I" into "WINTER"',
      'Word Search: finding 8 seasonal words across a 10x10 letter grid',
    ],
    faqs: [
      {
        question: 'Are the word lists suitable for international English speakers?',
        answer: 'Yes. Puzzles use clean everyday English vocabulary without obscure abbreviations.',
      },
      {
        question: 'Can I play more than one 5-letter puzzle per day?',
        answer: 'Yes. Click New Puzzle anytime for unlimited fresh rounds.',
      },
      {
        question: 'Where are my game streaks saved?',
        answer: 'Streaks and scores are saved locally inside your browser’s localStorage.',
      },
      {
        question: 'Does Word Guess support physical computer keyboards?',
        answer: 'Yes. Just type letters, Backspace, and Enter directly on desktop.',
      },
      {
        question: 'Is there any tracking or ad bloat?',
        answer: 'None. The games run cleanly inside your browser.',
      },
    ],
    privacyNote: 'Game state and personal streaks are stored strictly in your browser’s localStorage.',
    relatedToolSlugs: ['typing-speed-test', 'digital-coloring-book', 'teacher-worksheet-studio', 'random-object-generator'],
  },

  {
    slug: 'digital-coloring-book',
    name: 'Digital Coloring Book',
    shortDescription: 'Color crisp line-art pages using tap-to-fill bucket, brushes, undo, and PNG download.',
    category: 'generators-fun',
    categoryLabel: 'Generators & Interactive Games',
    iconName: 'Palette',
    mode: 'utility',
    recentlyAdded: true,
    seoTitle: 'Digital Coloring Book – Interactive Tap-to-Fill Canvas Studio',
    seoDescription:
      'Color festive trees, mandalas, spring florals, pumpkins, and animals right in your browser with flood-fill bucket, brush tools, undo, and PNG download.',
    about: [
      'Relax on a tablet, laptop, or phone with crisp vector-crisp coloring pages rendered onto an interactive HTML5 Canvas. Unlike basic sticker apps, ShareTara features a real pixel flood-fill paint bucket alongside a smooth freehand brush and eraser.',
      'Choose from 6 original line-art themes—Christmas Tree & Gifts, Spring Tulips, Cozy Pumpkin, Geometric Star Mandala, Sailboat Horizon, and Friendly Owl—undo mistakes anytime, and save your artwork as a PNG or PDF.',
    ],
    howToUseIntro: 'Pick a coloring page, select a palette swatch, and tap to fill.',
    steps: [
      'Choose one of 6 original line-art pages from the Page selector.',
      'Pick a color from the curated palettes or choose any custom hex color.',
      'Use Bucket Fill to color enclosed shapes in one tap, or switch to Brush for shading and details.',
      'Click Undo anytime, then Export PNG to print or share your finished artwork.',
    ],
    features: [
      'True scanline Canvas flood-fill algorithm for crisp one-tap region coloring',
      'Smooth variable-width freehand Brush and Eraser modes',
      '6 original crisp black-line coloring templates locked cleanly above fills',
      'Multi-step Undo history, Clear Page reset, and high-res PNG export',
    ],
    useCases: [
      'Screen-friendly quiet creative play for kids on tablets',
      'Mindful adult stress-relief coloring breaks',
      'Coloring custom holiday artwork to drop into greeting cards',
      'Testing color palettes visually before printing physical pages',
    ],
    examples: [
      'Coloring a Geometric Star Mandala in Indigo, Violet, and Gold',
      'Kids filling the Cozy Pumpkin and Friendly Owl pages on an iPad',
      'Exporting a colored Christmas Tree illustration as a PNG keepsake',
    ],
    faqs: [
      {
        question: 'Does tapping inside a shape fill the whole section cleanly?',
        answer: 'Yes. The flood-fill engine detects the crisp dark outlines and fills the enclosed region immediately.',
      },
      {
        question: 'Can I switch to freehand drawing to add patterns or signatures?',
        answer: 'Yes. Toggle from Bucket Fill to Brush and choose your brush thickness.',
      },
      {
        question: 'Does this work with touchscreens and styluses?',
        answer: 'Yes. Pointer events handle finger taps, Apple Pencil/stylus strokes, and desktop mouse clicks smoothly.',
      },
      {
        question: 'Can I save my colored artwork?',
        answer: 'Yes. Click Download PNG to save your finished coloring page directly to your device.',
      },
      {
        question: 'Can I import my colored artwork into a ShareTara greeting card?',
        answer: 'Yes. Download the PNG and upload it inside any ShareTara Card Maker via the Photo tab.',
      },
    ],
    privacyNote: 'All canvas drawing and exports happen locally inside your browser.',
    relatedToolSlugs: ['teacher-worksheet-studio', 'word-puzzle-games', 'easter-card-maker', 'christmas-card-maker'],
  },

  {
    slug: 'teacher-worksheet-studio',
    name: 'Teacher Worksheet Studio',
    shortDescription: 'Generate printable math, spelling, word-scramble, and handwriting worksheets in PDF.',
    category: 'education-productivity',
    categoryLabel: 'Education & Productivity',
    iconName: 'BookOpenCheck',
    mode: 'utility',
    recentlyAdded: true,
    seoTitle: 'Teacher Worksheet Studio – Printable Math & Literacy PDF Generator',
    seoDescription:
      'Create custom printable classroom worksheets for addition, subtraction, multiplication, spelling practice, and word scrambles. Download clean PDFs with answer keys.',
    about: [
      'Built for elementary teachers, homeschool parents, and tutors across the US, UK, Canada, Australia, and New Zealand, Teacher Worksheet Studio generates clean, printer-friendly worksheets in seconds.',
      'Customize the worksheet title, student name/date header, problem count, difficulty level, or custom weekly spelling words—and toggle an optional Answer Key page before downloading a crisp PDF.',
    ],
    howToUseIntro: 'Generate a custom printable PDF worksheet and answer key in four steps.',
    steps: [
      'Select a Worksheet Type: Arithmetic Drill, Multiplication Grid, Custom Spelling Practice, or Vocabulary Scramble.',
      'Customize the header title, school/class subtitle, difficulty range, and number of questions.',
      'Preview the live A4/Letter sheet layout right on screen.',
      'Click Download Worksheet PDF (with optional Answer Key page) or Print Directly.',
    ],
    features: [
      '4 practical classroom worksheet generators with randomized fresh problem sets',
      'Custom weekly spelling word list input supporting any English spelling list',
      'Clean black-and-white ink-saving layout with Name & Date header',
      'One-click PDF export via jsPDF with optional Page 2 Answer Key',
    ],
    useCases: [
      'Morning math warmups and timed multiplication fluency drills',
      'Weekly personalized spelling practice sheets for K–6 students',
      'Homeschooling packets and holiday-break review sheets',
      'Substitute teacher quick-print activity backups',
    ],
    examples: [
      '20 randomized 2-digit addition & subtraction problems with Answer Key',
      '10-word custom weekly spelling tracing & practice sheet',
      'Vocabulary scramble worksheet built from science or geography terms',
    ],
    faqs: [
      {
        question: 'Can I enter my own class spelling words?',
        answer: 'Yes. Select Custom Spelling or Vocabulary Scramble and paste up to 15 words separated by commas or new lines.',
      },
      {
        question: 'Does the PDF include an answer key for quick grading?',
        answer: 'Yes. Keep "Include Answer Key (Page 2)" checked to append a clean answer sheet automatically.',
      },
      {
        question: 'Are the worksheets ink-friendly for school printers?',
        answer: 'Yes. Worksheets use crisp black typography on pure white backgrounds with zero heavy color fills.',
      },
      {
        question: 'Can I generate a new set of math problems for a second group?',
        answer: 'Yes. Click Regenerate Problems to create a brand-new randomized set instantly.',
      },
      {
        question: 'Is student or class data uploaded anywhere?',
        answer: 'No. Everything generates locally inside your browser.',
      },
    ],
    privacyNote: 'All worksheets and PDFs are compiled locally in your browser; no student data is transmitted.',
    relatedToolSlugs: ['word-puzzle-games', 'digital-coloring-book', 'qr-code-generator', 'typing-speed-test'],
  },

  {
    slug: 'email-signature-generator',
    name: 'Email Signature Generator',
    shortDescription: 'Build clean HTML email signatures for Gmail, Outlook, and Apple Mail with live preview.',
    category: 'education-productivity',
    categoryLabel: 'Education & Productivity',
    iconName: 'MailCheck',
    mode: 'utility',
    seoTitle: 'Email Signature Generator – Free Gmail, Outlook & Apple Mail HTML',
    seoDescription:
      'Create a professional, mobile-friendly HTML email signature with 3 layout styles, brand colors, links, and one-click Rich Copy or HTML export.',
    about: [
      'Ensure every client email ends with a crisp, dependable signature that won’t break inside Gmail, Outlook, or Apple Mail.',
      'Fill in your name, title, company, phone, website, and optional social links, pick from Classic Horizontal, Compact Minimal, or Accent Sidebar styles, and copy either the formatted Rich Signature (to paste straight into Gmail/Outlook settings) or clean table-based HTML code.',
    ],
    howToUseIntro: 'Create and install a cross-client email signature in two minutes.',
    steps: [
      'Enter your contact details (Name, Role, Company, Email, Phone, Website, LinkedIn/X).',
      'Pick a signature layout style and customize your accent brand color.',
      'Preview the signature in both light and dark email backgrounds.',
      'Click Copy Signature (for Gmail/Apple Mail) or Copy HTML Source.',
    ],
    features: [
      '3 table-based layouts engineered for Gmail, Outlook, and Apple Mail compatibility',
      'Optional local avatar/logo image embedding or clean initials emblem',
      'One-click Rich HTML clipboard copy (no raw code fiddling required for Gmail)',
      'Raw HTML source viewer & copy for custom mail clients',
    ],
    useCases: [
      'Freelancers and consultants polishing client correspondence',
      'Small teams creating consistent company-wide email footers',
      'Job seekers adding LinkedIn and portfolio links cleanly',
      'Holiday notice additions (e.g. "Closed Dec 25–26")',
    ],
    examples: [
      'Clean two-column signature with indigo brand bar, phone, and website',
      'Compact 3-line signature ideal for mobile replies',
      'Executive signature including LinkedIn and booking link',
    ],
    faqs: [
      {
        question: 'How do I paste this into Gmail?',
        answer: 'Click Copy Visual Signature, open Gmail Settings → General → Signature, and press Ctrl+V / Cmd+V inside the signature box.',
      },
      {
        question: 'Why does the HTML use tables instead of flexbox?',
        answer: 'Email clients like Microsoft Outlook ignore modern CSS flexbox and grid. Inline-styled HTML tables render reliably everywhere.',
      },
      {
        question: 'Can I leave optional fields like phone or company blank?',
        answer: 'Yes. Any empty field is automatically omitted from the layout with zero awkward dividers.',
      },
      {
        question: 'Can I preview how it looks in dark-mode email apps?',
        answer: 'Yes. Toggle the preview background between crisp white and dark slate.',
      },
      {
        question: 'Is my contact information saved on a server?',
        answer: 'No. Everything stays strictly inside your browser.',
      },
    ],
    privacyNote: 'Contact details and generated HTML remain strictly inside your browser.',
    relatedToolSlugs: ['linkedin-post-formatter', 'qr-code-generator', 'thank-you-card-maker', 'text-difference-checker'],
  },

  {
    slug: 'qr-code-generator',
    name: 'QR Code Generator',
    shortDescription: 'Generate custom-colored QR codes for URLs, WiFi, vCards, and text with PNG/SVG export.',
    category: 'education-productivity',
    categoryLabel: 'Education & Productivity',
    iconName: 'QrCode',
    mode: 'utility',
    popular: true,
    seoTitle: 'QR Code Generator – Custom PNG & SVG QR Codes (URL, WiFi, vCard)',
    seoDescription:
      'Create scannable static QR codes for websites, WiFi networks, vCard contacts, and plain text. Customize colors, error correction, and export PNG or SVG.',
    about: [
      'Generate crisp, permanent, static QR codes with zero tracking redirects and zero expiration dates. Because ShareTara encodes your data directly inside your browser, your QR codes will keep working forever.',
      'Switch between Website URL, WiFi Guest Login, Contact vCard, Email, or Plain Text modes, tune foreground/background colors and error correction levels, and download sharp PNG or infinitely scalable SVG files.',
    ],
    howToUseIntro: 'Encode any URL, WiFi network, or contact card into a scannable QR code.',
    steps: [
      'Pick a content mode: Website URL, WiFi Network, vCard Contact, or Plain Text.',
      'Enter your details (for WiFi: Network Name, Password, and WPA/WEP security).',
      'Customize foreground/background colors (keep strong contrast for fast scanning) and Error Correction.',
      'Download as high-res PNG or vector SVG.',
    ],
    features: [
      '4 dedicated payload builders: URL, WiFi auto-join, vCard contact, and Plain Text',
      'True vector SVG and crisp PNG export using client-side qrcode encoding',
      'Error correction level selector (L, M, Q, H) and margin control',
      'Zero dynamic link shorteners—100% permanent static QR codes',
    ],
    useCases: [
      'Printable guest WiFi cards for homes, Airbnbs, and cafés',
      'Wedding RSVP or event map QR codes added onto ShareTara invitations',
      'Business cards and conference posters linking to portfolios',
      'Packaging insert links to manuals or thank-you pages',
    ],
    examples: [
      'Guest WiFi QR code encoding WIFI:T:WPA;S:StudioGuest;P:Welcome2027;;',
      'Deep indigo SVG QR code for a printed wedding details card',
      'vCard QR code sharing name, phone, email, and company instantly',
    ],
    faqs: [
      {
        question: 'Will these QR codes ever expire?',
        answer: 'Never. Static QR codes encode your exact text or URL directly in the squares with no intermediary redirect service.',
      },
      {
        question: 'Which format should I download for print posters?',
        answer: 'Download SVG for graphic designers and print shops (scales to any size without pixelation) or PNG for everyday documents.',
      },
      {
        question: 'Why should foreground color stay darker than background?',
        answer: 'Phone cameras expect high contrast with dark modules on a light background; low-contrast inverted colors can fail to scan.',
      },
      {
        question: 'Is my WiFi password sent to ShareTara?',
        answer: 'No. Your WiFi SSID and password are encoded exclusively inside your browser.',
      },
      {
        question: 'Can I put a generated QR code on a ShareTara card?',
        answer: 'Yes. Download the PNG and upload it into any ShareTara Card or Poster Maker.',
      },
    ],
    privacyNote: 'All QR encoding runs 100% locally; passwords, vCards, and URLs never leave your device.',
    relatedToolSlugs: ['wedding-invitation-maker', 'holiday-poster-maker', 'email-signature-generator', 'image-resizer-compressor'],
  },

  {
    slug: 'text-difference-checker',
    name: 'Text Difference Checker',
    shortDescription: 'Compare two texts or code snippets side-by-side and highlight additions & removals.',
    category: 'text-formatting',
    categoryLabel: 'Text & Social Formatting',
    iconName: 'GitCompareArrows',
    mode: 'utility',
    seoTitle: 'Text Difference Checker – Side-by-Side & Unified Diff Tool',
    seoDescription:
      'Compare two versions of text, contracts, JSON, or essays locally in your browser. Highlight exact word or line changes with zero server uploads.',
    about: [
      'Spot subtle wording edits between contract drafts, compare two JSON configs, or verify revisions in an essay without pasting sensitive text into remote servers.',
      'Our Text Difference Checker highlights exact added, removed, and unchanged segments in real time with options to toggle line vs. word diffing, ignore whitespace, or ignore letter case.',
    ],
    howToUseIntro: 'Paste original and modified text to inspect every change immediately.',
    steps: [
      'Paste your Original text in the left panel and Modified text in the right panel.',
      'Choose Line Diff, Word Diff, or Character Diff mode.',
      'Optionally enable Ignore Case or Trim Whitespace.',
      'Review color-and-icon marked additions (+), deletions (-), and summary line counts.',
    ],
    features: [
      'Real-time diff engine powered locally in browser TypeScript',
      'Word-level, Line-level, and Character-level comparison modes',
      'Ignore-whitespace and case-insensitive toggle options',
      'Clear added/removed summary counts and Swap Panels button',
    ],
    useCases: [
      'Checking copy edits between draft v1 and v2 of articles or emails',
      'Reviewing changes in legal terms, privacy policies, or agreements',
      'Debugging differences between two JSON or environment config files',
      'Comparing translation updates across international teams',
    ],
    examples: [
      'Highlighting a single changed date or clause inside a 400-word agreement',
      'Comparing two YAML/JSON payloads in Line Diff mode',
      'Checking proofread corrections on a newsletter draft',
    ],
    faqs: [
      {
        question: 'Is it safe to paste confidential contracts or code here?',
        answer: 'Yes. All text comparison runs strictly in your local browser memory and is never sent to any server.',
      },
      {
        question: 'When should I use Word Diff vs. Line Diff?',
        answer: 'Use Word Diff for prose, essays, and emails; use Line Diff for code, CSV lists, or JSON.',
      },
      {
        question: 'Are differences indicated by more than just color?',
        answer: 'Yes. Additions and removals use explicit + / - prefixes and strike-through styling for color-blind accessibility.',
      },
      {
        question: 'Can I swap the left and right inputs quickly?',
        answer: 'Yes. Click Swap Texts in the toolbar.',
      },
      {
        question: 'Is there a character cap?',
        answer: 'It smoothly compares tens of thousands of characters right in your browser.',
      },
    ],
    privacyNote: 'Zero text is transmitted over the network; comparisons execute locally.',
    relatedToolSlugs: ['duplicate-line-remover', 'linkedin-post-formatter', 'x-post-formatter', 'invisible-text-generator'],
  },

  {
    slug: 'duplicate-line-remover',
    name: 'Duplicate Line Remover',
    shortDescription: 'Remove duplicate lines, trim whitespace, sort alphabetically, and clean lists instantly.',
    category: 'text-formatting',
    categoryLabel: 'Text & Social Formatting',
    iconName: 'ListFilter',
    mode: 'utility',
    seoTitle: 'Duplicate Line Remover – Deduplicate, Sort & Clean Lists Online',
    seoDescription:
      'Remove duplicate lines from lists, keywords, or logs in your browser. Includes A-Z sorting, empty-line removal, and whitespace trimming.',
    about: [
      'Clean up messy keyword exports, guest invitation lists, CSV columns, or server log lines in a single click—without opening a heavy spreadsheet.',
      'Preserve first-seen order or sort alphabetically (A–Z / Z–A), ignore case differences, strip blank lines, trim trailing spaces, and inspect exact original vs. unique counts.',
    ],
    howToUseIntro: 'Paste any list to deduplicate, trim, and sort locally.',
    steps: [
      'Paste your multi-line text or list into the input area.',
      'Toggle options: Case-Insensitive Match, Trim Whitespace, Remove Empty Lines, and Sort Order.',
      'Click Clean & Deduplicate (or watch live counts) and copy the cleaned output.',
    ],
    features: [
      'Instant deduplication preserving original order or sorting A–Z / Z–A',
      'Trim leading/trailing spaces and strip blank lines automatically',
      'Live tabular statistics: Total Lines, Unique Lines, Duplicates Removed',
      'One-click Copy Output or Download as .txt file',
    ],
    useCases: [
      'Deduplicating wedding or holiday card mailing address lists',
      'Cleaning SEO keyword lists and hashtag collections',
      'Removing repeated entries from log exports or email lists',
      'Alphabetizing student rosters or inventory SKUs',
    ],
    examples: [
      'Turning 150 raw guest lines into 118 unique sorted names',
      'Stripping blank lines and case duplicates from tag lists',
      'Downloading cleaned lines as a plain .txt file',
    ],
    faqs: [
      {
        question: 'Does it keep the original order of lines?',
        answer: 'Yes. By default "Keep Original Order" retains the first occurrence of each line unless you choose A–Z or Z–A sorting.',
      },
      {
        question: 'How does Case-Insensitive mode handle "Apple" and "apple"?',
        answer: 'It treats them as duplicates and keeps whichever appeared first.',
      },
      {
        question: 'Can I download the cleaned list as a text file?',
        answer: 'Yes. Click Download .TXT to save locally.',
      },
      {
        question: 'Does this handle thousands of lines smoothly?',
        answer: 'Yes. JavaScript Set-based deduplication processes 50,000+ lines in milliseconds.',
      },
      {
        question: 'Are my email or guest lists uploaded anywhere?',
        answer: 'Never. Everything stays inside your local browser tab.',
      },
    ],
    privacyNote: 'All list processing runs in local browser memory with zero uploads.',
    relatedToolSlugs: ['text-difference-checker', 'x-post-formatter', 'invisible-text-generator', 'teacher-worksheet-studio'],
  },

  {
    slug: 'typing-speed-test',
    name: 'Typing Speed Test',
    shortDescription: 'Measure real-time WPM, raw speed, and accuracy across 15s, 30s, 60s, and quote modes.',
    category: 'education-productivity',
    categoryLabel: 'Education & Productivity',
    iconName: 'Keyboard',
    mode: 'utility',
    popular: true,
    seoTitle: 'Typing Speed Test – Real-Time WPM & Accuracy Practice',
    seoDescription:
      'Test your typing speed in Words Per Minute (WPM) and accuracy with 15s, 30s, 60s, and literary quote modes. Personal best saved locally.',
    about: [
      'Sharpen keyboard speed and accuracy with a distraction-free, responsive typing test built for laptops, mechanical keyboards, and tablets.',
      'Pick 15-second sprints, 30-second checks, or 60-second endurance tests across Everyday English, Tech & Code Terms, or Famous Literature passages—complete with live tabular WPM readouts, accuracy tracking, and local personal-best history.',
    ],
    howToUseIntro: 'Start typing the highlighted text—your timer begins on the first keystroke.',
    steps: [
      'Choose a duration (15s, 30s, or 60s) and passage category (Standard English, Tech & Productivity, or Literary).',
      'Click the text area and start typing—the countdown starts automatically on your first key.',
      'Watch real-time WPM, accuracy percentage, and character highlights.',
      'Review your final WPM, error count, and personal best when time ends, then hit Restart for a fresh passage.',
    ],
    features: [
      'Live WPM, accuracy %, and countdown with tabular monospace alignment',
      '3 passage categories (Everyday English, Tech/SaaS, Classic Quotes) with randomized prompts',
      'Per-character green/crimson visual feedback with clean cursor tracking',
      'Local Personal Best WPM history saved per duration mode',
    ],
    useCases: [
      'Benchmarking a new laptop or mechanical keyboard',
      'Daily 60-second typing warmups for writers, coders, and students',
      'Classroom keyboarding practice without ads or distractions',
      'Tracking WPM accuracy gains over weeks',
    ],
    examples: [
      '30-second Everyday English sprint: 78 WPM · 97.4% accuracy',
      '60-second Tech & Code passage practicing punctuation and CamelCase',
      '15-second warm-up beating your local Personal Best',
    ],
    faqs: [
      {
        question: 'How is WPM (Words Per Minute) calculated?',
        answer: 'Standard net WPM divides correctly typed characters by 5 (standard word length) and divides by elapsed minutes.',
      },
      {
        question: 'Does backspacing to fix a typo hurt my score?',
        answer: 'Fixing a typo restores your net WPM accuracy, though total keystrokes are reflected in raw speed.',
      },
      {
        question: 'Where is my Personal Best WPM stored?',
        answer: 'Locally inside your browser’s localStorage.',
      },
      {
        question: 'Can I practice punctuation and capital letters?',
        answer: 'Yes. Select Literary Quotes or Tech & Productivity passages for realistic capitalization and punctuation.',
      },
      {
        question: 'Does the timer start before I begin typing?',
        answer: 'No. The timer waits patiently until your very first keystroke.',
      },
    ],
    privacyNote: 'Typing results and personal bests are stored strictly in your browser.',
    relatedToolSlugs: ['word-puzzle-games', 'teacher-worksheet-studio', 'text-difference-checker', 'duplicate-line-remover'],
  },
];
