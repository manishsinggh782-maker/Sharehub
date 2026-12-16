export type ToolCategoryId =
  | 'festival-cards'
  | 'invitations-events'
  | 'social-design'
  | 'image-tools'
  | 'text-formatting'
  | 'generators-fun'
  | 'education-productivity';

export interface ToolFAQ {
  question: string;
  answer: string;
}

export interface ToolDefinition {
  slug: string;
  name: string;
  shortDescription: string;
  category: ToolCategoryId;
  categoryLabel: string;
  iconName: string;
  mode: 'studio' | 'collage' | 'image-editor' | 'utility';
  presetWidth?: number;
  presetHeight?: number;
  defaultTemplateCategory?: string;
  popular?: boolean;
  recentlyAdded?: boolean;
  seoTitle: string;
  seoDescription: string;
  about: string[];
  howToUseIntro: string;
  steps: string[];
  features: string[];
  useCases: string[];
  examples: string[];
  faqs: ToolFAQ[];
  privacyNote: string;
  relatedToolSlugs: string[];
}

export const TOOL_CATEGORIES: { id: ToolCategoryId; label: string; description: string }[] = [
  {
    id: 'festival-cards',
    label: 'Festival & Holiday Cards',
    description: 'International greeting cards for Christmas, New Year, Boxing Day, Thanksgiving, Halloween, Easter, and family days.',
  },
  {
    id: 'invitations-events',
    label: 'Invitations & Celebrations',
    description: 'Birthday cards, wedding suites, baby showers, anniversaries, party invites, thank you cards, and gift tags.',
  },
  {
    id: 'social-design',
    label: 'Social Media & Print',
    description: 'Instagram stories, Facebook covers, Pinterest pins, YouTube thumbnails, holiday posters, and wide banners.',
  },
  {
    id: 'image-tools',
    label: 'Image Editing Tools',
    description: 'Photo collages, client-side resizing, cropping, format conversion, and local image compression.',
  },
  {
    id: 'text-formatting',
    label: 'Text & Social Formatting',
    description: 'Fancy Unicode fonts, LinkedIn & X post formatters, Instagram bios, Discord timestamps, diff checks, and line tools.',
  },
  {
    id: 'generators-fun',
    label: 'Generators & Interactive Games',
    description: 'Random birthday and object generators, height comparison charts, gaming nicknames, word puzzles, and coloring pages.',
  },
  {
    id: 'education-productivity',
    label: 'Education & Productivity',
    description: 'Printable teacher worksheets, HTML email signatures, QR codes, and real-time typing speed tests.',
  },
];

function makeStudioTool(
  slug: string,
  name: string,
  shortDescription: string,
  category: ToolCategoryId,
  categoryLabel: string,
  iconName: string,
  presetWidth: number,
  presetHeight: number,
  defaultTemplateCategory: string,
  opts: {
    popular?: boolean;
    recentlyAdded?: boolean;
    seoTitle: string;
    seoDescription: string;
    about: string[];
    howToUseIntro: string;
    steps: string[];
    features: string[];
    useCases: string[];
    examples: string[];
    faqs: ToolFAQ[];
    relatedToolSlugs: string[];
  }
): ToolDefinition {
  return {
    slug,
    name,
    shortDescription,
    category,
    categoryLabel,
    iconName,
    mode: 'studio',
    presetWidth,
    presetHeight,
    defaultTemplateCategory,
    privacyNote:
      'Every photo you import, every greeting you type, and every exported PNG, JPG, PDF, or GIF is processed 100% locally inside your web browser. ShareTara never uploads your family photos or card projects to external servers.',
    ...opts,
  };
}

export const DESIGN_TOOLS: ToolDefinition[] = [
  makeStudioTool(
    'christmas-card-maker',
    'Christmas Card Maker',
    'Design personalized Christmas photo cards and winter greetings with 40 editable templates.',
    'festival-cards',
    'Festival & Holiday Cards',
    'TreePine',
    1200,
    1600,
    'Christmas',
    {
      popular: true,
      seoTitle: 'Christmas Card Maker – Free Printable & Digital Holiday Cards',
      seoDescription:
        'Create custom Christmas greeting cards with your family photos, festive typography, and 40 editable templates. Download PNG, JPG, or PDF privately.',
      about: [
        'ShareTara’s Christmas Card Maker gives families across the United States, Canada, the UK, Ireland, Australia, New Zealand, Germany, and France an effortless way to craft print-ready and digital holiday greetings.',
        'Choose from 40 curated Christmas layouts spanning Nordic minimalism, classic crimson velvet, evergreen gold, and modern photo-spotlight frames. Every text block, border, snowflake motif, and photo slot can be repositioned or customized right in your browser.',
      ],
      howToUseIntro: 'Build a print-ready 5x7 portrait or digital Christmas card in under three minutes.',
      steps: [
        'Open the Templates tab inside the studio and pick any of the 40 Christmas layouts.',
        'Switch to the Photo tab to upload a family portrait from your device without leaving your browser.',
        'Use the Info and Wishes tabs to insert a pre-written holiday greeting or edit the headline and signature.',
        'Adjust typography, snowflake stickers, background gradients, or border ornaments in the Design tab.',
        'Export as high-resolution PNG, JPG, print-ready PDF, or animated snow-sparkle GIF.',
      ],
      features: [
        '40 multi-layer editable Christmas templates with photo frames and typographic presets',
        'Local drag-and-drop photo upload with warm, cool, vintage, and B&W filters',
        'Custom serif, script, and geometric fonts with letter-spacing and shadow controls',
        'Instant PNG, JPG, PDF, and animated GIF export with zero watermarks',
      ],
      useCases: [
        'Annual family holiday photo cards for mailing or email newsletters',
        'Digital Christmas greetings sent via WhatsApp, iMessage, or family group chats',
        'Small business year-end thank-you cards for international clients',
        'Printable holiday table place cards and folded greetings',
      ],
      examples: [
        'Classic evergreen & gold family portrait card reading "Warm Holiday Wishes from the Miller Family"',
        'Sunny Australian summer Christmas photo card with coastal blue palette',
        'Minimalist cream and berry typographic card for corporate holiday notes',
      ],
      faqs: [
        {
          question: 'Are my family Christmas photos uploaded to a server?',
          answer: 'No. Your photos stay strictly in your browser memory and local storage. Nothing is transmitted to any external server.',
        },
        {
          question: 'What print size do the Christmas card templates use?',
          answer: 'Default portrait cards are built at 1200 x 1600 px (3:4 ratio) and export cleanly to PDF or high-DPI PNG for home printing or print shops.',
        },
        {
          question: 'Can I customize the card text in French or German?',
          answer: 'Yes. All text layers support full UTF-8 characters including accents and umlauts for Joyeux Noël or Frohe Weihnachten.',
        },
        {
          question: 'Can I save my Christmas card draft and finish it later?',
          answer: 'Yes. Use the Drafts tab to save your project locally in your browser or export an editable JSON file to move between devices.',
        },
        {
          question: 'Are there any watermarks on downloaded Christmas cards?',
          answer: 'No. Every export format—PNG, JPG, PDF, and GIF—is completely free of watermarks.',
        },
      ],
      relatedToolSlugs: ['christmas-gift-tag-maker', 'new-year-card-maker', 'boxing-day-card-maker', 'photo-collage-maker'],
    }
  ),

  makeStudioTool(
    'new-year-card-maker',
    'New Year Card Maker',
    'Create celebratory New Year cards, countdown invites, and 2027 greeting graphics.',
    'festival-cards',
    'Festival & Holiday Cards',
    'Sparkles',
    1200,
    1600,
    'New Year',
    {
      popular: true,
      seoTitle: 'New Year Card Maker – Custom 2027 Celebration Cards',
      seoDescription:
        'Design New Year’s Eve invitations and Happy New Year greeting cards with 25 editable templates. Download PNG, PDF, or animated GIF locally.',
      about: [
        'Welcome the coming year with crisp, celebratory greeting cards and New Year’s Eve party invitations designed for international audiences.',
        'Whether you are hosting a Hogmanay gathering in Edinburgh, a harbor fireworks watch party in Sydney, or sending client appreciation cards in Toronto or New York, our 25 New Year layouts give you instant editorial polish.',
      ],
      howToUseIntro: 'Customize a champagne-gold or midnight-indigo New Year card in four quick steps.',
      steps: [
        'Browse the 25 New Year layouts in the Templates tab and click one to load its layers.',
        'Edit the year, headline, and personal message inside the Info or Wishes panel.',
        'Upload a favorite year-in-review photo or layer celebratory stickers and geometric crests.',
        'Download as PNG, JPG, PDF, or an animated sparkle GIF ready for messaging apps.',
      ],
      features: [
        '25 New Year templates spanning obsidian gold, alabaster, and cobalt palettes',
        'Year-in-review photo frames with crop zoom and color filters',
        'Animated Surprise overlay and GIF export for digital countdown wishes',
        'Saveable local drafts and reusable JSON project files',
      ],
      useCases: [
        'New Year’s Eve dinner and midnight toast invitations',
        'Year-in-review family recap cards for friends abroad',
        'January company kickoff and client welcome announcements',
        'Social media Happy New Year countdown graphics',
      ],
      examples: [
        'Midnight navy and gold typography card with "Cheers to 2027"',
        'Photo-spotlight card featuring a year-end family collage snapshot',
        'Clean ivory editorial card wishing partners a prosperous Q1',
      ],
      faqs: [
        {
          question: 'Can I turn a New Year card into a party invitation?',
          answer: 'Yes. Every text field is editable so you can replace the greeting body with your party address, start time, and dress code.',
        },
        {
          question: 'Does the editor support animated New Year GIF downloads?',
          answer: 'Yes. Open the Export menu and select Download Animated GIF to render a multi-frame celebration animation directly in your browser.',
        },
        {
          question: 'Can I change the canvas dimensions for Instagram or WhatsApp?',
          answer: 'Yes. Inside the Design tab you can switch presets or type custom pixel width and height at any time.',
        },
        {
          question: 'Are the fonts free for personal and small business cards?',
          answer: 'Yes. All bundled typography pairings are open-licensed web fonts ready for personal and commercial greetings.',
        },
        {
          question: 'How do I share the template with someone else?',
          answer: 'Use the QR Code generator or Export Project JSON inside the editor to hand off an editable file.',
        },
      ],
      relatedToolSlugs: ['christmas-card-maker', 'party-invitation-maker', 'instagram-story-maker', 'boxing-day-card-maker'],
    }
  ),

  makeStudioTool(
    'boxing-day-card-maker',
    'Boxing Day Card Maker',
    'Craft UK, Canadian, Australian & New Zealand Boxing Day greetings and winter sports invites.',
    'festival-cards',
    'Festival & Holiday Cards',
    'Gift',
    1200,
    1600,
    'Boxing Day',
    {
      recentlyAdded: true,
      seoTitle: 'Boxing Day Card Maker – UK, Canada, Australia & NZ Cards',
      seoDescription:
        'Create custom Boxing Day cards, December 26 family gathering invites, and retail graphics with 15 editable templates.',
      about: [
        'Built specifically for communities across the United Kingdom, Canada, Australia, New Zealand, and Ireland (St. Stephen’s Day), our Boxing Day Card Maker celebrates the relaxed warmth of December 26.',
        'From cozy British racing-green fireplace themes to bright coastal Australian summer palettes, each of the 15 templates can be tailored for family visits, sporting watch parties, or post-Christmas retail greetings.',
      ],
      howToUseIntro: 'Design a December 26 greeting or open-house invite in seconds.',
      steps: [
        'Select one of 15 Boxing Day templates tailored to winter or southern-hemisphere summer themes.',
        'Update the headline for Boxing Day or St. Stephen’s Day and customize your message.',
        'Drop in a holiday photo or choose a seasonal ribbon or gift sticker.',
        'Download your finished card as PNG, JPG, or printable PDF.',
      ],
      features: [
        '15 dedicated Boxing Day layouts reflecting UK, Canadian, and ANZ seasonal traditions',
        'Editable regional titles including St. Stephen’s Day for Ireland',
        'Local photo frames, custom border styles, and stripe/snow background patterns',
        'Instant print-ready PDF and social-ready PNG downloads',
      ],
      useCases: [
        'Open-house invitations for December 26 leftovers and afternoon tea',
        'Cricket Test or Premier League Boxing Day watch-party flyers',
        'Boutique retail Boxing Day sale announcements',
        'Warm post-Christmas thank-you notes for hosts',
      ],
      examples: [
        'British racing-green double-bordered card for an afternoon Boxing Day buffet',
        'Coastal blue Australian Boxing Day BBQ and cricket watch-party invite',
        'Clean slate-indigo thank-you greeting sent on December 26',
      ],
      faqs: [
        {
          question: 'Why does ShareTara include a dedicated Boxing Day studio?',
          answer: 'Boxing Day is a major public holiday in the UK, Canada, Australia, and New Zealand, yet most US-centric card sites overlook it.',
        },
        {
          question: 'Can I adapt these cards for St. Stephen’s Day in Ireland?',
          answer: 'Yes. Simply click any headline layer and type "Happy St. Stephen’s Day" to customize the greeting.',
        },
        {
          question: 'Can small shops use this for Boxing Day sale banners?',
          answer: 'Yes. You can resize the canvas to wide banner dimensions or use our Holiday Banner Maker for horizontal headers.',
        },
        {
          question: 'Does it work offline after the page loads?',
          answer: 'All canvas editing, font rendering, and exports run locally in your browser without server round-trips.',
        },
        {
          question: 'Can I add a QR code to my Boxing Day party invite?',
          answer: 'Yes. Generate a QR code in the Surprise or Share tab or using our dedicated QR Code Generator tool and place it onto your card.',
        },
      ],
      relatedToolSlugs: ['christmas-card-maker', 'holiday-banner-maker', 'new-year-card-maker', 'thank-you-card-maker'],
    }
  ),

  makeStudioTool(
    'birthday-card-maker',
    'Birthday Card Maker',
    'Build personalized milestone birthday cards with 30 editable photo and typography layouts.',
    'invitations-events',
    'Invitations & Celebrations',
    'Cake',
    1200,
    1600,
    'Birthday',
    {
      popular: true,
      seoTitle: 'Birthday Card Maker – Free Photo & Custom Birthday Cards',
      seoDescription:
        'Design custom Happy Birthday cards with photos, playful stickers, and 30 editable templates. Download PNG, JPG, PDF, or animated GIF.',
      about: [
        'Skip generic store-bought racks and build a thoughtful birthday card tailored to the exact person you are celebrating—from 1st birthdays and 21st milestones to 60th dinner tributes.',
        'Explore 30 editable birthday card designs ranging from vibrant confetti pops to refined editorial monochrome portraits, complete with drag-and-drop photo slots and handwritten signature fonts.',
      ],
      howToUseIntro: 'Personalize a memorable birthday card from any phone or laptop.',
      steps: [
        'Pick one of 30 birthday layouts in the Templates panel.',
        'Add the recipient’s name, age milestone, or a warm birthday wish.',
        'Upload a favorite shared photo and fine-tune zoom, crop, and border radius.',
        'Export as PNG for instant texting, PDF for printing, or GIF for animated confetti.',
      ],
      features: [
        '30 original birthday templates covering kids, teens, adults, and milestone years',
        'Custom photo frames with rounded corners, shadows, and color filters',
        'Curated birthday wish library you can insert with a single click',
        'Multi-layer undo/redo, rotation, alignment snapping, and local drafts',
      ],
      useCases: [
        'Last-minute digital birthday cards sent via text, email, or Slack',
        'Printable folded 5x7 cards paired with a birthday gift',
        'Team celebration cards signed with multiple colleague names',
        'Milestone 30th, 40th, 50th, and 80th tribute photo cards',
      ],
      examples: [
        'Indigo confetti birthday card featuring a candid group photo',
        'Charcoal & gold 40th birthday editorial keepsake',
        'Soft blush minimalist card with handwritten Caveat signature',
      ],
      faqs: [
        {
          question: 'Can I put multiple photos on a birthday card?',
          answer: 'Yes. Upload as many local images as you want from the Photo tab and arrange, resize, or layer them freely on the canvas.',
        },
        {
          question: 'What if I don’t know what to write inside the card?',
          answer: 'Open the Wishes tab to browse curated birthday messages and click any wish to insert it directly onto your card.',
        },
        {
          question: 'Is the Birthday Card Maker easy to use on an iPhone or Android?',
          answer: 'Yes. The editor includes touch-friendly drag handles, mobile toolbar controls, and full-screen preview mode.',
        },
        {
          question: 'Can I print the birthday card at home?',
          answer: 'Yes. Download the PDF export and print on cardstock or standard letter/A4 paper.',
        },
        {
          question: 'Are my uploaded birthday photos stored anywhere online?',
          answer: 'Never. All image processing happens strictly inside your local browser.',
        },
      ],
      relatedToolSlugs: ['party-invitation-maker', 'photo-collage-maker', 'thank-you-card-maker', 'fancy-text-generator'],
    }
  ),

  makeStudioTool(
    'valentines-card-maker',
    'Valentine’s Card Maker',
    'Create romantic Valentine’s Day cards and love notes with 20 customizable templates.',
    'festival-cards',
    'Festival & Holiday Cards',
    'Heart',
    1200,
    1600,
    "Valentine's Day",
    {
      seoTitle: 'Valentine’s Card Maker – Romantic Custom Cards & Notes',
      seoDescription:
        'Create personalized Valentine’s Day cards with 20 editable templates, script fonts, and photo frames. Private browser-based downloads.',
      about: [
        'Celebrate Valentine’s Day and Galentine’s Day with 20 modern and classic card templates built for partners, spouses, and close friends.',
        'Pair editorial serif headlines with romantic script signatures, delicate borders, and couple photos—all formatted cleanly for printing or private digital sharing.',
      ],
      howToUseIntro: 'Craft a bespoke February 14 card in minutes.',
      steps: [
        'Choose from 20 Valentine’s Day templates in rose parchment, wine velvet, or linen crimson.',
        'Click any text block to personalize your partner’s name and love note.',
        'Insert a couple’s photo in the Photo tab or add heart and bouquet stickers.',
        'Export as high-res PNG, PDF, or animated GIF.',
      ],
      features: [
        '20 editable Valentine’s templates with romantic typography pairings',
        'Photo frame layers with subtle borders and warm vintage filters',
        'Pre-written romantic and friendship wishes ready to customize',
        'Zero account required and completely private photo handling',
      ],
      useCases: [
        'Printable February 14 greeting cards to pair with flowers',
        'Long-distance digital Valentine cards for partners abroad',
        'Galentine’s brunch invitations and appreciation notes',
        'Custom anniversary keepsake notes',
      ],
      examples: [
        'Wine-velvet ornate card reading "Every ordinary day feels richer with you"',
        'Linen & crimson photo card framing a favorite travel snapshot',
        'Minimalist typographic love note with Dancing Script signature',
      ],
      faqs: [
        {
          question: 'Can I remove the default text and write a poem?',
          answer: 'Yes. Double-click or select any text layer to write multi-line poetry with custom line height and alignment.',
        },
        {
          question: 'Can I make a Galentine’s Day card for friends?',
          answer: 'Yes. All headlines and palettes are editable—swap deep wine for pastel blush or violet in the Design tab.',
        },
        {
          question: 'Does this work for long-distance sharing?',
          answer: 'Yes. Export a crisp PNG or animated GIF to send privately over chat or email.',
        },
        {
          question: 'Can I duplicate layers or add heart shapes?',
          answer: 'Yes. Use the Design tab to insert heart shapes, adjust opacity, and layer elements.',
        },
        {
          question: 'Do you store or view the personal photos I upload?',
          answer: 'No. Everything stays exclusively on your own device.',
        },
      ],
      relatedToolSlugs: ['anniversary-card-maker', 'wedding-invitation-maker', 'greeting-card-maker', 'photo-collage-maker'],
    }
  ),

  makeStudioTool(
    'thanksgiving-card-maker',
    'Thanksgiving Card Maker',
    'Design warm autumn gratitude cards for US and Canadian Thanksgiving celebrations.',
    'festival-cards',
    'Festival & Holiday Cards',
    'Leaf',
    1200,
    1600,
    'Thanksgiving',
    {
      seoTitle: 'Thanksgiving Card Maker – US & Canadian Autumn Cards',
      seoDescription:
        'Create custom Thanksgiving dinner invites and gratitude cards with 20 autumn templates. Free PNG & PDF exports in your browser.',
      about: [
        'Designed for both Canadian Thanksgiving (second Monday in October) and US Thanksgiving (fourth Thursday in November), our Thanksgiving Card Maker helps you share genuine gratitude with family, neighbors, and colleagues.',
        'Customize 20 rich harvest templates featuring amber, forest moss, and oatmeal palettes, autumn leaf motifs, and space for dinner times or heartfelt notes.',
      ],
      howToUseIntro: 'Create an autumn gratitude card or dinner invitation effortlessly.',
      steps: [
        'Select a template from the 20 Thanksgiving designs.',
        'Personalize the greeting for October (Canada) or November (USA) gatherings.',
        'Add a family harvest photo or choose a curated gratitude message from the Wishes tab.',
        'Export as PDF for dinner table menus/cards or PNG for digital invites.',
      ],
      features: [
        '20 autumn-inspired editable layouts with warm typography',
        'Curated gratitude wishes suitable for family, friends, or clients',
        'Custom borders, harvest accents, and photo frame support',
        'Fast local PNG, JPG, and PDF downloads',
      ],
      useCases: [
        'Thanksgiving dinner table place cards and host thank-you notes',
        'Family potluck invitations with time and dish details',
        'Client appreciation cards during Q4 harvest season',
        'Long-distance gratitude notes for relatives',
      ],
      examples: [
        'Oatmeal & rust double-framed Thanksgiving dinner invitation',
        'Harvest amber photo card featuring an autumn family portrait',
        'Forest moss gratitude note for business clients',
      ],
      faqs: [
        {
          question: 'Does ShareTara support both Canadian and US Thanksgiving?',
          answer: 'Yes. Both dates are tracked accurately in our Festival Studio, and all card text is completely customizable.',
        },
        {
          question: 'Can I turn a card into a Thanksgiving dinner menu?',
          answer: 'Yes. Add extra text layers from the Design tab to list appetizers, mains, and desserts.',
        },
        {
          question: 'Can I print multiple cards cleanly?',
          answer: 'Yes. Export a high-resolution PDF or PNG and print from your desktop or mobile printer.',
        },
        {
          question: 'Can I change the background colors?',
          answer: 'Yes. Use the Design tab to set any solid color, custom gradient angle, or subtle pattern.',
        },
        {
          question: 'Is signup required to download?',
          answer: 'No. ShareTara never gates downloads behind accounts or paywalls.',
        },
      ],
      relatedToolSlugs: ['thank-you-card-maker', 'party-invitation-maker', 'holiday-poster-maker', 'christmas-card-maker'],
    }
  ),

  makeStudioTool(
    'halloween-card-maker',
    'Halloween Card Maker',
    'Create spooky party invites and October 31 cards with 20 Halloween templates.',
    'festival-cards',
    'Festival & Holiday Cards',
    'Ghost',
    1200,
    1600,
    'Halloween',
    {
      seoTitle: 'Halloween Card Maker – Spooky Party Invites & Cards',
      seoDescription:
        'Design custom Halloween party invitations, trick-or-treat posters, and cards with 20 editable templates. Instant PNG & PDF export.',
      about: [
        'Celebrate October 31—from Irish Samhain heritage parties to American neighborhood trick-or-treat nights and British fancy-dress gatherings—with 20 atmospheric Halloween templates.',
        'Mix midnight violet gradients, pumpkin-orange accents, bold Oswald headlines, and spooky stickers to create invitations, haunted house flyers, or playful greeting cards.',
      ],
      howToUseIntro: 'Put together a spooky invitation or October 31 card in minutes.',
      steps: [
        'Browse 20 Halloween templates spanning gothic violet, pumpkin midnight, and vintage parchment.',
        'Edit the party title, date, costume rules, and RSVP details.',
        'Add pumpkin, ghost, or bat stickers, or upload a costume photo.',
        'Download as PNG for group chats or PDF for neighborhood handouts.',
      ],
      features: [
        '20 customizable Halloween layouts in dark and light parchment themes',
        'Bold display fonts paired with crisp readable event details',
        'Halloween sticker collection and custom shadow effects',
        'Browser-only processing with instant multi-format export',
      ],
      useCases: [
        'Kids’ neighborhood trick-or-treat and pumpkin carving invites',
        'Adult costume party invitations for October 31',
        'Community haunted trail or school fall festival flyers',
        'Playful Halloween greeting cards for friends',
      ],
      examples: [
        'Midnight violet costume party invite with bold condensed type',
        'Parchment & ink haunted house flyer with event address',
        'Photo-spotlight card showcasing last year’s best costumes',
      ],
      faqs: [
        {
          question: 'Can I use these templates for a Bonfire Night invite too?',
          answer: 'Yes. The dark autumn palettes adapt seamlessly for November 5 Bonfire Night events in the UK.',
        },
        {
          question: 'Can I add a QR code linking to my party map or RSVP form?',
          answer: 'Yes. Generate a QR code in ShareTara and drop it directly onto the canvas.',
        },
        {
          question: 'Are stickers resizable and rotatable?',
          answer: 'Yes. Every sticker, shape, image, and text block supports drag, resize, rotation, and opacity controls.',
        },
        {
          question: 'Can I export a tall Instagram Story invite?',
          answer: 'Yes. Change the canvas size preset to 1080 x 1920 in the Design tab with one click.',
        },
        {
          question: 'Is there any limit on how many invitations I can create?',
          answer: 'No limits. Create and export as many variations as you need.',
        },
      ],
      relatedToolSlugs: ['party-invitation-maker', 'holiday-poster-maker', 'instagram-story-maker', 'thanksgiving-card-maker'],
    }
  ),

  makeStudioTool(
    'easter-card-maker',
    'Easter Card Maker',
    'Design pastel spring greetings and Easter egg hunt invites with 15 editable templates.',
    'festival-cards',
    'Festival & Holiday Cards',
    'Flower2',
    1200,
    1600,
    'Easter',
    {
      seoTitle: 'Easter Card Maker – Spring Greetings & Egg Hunt Invites',
      seoDescription:
        'Create bright Easter cards and spring brunch invitations with 15 pastel templates. Edit photos and text locally in your browser.',
      about: [
        'Welcome spring across the Northern Hemisphere—or crisp autumn Easter weekends in Australia and New Zealand—with 15 sunlit pastel Easter card templates.',
        'Customize meadow-mint, lavender-mist, and buttercup palettes with family photos, floral motifs, and cheerful holiday messages.',
      ],
      howToUseIntro: 'Customize a spring Easter greeting or family brunch invite.',
      steps: [
        'Pick one of 15 Easter layouts from the Templates panel.',
        'Update the headline and customize brunch times or spring greetings.',
        'Upload a spring family photo or layer tulip and chick stickers.',
        'Download as PNG, JPG, or printable PDF.',
      ],
      features: [
        '15 pastel Easter templates with ornate and double-line borders',
        'Curated spring and Easter wishes ready to insert',
        'Local photo upload with rounded and arched frame options',
        'Clean typography pairings with serif and cursive accents',
      ],
      useCases: [
        'Family Easter Sunday brunch and lunch invitations',
        'Community and backyard Easter egg hunt flyers',
        'Springtime greeting cards for grandparents abroad',
        'Church or school holiday event announcements',
      ],
      examples: [
        'Meadow-mint editorial arch card reading "Happy Easter Sunday"',
        'Lavender mist photo card with family portrait and tulip accents',
        'Buttercup cream egg-hunt invitation for neighborhood kids',
      ],
      faqs: [
        {
          question: 'Can I use these templates for a general spring greeting?',
          answer: 'Yes. Swap the headline to "Hello Spring" or "Spring Brunch" in one click.',
        },
        {
          question: 'Are the pastel colors easy to print cleanly?',
          answer: 'Yes. High-contrast ink typography ensures strong legibility on both home inkjet printers and screens.',
        },
        {
          question: 'Can I change the border style?',
          answer: 'Yes. Switch between solid, double, dashed, or ornate corner borders in the Design tab.',
        },
        {
          question: 'Does the editor save my work if I close the tab?',
          answer: 'Yes. Save your design inside the Drafts tab to store it in local browser storage.',
        },
        {
          question: 'Do I need an account to export PDF files?',
          answer: 'No account is needed—PDF generation runs directly in your browser.',
        },
      ],
      relatedToolSlugs: ['mothers-day-card-maker', 'party-invitation-maker', 'greeting-card-maker', 'digital-coloring-book'],
    }
  ),

  makeStudioTool(
    'mothers-day-card-maker',
    'Mother’s Day Card Maker',
    'Create heartfelt Mother’s Day and UK/Irish Mothering Sunday cards with 15 templates.',
    'festival-cards',
    'Festival & Holiday Cards',
    'Flower',
    1200,
    1600,
    "Mother's Day",
    {
      popular: true,
      seoTitle: 'Mother’s Day Card Maker – Custom Photo & Floral Cards',
      seoDescription:
        'Design thoughtful Mother’s Day and Mothering Sunday cards with your photos and 15 editorial templates. Export PNG or PDF privately.',
      about: [
        'Whether celebrating Mothering Sunday in the UK and Ireland in March or Mother’s Day in May across the US, Canada, Australia, New Zealand, Germany, and France, our Mother’s Day Card Maker helps you craft a keepsake Mom will treasure.',
        'Explore 15 refined peony, sage botanical, and soft violet layouts featuring editable photo slots, curated heartfelt messages, and handwritten script signatures.',
      ],
      howToUseIntro: 'Craft a personalized photo card for Mom in three minutes.',
      steps: [
        'Select any of the 15 Mother’s Day or Mothering Sunday layouts.',
        'Upload a favorite family photo straight from your phone or computer.',
        'Choose a curated message from the Wishes tab or write your own tribute.',
        'Export as printable PDF to tuck inside flowers or PNG to send digitally.',
      ],
      features: [
        '15 floral and editorial Mother’s Day templates',
        'Supports both "Mother’s Day" and "Mothering Sunday" / "Muttertag" phrasing',
        'Warm photo filters and crisp border frames',
        '100% private local processing—family photos never leave your device',
      ],
      useCases: [
        'Photo keepsake cards from children and grandchildren',
        'Mothering Sunday cards for mums in the UK and Ireland',
        'Long-distance digital tributes sent across time zones',
        'Printable brunch menu or gift-voucher cards',
      ],
      examples: [
        'Sage botanical photo card featuring three generations smiling together',
        'Peony linen arch card signed by the whole family',
        'Soft violet card reading "Happy Mothering Sunday, Mum!"',
      ],
      faqs: [
        {
          question: 'Can I change "Mom" to "Mum" or "Mam" for UK, Australian, or Irish cards?',
          answer: 'Yes. Every single word on the card is editable so you can use Mum, Mummy, Mam, Mama, or Mom.',
        },
        {
          question: 'Can I print the card on cardstock?',
          answer: 'Yes. Export to PDF or high-resolution PNG for crisp home or print-shop output.',
        },
        {
          question: 'Can kids help design the card?',
          answer: 'Yes. Adding stickers, changing colors, and typing a personal signature is intuitive on tablets and desktops.',
        },
        {
          question: 'Can I add multiple text boxes for siblings to sign?',
          answer: 'Yes. Click Add Text in the Design tab as many times as needed.',
        },
        {
          question: 'Are photos uploaded to ShareTara?',
          answer: 'No. Your photos stay strictly on your device.',
        },
      ],
      relatedToolSlugs: ['fathers-day-card-maker', 'thank-you-card-maker', 'photo-collage-maker', 'birthday-card-maker'],
    }
  ),

  makeStudioTool(
    'fathers-day-card-maker',
    'Father’s Day Card Maker',
    'Design tailored Father’s Day cards with 15 heritage, slate, and photo templates.',
    'festival-cards',
    'Festival & Holiday Cards',
    'Award',
    1200,
    1600,
    "Father's Day",
    {
      seoTitle: 'Father’s Day Card Maker – Custom Cards for Dad',
      seoDescription:
        'Create custom Father’s Day cards for June (US/UK/CA) or September (AU/NZ) with 15 editable templates and local photo uploads.',
      about: [
        'Built for Father’s Day celebrations in June across the US, Canada, the UK, and Ireland—as well as September Father’s Day in Australia and New Zealand—this studio offers clean, grounded card layouts Dad will genuinely appreciate.',
        'Pick from 15 navy heritage, warm stone, and forest slate designs with customizable photo frames, bold typography, and witty or heartfelt wishes.',
      ],
      howToUseIntro: 'Personalize a Father’s Day card with photos and custom text.',
      steps: [
        'Pick one of 15 Father’s Day templates in the Templates panel.',
        'Upload a favorite snapshot—a hike, barbecue, or family portrait—via the Photo tab.',
        'Customize the headline and add your personal note or signature.',
        'Download as PNG, JPG, or printable PDF.',
      ],
      features: [
        '15 masculine and editorial Father’s Day layouts',
        'Crisp geometric and serif font options with letter-spacing controls',
        'Photo frame layers with subtle drop shadows and crop zoom',
        'Saved local drafts so you can prepare cards ahead of time',
      ],
      useCases: [
        'Printable cards from kids, partners, or grown children',
        'Grandpa / Grandad appreciation photo cards',
        'Digital Father’s Day greetings sent overseas',
        'Custom gift-voucher cards for dinner or golf outings',
      ],
      examples: [
        'Navy heritage photo card titled "Best Dad Since 1998"',
        'Warm stone minimalist card with a heartfelt thank-you note',
        'Forest slate card for Australian September Father’s Day',
      ],
      faqs: [
        {
          question: 'Does this support both June and September Father’s Day?',
          answer: 'Yes. Our Festival Studio tracks both June (US/CA/UK/IE) and September (AU/NZ) dates accurately.',
        },
        {
          question: 'Can I customize the card for Grandad or Stepdad?',
          answer: 'Yes. Edit any text layer to say Grandad, Grandpa, Pops, or Stepdad.',
        },
        {
          question: 'Can I adjust photo brightness or apply black-and-white filters?',
          answer: 'Yes. Select the photo layer and choose B&W, Vintage, Warm, Cool, or Vivid filters.',
        },
        {
          question: 'Can I share the design digitally without printing?',
          answer: 'Yes. Export a PNG or JPG or use browser-native sharing on mobile.',
        },
        {
          question: 'Is there any cost or watermark?',
          answer: 'None at all—every export is free and unwatermarked.',
        },
      ],
      relatedToolSlugs: ['mothers-day-card-maker', 'birthday-card-maker', 'thank-you-card-maker', 'photo-collage-maker'],
    }
  ),

  makeStudioTool(
    'international-festival-card-maker',
    'International Festival Card Maker',
    'Design custom greeting cards for global national days, Bastille Day, Canada Day, Australia Day, German Unity Day, and Indonesia 17 Agustus.',
    'festival-cards',
    'Festival & Holiday Cards',
    'Sparkles',
    1200,
    1600,
    'International Festivals',
    {
      popular: true,
      recentlyAdded: true,
      seoTitle: 'International Festival Card Maker – Free Global Holiday Cards & Wishes',
      seoDescription:
        'Create personalized greeting cards for international festivals, national days, Bastille Day, Canada Day, Australia Day, German Unity Day, and Indonesia Independence Day with ready greetings and 15 templates.',
      about: [
        'ShareTara’s International Festival Card Maker brings together 15 multi-layer editable templates and pre-written greetings for major public holidays and cultural celebrations around the world—including the US, Canada, UK, Ireland, Australia, New Zealand, Germany, France, and Indonesia.',
        'Pick a celebration template, insert an authentic local or international greeting in one click from the Wishes tab, upload your community or family photo, and export lossless PNG, JPG, printable PDF, animated celebration GIF, or video.',
      ],
      howToUseIntro: 'Create a custom international festival greeting card with ready wishes in four steps.',
      steps: [
        'Choose from 15 International Festival templates featuring Royal Sapphire, Crimson Gold, Pacific Teal, and Ivory Tricolor themes.',
        'Open the Wishes tab and click any ready-to-use festival greeting in English, French, German, or Indonesian.',
        'Upload your event photo or customize typography, borders, and celebratory firework stickers.',
        'Download instantly as PNG, JPG, print-ready PDF, or animated GIF with zero watermarks.',
      ],
      features: [
        '15 dedicated International Festival card templates with layered typography and photo slots',
        'Pre-written festival greetings covering Canada Day, 4th of July, Bastille Day, German Unity Day, Australia Day, Waitangi Day & Indonesia 17 Agustus',
        'Tap-to-open animated envelope reveal and firework/confetti particle mode',
        'High-resolution PNG, JPG, PDF, and animated GIF export—100% private in browser',
      ],
      useCases: [
        'Patriotic national-day community invitations and greeting cards',
        'International embassy, school, and cultural club celebration flyers',
        'Digital greetings for friends and relatives celebrating abroad',
        'Bilingual social media festival posts in 7 supported international languages',
      ],
      examples: [
        'Royal Sapphire & Gold card for Bastille Day or 4th of July celebrations',
        'Crimson Heritage Gold greeting reading "Dirgahayu Kemerdekaan Indonesia"',
        'Pacific Teal & Sun invitation for Waitangi Day or Australia Day gatherings',
      ],
      faqs: [
        {
          question: 'Which countries and festivals does this maker support?',
          answer: 'It supports international national days and cultural celebrations across the USA, Canada, UK, Ireland, Australia, New Zealand, Germany, France, and Indonesia.',
        },
        {
          question: 'Can I write greetings in Indonesian, French, German, Spanish, Italian, or Portuguese?',
          answer: 'Yes. All text layers support full UTF-8 accents and characters, plus ready-made multilingual greetings in the Wishes panel.',
        },
        {
          question: 'Can I export my festival card as an animated GIF or video?',
          answer: 'Yes. Click GIF or Video in the studio export bar to render sparkles, fireworks, or confetti locally.',
        },
        {
          question: 'Are uploaded event or family photos kept private?',
          answer: 'Yes. All editing and rendering happens inside your browser with zero server uploads.',
        },
        {
          question: 'Is this tool completely free for events and schools?',
          answer: 'Yes. Create unlimited cards and printables for personal, school, or community celebrations with zero watermarks.',
        },
      ],
      relatedToolSlugs: ['eid-mubarak-card-maker', 'lunar-new-year-card-maker', 'st-patricks-day-card-maker', 'new-year-card-maker'],
    }
  ),

  makeStudioTool(
    'eid-mubarak-card-maker',
    'Eid Mubarak & Idul Fitri Card Maker',
    'Design luxury Eid al-Fitr and Lebaran greeting cards with crescent gold templates and instant greetings.',
    'festival-cards',
    'Festival & Holiday Cards',
    'Sparkles',
    1200,
    1600,
    'Eid Mubarak',
    {
      popular: true,
      recentlyAdded: true,
      seoTitle: 'Eid Mubarak Card Maker – Free Idul Fitri & Lebaran Greeting Cards',
      seoDescription:
        'Create elegant Eid Mubarak and Selamat Idul Fitri greeting cards with 12 crescent gold & emerald templates, ready wishes, and instant PNG/PDF/GIF export.',
      about: [
        'Celebrate Eid al-Fitr and Lebaran across Indonesia, the UK, USA, Canada, Australia, France, and Germany with 12 refined emerald-arch, crescent-ivory, and starry-night templates.',
        'Insert heartfelt English or Indonesian (Mohon Maaf Lahir & Batin) greetings in one click, add a family portrait, and share an animated envelope reveal or printable PDF card.',
      ],
      howToUseIntro: 'Design a personalized Eid Mubarak or Idul Fitri greeting card in under two minutes.',
      steps: [
        'Select one of 12 Eid Mubarak crescent & arch templates from the Templates tab.',
        'Click a ready-written Eid or Selamat Idul Fitri wish inside the Wishes panel.',
        'Optionally upload a family photo and choose subtle sparkle particles in Surprise.',
        'Export watermark-free PNG, JPG, PDF, or animated GIF.',
      ],
      features: [
        '12 luxury emerald, pearl ivory, and night-sky Eid card layouts',
        'Pre-written English and Indonesian (Idul Fitri / Lebaran) greeting library',
        'Tap-to-open digital envelope reveal for sharing via WhatsApp and email',
        '100% browser-based privacy with zero file uploads',
      ],
      useCases: [
        'Digital Eid Mubarak & Lebaran greetings sent to family worldwide',
        'Printed Eid gift cards paired with hampers and cookies',
        'Community Eid open-house invitations',
        'Corporate holiday appreciation cards for diverse international teams',
      ],
      examples: [
        'Emerald Arch & Gold card reading "Selamat Hari Raya Idul Fitri · Mohon Maaf Lahir & Batin"',
        'Crescent Pearl Ivory portrait family Eid photo card',
        'Animated golden sparkle Eid Mubarak e-card GIF',
      ],
      faqs: [
        {
          question: 'Does this include Indonesian Selamat Idul Fitri greetings?',
          answer: 'Yes. Both English Eid Mubarak wishes and Indonesian Selamat Hari Raya Idul Fitri templates and wishes are included.',
        },
        {
          question: 'Can I share the card directly on WhatsApp as an image or GIF?',
          answer: 'Yes. Export high-resolution PNG, JPG, or animated GIF directly to your phone or desktop.',
        },
        {
          question: 'Can I upload a family Lebaran photo into the template?',
          answer: 'Yes. Use the Photo tab to replace any placeholder frame locally in your browser.',
        },
        {
          question: 'Are the templates editable for Eid al-Adha as well?',
          answer: 'Yes. Every headline and message block is 100% editable for any Eid occasion.',
        },
        {
          question: 'Are there any watermarks or signup requirements?',
          answer: 'No. ShareTara is completely free with zero watermarks.',
        },
      ],
      relatedToolSlugs: ['international-festival-card-maker', 'new-year-card-maker', 'christmas-card-maker', 'thank-you-card-maker'],
    }
  ),

  makeStudioTool(
    'lunar-new-year-card-maker',
    'Lunar New Year & Imlek Card Maker',
    'Create vibrant scarlet & gold Lunar New Year and Tahun Baru Imlek cards with lantern templates.',
    'festival-cards',
    'Festival & Holiday Cards',
    'PartyPopper',
    1200,
    1600,
    'Lunar New Year',
    {
      recentlyAdded: true,
      seoTitle: 'Lunar New Year Card Maker – Free Imlek & Prosperity Greeting Cards',
      seoDescription:
        'Design custom Lunar New Year and Selamat Tahun Baru Imlek cards with 10 imperial scarlet & gold templates, wishes, and PNG/PDF/GIF download.',
      about: [
        'Celebrate Lunar New Year and Tahun Baru Imlek across Indonesia, Australia, Canada, the US, UK, and Europe with 10 radiant imperial scarlet, lantern gold, and midnight ink templates.',
        'Customize Gong Xi Fa Cai and prosperity wishes, add family reunion photos, and export animated firework GIFs or crisp printable PDFs.',
      ],
      howToUseIntro: 'Customize a scarlet & gold Lunar New Year greeting card in four simple steps.',
      steps: [
        'Choose from 10 Lunar New Year & Imlek templates in the studio.',
        'Pick a prosperity wish in English or Indonesian from the Wishes tab.',
        'Add red lantern stickers, family photos, or custom border accents.',
        'Download PNG, JPG, printable PDF, or animated GIF.',
      ],
      features: [
        '10 scarlet & gold Lunar New Year layouts with lantern stickers',
        'Supports Gong Xi Fa Cai, Happy Lunar New Year, and Selamat Tahun Baru Imlek phrasing',
        'Animated fireworks and gold-sparkle GIF/video export',
        'Completely free and browser-private',
      ],
      useCases: [
        'Digital New Year greetings for family, elders, and colleagues',
        'Printed cards tucked into festive hampers and red envelopes',
        'Community Lunar New Year dinner invitations',
        'Small-business seasonal customer greeting banners',
      ],
      examples: [
        'Imperial Scarlet & Gold arch card reading "Gong Xi Fa Cai · Prosperity & Health"',
        'Selamat Tahun Baru Imlek family photo card with glowing lanterns',
        'Animated midnight firework Lunar New Year GIF',
      ],
      faqs: [
        {
          question: 'Can I type Selamat Tahun Baru Imlek or custom characters?',
          answer: 'Yes. The canvas text editor supports Latin, Indonesian, and Unicode characters cleanly.',
        },
        {
          question: 'Can I insert a QR code link on the card?',
          answer: 'Yes. Use the Surprise tab to embed a scannable QR code on any card layout.',
        },
        {
          question: 'Are my photos kept private?',
          answer: 'Yes. Zero uploads leave your browser.',
        },
        {
          question: 'What sizes are available?',
          answer: 'Default cards are 1200 x 1600 px, with 1-click resizing for Instagram Stories and wide banners.',
        },
        {
          question: 'Is there any cost to download animated GIFs?',
          answer: 'No. Animated GIF, PNG, JPG, and PDF downloads are all free.',
        },
      ],
      relatedToolSlugs: ['international-festival-card-maker', 'new-year-card-maker', 'eid-mubarak-card-maker', 'party-invitation-maker'],
    }
  ),

  makeStudioTool(
    'st-patricks-day-card-maker',
    'St. Patrick’s Day Card Maker',
    'Craft emerald & gold St. Patrick’s Day greeting cards, Irish blessings, and party invites.',
    'festival-cards',
    'Festival & Holiday Cards',
    'Leaf',
    1200,
    1600,
    "St. Patrick's Day",
    {
      recentlyAdded: true,
      seoTitle: 'St. Patrick’s Day Card Maker – Free Irish Blessings & Party Invites',
      seoDescription:
        'Create festive St. Patrick’s Day cards and March 17 party invitations with 10 emerald & clover templates, blessings, and instant PNG/PDF export.',
      about: [
        'Celebrate March 17 in Ireland, the United States, Canada, the UK, Australia, and beyond with 10 crisp emerald-velvet and clover-linen templates.',
        'Customize traditional Irish blessings, Sláinte toasts, or March 17 party details and download print-ready PDFs or animated sparkle cards directly from your browser.',
      ],
      howToUseIntro: 'Build a St. Patrick’s Day greeting or March 17 invite in minutes.',
      steps: [
        'Select one of 10 St. Patrick’s Day layouts from the Templates tab.',
        'Insert a classic Irish blessing or edit the headline and party details.',
        'Drop in clover stickers, a group photo, or gold accent frames.',
        'Download PNG, JPG, printable PDF, or animated GIF.',
      ],
      features: [
        '10 emerald velvet and linen St. Patrick’s Day templates',
        'Curated March 17 blessings and cheerful greetings',
        'Custom typography and clover/gold sparkle stickers',
        '100% client-side privacy with zero watermarks',
      ],
      useCases: [
        'March 17 parade brunch and gathering invitations',
        'Handwritten or digital Irish blessing greeting cards',
        'Community center and pub trivia event flyers',
        'Festive green social media stories',
      ],
      examples: [
        'Emerald Velvet Gold card reading "Sláinte & Happy St. Patrick’s Day"',
        'Clover Linen March 17 neighborhood brunch invitation',
        'Animated gold-sparkle St. Patrick’s Day GIF',
      ],
      faqs: [
        {
          question: 'Can I turn a card template into a March 17 party invite?',
          answer: 'Yes. Update the subtitle and message layers with your time, address, and RSVP link.',
        },
        {
          question: 'Can I switch the layout to an Instagram Story size?',
          answer: 'Yes. Open the Design tab and select Instagram Story (1080 x 1920) with one click.',
        },
        {
          question: 'Can I print St. Patrick’s Day cards at home?',
          answer: 'Yes. Export as PDF for sharp home or local print shop reproduction.',
        },
        {
          question: 'Are photos uploaded anywhere?',
          answer: 'Never—all image editing runs locally inside your browser.',
        },
        {
          question: 'Is it free with no watermarks?',
          answer: 'Yes. Every export is free and unwatermarked.',
        },
      ],
      relatedToolSlugs: ['international-festival-card-maker', 'party-invitation-maker', 'easter-card-maker', 'holiday-poster-maker'],
    }
  ),

  makeStudioTool(
    'graduation-card-maker',
    'Graduation Card Maker',
    'Celebrate high school, college, and university graduates with 15 editable templates.',
    'invitations-events',
    'Invitations & Celebrations',
    'GraduationCap',
    1200,
    1600,
    'Graduation',
    {
      seoTitle: 'Graduation Card Maker – Class of 2027 Custom Cards',
      seoDescription:
        'Create custom graduation cards and open-house announcements with 15 editable templates. Match school colors and export PDF or PNG.',
      about: [
        'Mark academic milestones—from high school commencements to university honours and postgraduate degrees—with 15 sharp, editable Graduation templates.',
        'Customize the background and accent colors to match any school, college, or university palette, drop in a cap-and-gown portrait, and download crisp digital or printable cards.',
      ],
      howToUseIntro: 'Customize a Class of 2027 card or party announcement in minutes.',
      steps: [
        'Choose from 15 graduation templates in academic indigo or ivory navy.',
        'Update the school name, degree title, and graduation year.',
        'Adjust the background or accent colors in the Design tab to match school colors.',
        'Upload a portrait photo and export PNG or print-ready PDF.',
      ],
      features: [
        '15 graduation card and announcement layouts',
        'Full custom color picker to match any school or university colors',
        'Portrait photo frames with border and shadow controls',
        'Curated graduation congratulation messages',
      ],
      useCases: [
        'Graduation open-house and party invitations',
        'Congratulations cards tucked inside graduation gifts',
        'University announcement cards mailed to extended family',
        'Social media celebration posts for proud parents',
      ],
      examples: [
        'Academic indigo & gold Class of 2027 portrait announcement',
        'Ivory & navy invitation for a backyard graduation celebration',
        'Bold typographic "You Did It!" card with custom message',
      ],
      faqs: [
        {
          question: 'Can I match my university’s exact school colors?',
          answer: 'Yes. Use the hex color pickers in the Design tab to customize backgrounds, text, borders, and accent shapes.',
        },
        {
          question: 'Can I use this for both invitations and congrats cards?',
          answer: 'Yes. Edit the body text for congratulations or swap in event venue, date, and RSVP details.',
        },
        {
          question: 'Can I add a QR code for a graduation gift registry or RSVP link?',
          answer: 'Yes. Create a QR code in ShareTara and drop it onto your card layout.',
        },
        {
          question: 'What resolution do graduation announcements export at?',
          answer: 'Default cards export at 1200 x 1600 px (or higher/custom sizes) and clean vector-wrapped PDFs.',
        },
        {
          question: 'Are graduate portraits kept private?',
          answer: 'Yes. Images are never uploaded to external servers.',
        },
      ],
      relatedToolSlugs: ['party-invitation-maker', 'thank-you-card-maker', 'photo-collage-maker', 'qr-code-generator'],
    }
  ),

  makeStudioTool(
    'anniversary-card-maker',
    'Anniversary Card Maker',
    'Craft timeless wedding and milestone anniversary cards with photo frames and script type.',
    'invitations-events',
    'Invitations & Celebrations',
    'Gem',
    1200,
    1600,
    'Anniversary',
    {
      seoTitle: 'Anniversary Card Maker – Custom Milestone & Couple Cards',
      seoDescription:
        'Design elegant anniversary cards for partners or parents with editable photo frames, serif typography, and instant PNG or PDF downloads.',
      about: [
        'Celebrate first anniversaries, 10-year milestones, or golden 50th wedding tributes with editorial layouts that highlight shared memories.',
        'Upload a throwback wedding photo alongside a recent snapshot, pair classic serif headlines with script signatures, and export print-ready keepsakes right in your browser.',
      ],
      howToUseIntro: 'Build a refined anniversary tribute card in four steps.',
      steps: [
        'Start with an Anniversary template or browse Wedding and Valentine layouts.',
        'Add the milestone year (1st, 10th, 25th, 50th) and couple’s names.',
        'Insert one or two photos and apply warm or black-and-white filters.',
        'Download as PDF for framing/printing or PNG for private sharing.',
      ],
      features: [
        'Champagne ivory, silver, and gold-accented layouts',
        'Multi-photo support for then-and-now anniversary comparisons',
        'Fine typographic controls including letter spacing and line height',
        'Local draft saving and JSON project export',
      ],
      useCases: [
        'Personal anniversary cards between spouses and partners',
        '25th and 50th golden anniversary party invitations',
        'Milestone tribute cards from children to parents',
        'Framed tabletop keepsake prints',
      ],
      examples: [
        'Champagne ivory card reading "25 Years of Us · 2001–2026"',
        'Black-and-white then-and-now photo anniversary card',
        'Minimalist anniversary dinner invitation',
      ],
      faqs: [
        {
          question: 'Can I put two photos side by side on the card?',
          answer: 'Yes. Upload multiple local images and resize/align them cleanly using the canvas snap guides.',
        },
        {
          question: 'Can I make a 50th Golden Anniversary party invite?',
          answer: 'Yes. Simply edit the subtitle and body text with your celebration venue and RSVP info.',
        },
        {
          question: 'Does the editor support classic serif and script fonts?',
          answer: 'Yes. Choose from Playfair Display, Fraunces, Lora, Dancing Script, and Caveat.',
        },
        {
          question: 'Can I save a template to reuse next year?',
          answer: 'Yes. Save to Drafts or export the editable JSON file.',
        },
        {
          question: 'Are my photos ever sent online?',
          answer: 'No. Everything stays locally in your browser.',
        },
      ],
      relatedToolSlugs: ['wedding-invitation-maker', 'valentines-card-maker', 'photo-collage-maker', 'thank-you-card-maker'],
    }
  ),

  makeStudioTool(
    'wedding-invitation-maker',
    'Wedding Invitation Maker',
    'Design refined wedding invitations, save-the-dates, and reception suites with 20 templates.',
    'invitations-events',
    'Invitations & Celebrations',
    'HeartHandshake',
    1200,
    1600,
    'Wedding',
    {
      popular: true,
      seoTitle: 'Wedding Invitation Maker – Save the Dates & Printable Invites',
      seoDescription:
        'Create elegant wedding invitations and Save the Date cards with 20 editorial templates. Customize fonts, arches, and export print-ready PDFs.',
      about: [
        'Craft bespoke wedding stationery—from Save the Date announcements to formal ceremony invitations and evening reception cards—without paying steep design retainers.',
        'Explore 20 curated wedding templates featuring editorial arches, ivory atelier borders, eucalyptus botanical tones, and midnight black-tie palettes.',
      ],
      howToUseIntro: 'Customize a wedding invitation suite directly in your browser.',
      steps: [
        'Select one of 20 Wedding templates in the Templates panel.',
        'Edit the couple’s names, ceremony date, venue address, and RSVP instructions.',
        'Add an engagement photo or swap ornate borders and serif typography.',
        'Export as high-resolution PDF for printing or PNG for digital RSVPs.',
      ],
      features: [
        '20 editorial wedding templates including arches, crests, and photo frames',
        'Luxury serif and calligraphy font pairings with letter-spacing control',
        'Custom border styles (ornate corners, double lines, minimal frames)',
        'QR code integration for digital RSVP websites',
      ],
      useCases: [
        'Formal printed ceremony invitations and reception details cards',
        'Paperless Save the Date cards emailed or texted to guests abroad',
        'Rehearsal dinner and bridal shower invitations',
        'Printed ceremony welcome signs and menus',
      ],
      examples: [
        'Ivory Atelier invitation with ornate gold corner frame and Playfair Display',
        'Eucalyptus Mist outdoor garden wedding suite',
        'Save the Date photo card with engagement portrait and RSVP QR code',
      ],
      faqs: [
        {
          question: 'Can I add a QR code pointing to our wedding RSVP website?',
          answer: 'Yes. Use our QR Code Generator or the studio’s Share/QR helper and place it neatly at the bottom of your details card.',
        },
        {
          question: 'Can I create matching details or menu cards?',
          answer: 'Yes. Duplicate your saved project in the Drafts tab and adjust the text for your menu or itinerary.',
        },
        {
          question: 'Are the PDF exports sharp enough for professional printing?',
          answer: 'Yes. You can even set custom high-resolution pixel dimensions (such as 1500 x 2100 for 5x7 at 300 DPI) in the Design tab.',
        },
        {
          question: 'Can I import my own custom monogram or crest image?',
          answer: 'Yes. Upload transparent PNG crests via the Photo tab and place them anywhere on the invitation.',
        },
        {
          question: 'Is my guest or venue information kept private?',
          answer: 'Yes. Nothing is uploaded or stored on ShareTara servers.',
        },
      ],
      relatedToolSlugs: ['anniversary-card-maker', 'qr-code-generator', 'thank-you-card-maker', 'party-invitation-maker'],
    }
  ),

  makeStudioTool(
    'baby-shower-invitation-maker',
    'Baby Shower Invitation Maker',
    'Design gentle, modern baby shower invitations and gender-neutral welcome cards.',
    'invitations-events',
    'Invitations & Celebrations',
    'Baby',
    1200,
    1600,
    'Baby Shower',
    {
      seoTitle: 'Baby Shower Invitation Maker – Custom Printable Invites',
      seoDescription:
        'Create modern, gender-neutral or pastel baby shower invitations in minutes. Customize registry notes, dates, and export PNG or PDF.',
      about: [
        'Invite friends and family to celebrate a new arrival with calm, modern baby shower templates designed for easy reading and effortless sharing.',
        'Customize host names, brunch details, registry notes, and playful icons—then export a PDF for physical mailings or a PNG for quick group-text RSVPs.',
      ],
      howToUseIntro: 'Customize a sweet baby shower invite in four easy steps.',
      steps: [
        'Pick a Baby Shower layout or customize any pastel Easter/Greeting template.',
        'Enter the parents’ names, event date, location, and RSVP contact.',
        'Add soft shapes, stars, or an ultrasound/family photo if desired.',
        'Export as PNG for mobile sharing or PDF for printing.',
      ],
      features: [
        'Clean sky, sage, buttercup, and lavender color options',
        'Pre-formatted invitation hierarchy for date, venue, and registry info',
        'Layer locking, snapping alignment, and custom font weights',
        'Instant mobile and desktop editing with zero signups',
      ],
      useCases: [
        'Afternoon tea and brunch baby shower invitations',
        'Gender-neutral "Welcome Little One" digital invites',
        'Virtual baby shower cards for international friends',
        'Diaper raffle and baby sprinkle cards',
      ],
      examples: [
        'Sky & cloud "Oh Baby!" brunch invitation with dotted pattern',
        'Sage botanical gender-neutral shower card',
        'Minimalist white & gold thank-you note after the shower',
      ],
      faqs: [
        {
          question: 'Can I make gender-neutral baby shower invitations?',
          answer: 'Yes. Sage green, warm cream, soft sky, and buttercup yellow palettes are available in one click.',
        },
        {
          question: 'Can I include a registry link QR code?',
          answer: 'Yes. Generate a QR code for your registry URL and add it cleanly to the invitation.',
        },
        {
          question: 'Can I edit this on my phone while planning the party?',
          answer: 'Yes. Touch controls let you drag, edit text, and download straight to your camera roll.',
        },
        {
          question: 'Can I save a draft so the co-host can review?',
          answer: 'Yes. Export the project JSON file and share it with your co-host to open in their browser.',
        },
        {
          question: 'Are downloads watermark-free?',
          answer: 'Yes, 100% free of watermarks.',
        },
      ],
      relatedToolSlugs: ['thank-you-card-maker', 'party-invitation-maker', 'qr-code-generator', 'mothers-day-card-maker'],
    }
  ),

  makeStudioTool(
    'party-invitation-maker',
    'Party Invitation Maker',
    'Build bold dinner party, Fourth of July, Burns Night, and celebration invitations.',
    'invitations-events',
    'Invitations & Celebrations',
    'PartyPopper',
    1200,
    1600,
    'Party & Events',
    {
      seoTitle: 'Party Invitation Maker – Custom Event & Dinner Invites',
      seoDescription:
        'Design eye-catching invitations for dinner parties, birthdays, Independence Day, Burns Night, and housewarmings. Instant PNG & PDF export.',
      about: [
        'Host with style whether you are throwing a rooftop cocktail evening, a Fourth of July cookout, a Scottish Burns Night supper, or a neighborhood block party.',
        'Start with energetic Party & Events layouts, customize times, dress codes, and host notes, and share straight to group chats or print flyers.',
      ],
      howToUseIntro: 'Create and share an event invitation in under two minutes.',
      steps: [
        'Load a Party & Events template or switch dimensions to vertical Story size.',
        'Type your event headline, date, start time, and street address.',
        'Customize background gradients, confetti patterns, and accent badges.',
        'Export PNG to send via SMS/WhatsApp or PDF to print.',
      ],
      features: [
        'Vibrant gradient and editorial invite styles',
        'Quick dimension presets for 3:4 cards, Instagram Stories, and Posters',
        'Confetti, stripe, and dot pattern overlays',
        'Browser-native Web Share API support on compatible devices',
      ],
      useCases: [
        'Housewarming and dinner party invitations',
        '4th of July, Canada Day, and Bastille Day backyard cookouts',
        'Burns Night, Bonfire Night, and St. Patrick’s Day gatherings',
        'Retirement and farewell celebrations',
      ],
      examples: [
        'Electric indigo "Dinner & Drinks" Saturday invite',
        'Red, white, and navy Independence Day cookout card',
        'Scottish tartan-inspired Burns Night supper invitation',
      ],
      faqs: [
        {
          question: 'Can I share the invitation straight to WhatsApp or iMessage?',
          answer: 'Yes. Download as PNG or use the Share button on mobile browsers that support native file sharing.',
        },
        {
          question: 'Can I create a matching vertical Instagram Story reminder?',
          answer: 'Yes. Switch the canvas size to 1080 x 1920 in the Design tab without recreating your text from scratch.',
        },
        {
          question: 'Can I add venue photos or maps?',
          answer: 'Yes. Upload any local image or screenshot of a venue/map using the Photo tab.',
        },
        {
          question: 'Are there party stickers included?',
          answer: 'Yes, including celebration glasses, party poppers, stars, balloons, and fireworks.',
        },
        {
          question: 'Does it require an email signup?',
          answer: 'No signup is needed.',
        },
      ],
      relatedToolSlugs: ['birthday-card-maker', 'instagram-story-maker', 'holiday-poster-maker', 'qr-code-generator'],
    }
  ),

  makeStudioTool(
    'thank-you-card-maker',
    'Thank You Card Maker',
    'Send thoughtful thank-you notes for gifts, hospitality, clients, and teachers.',
    'invitations-events',
    'Invitations & Celebrations',
    'MailHeart',
    1200,
    1600,
    'Thank You',
    {
      seoTitle: 'Thank You Card Maker – Printable & Digital Appreciation Cards',
      seoDescription:
        'Design clean, sincere thank-you cards for weddings, teachers, hosts, and business clients. Download PNG or PDF with zero watermarks.',
      about: [
        'A sincere thank-you note never goes out of style. ShareTara’s Thank You Card Maker gives you crisp studio layouts ideal for post-wedding notes, teacher appreciation, host gifts, and client follow-ups.',
        'Keep things timeless with clean white borders and serif typography, or personalize with a snapshot from the event you are thanking guests for.',
      ],
      howToUseIntro: 'Create a warm, personal thank-you card in minutes.',
      steps: [
        'Choose a Thank You template from the Templates tab.',
        'Insert a pre-written thank-you message from Wishes or write your specific note.',
        'Optionally attach a wedding, shower, or team photo.',
        'Download as PNG for email or PDF for printed stationery.',
      ],
      features: [
        'Minimalist studio layouts with crisp whitespace and balanced margins',
        'Curated appreciation copy for personal and professional contexts',
        'Custom handwritten script signatures for authentic warmth',
        'Zero server uploads and instant local exports',
      ],
      useCases: [
        'Wedding and baby shower gift thank-you cards',
        'End-of-term teacher appreciation cards',
        'Client project completion notes and referral thank-yous',
        'Veterans Day, Memorial Day, or ANZAC Day gratitude tributes',
      ],
      examples: [
        'Clean studio white card with deep indigo serif "With Sincere Thanks"',
        'Photo thank-you card featuring the newlyweds holding a gratitude sign',
        'Warm minimalist teacher appreciation card signed by the class',
      ],
      faqs: [
        {
          question: 'Can I batch-edit names for different recipients?',
          answer: 'Yes. Save your base layout in Drafts, change the recipient’s name layer, export, and repeat in seconds.',
        },
        {
          question: 'Are these layouts suitable for business thank-you cards?',
          answer: 'Yes. Clean borders and balanced sans/serif typography look sharp for client and partner correspondence.',
        },
        {
          question: 'Can I use a custom brand logo on the card?',
          answer: 'Yes. Upload a PNG logo via the Photo tab and position it above or below your signature.',
        },
        {
          question: 'What export format is best for emailing?',
          answer: 'PNG or JPG at standard resolution embeds crisply inside email clients.',
        },
        {
          question: 'Can I undo accidental edits?',
          answer: 'Yes. Full multi-step Undo and Redo buttons are built into the editor toolbar.',
        },
      ],
      relatedToolSlugs: ['wedding-invitation-maker', 'baby-shower-invitation-maker', 'email-signature-generator', 'greeting-card-maker'],
    }
  ),

  makeStudioTool(
    'greeting-card-maker',
    'Greeting Card Maker',
    'All-purpose studio with 250+ editable templates, photo upload, layers, and GIF/PDF export.',
    'festival-cards',
    'Festival & Holiday Cards',
    'Wand2',
    1200,
    1600,
    'All',
    {
      popular: true,
      seoTitle: 'Greeting Card Maker – Free Online Card Studio (250+ Templates)',
      seoDescription:
        'Create custom greeting cards for any occasion with 250+ editable templates, photo upload, custom fonts, layers, and PNG/PDF/GIF export.',
      about: [
        'ShareTara’s flagship Greeting Card Maker unlocks all 250+ editable templates across 12 international occasions inside one unified browser canvas studio.',
        'Designed like a modern desktop graphic tool—yet instant on mobile and zero-install—it supports custom canvas dimensions, layer ordering, image filters, shapes, stickers, curated wishes, local project saving, JSON import/export, and QR sharing.',
      ],
      howToUseIntro: 'Design any greeting card from scratch or start from 250+ templates.',
      steps: [
        'Browse all template categories or filter by occasion in the Templates tab.',
        'Customize copy in Info & Wishes, or upload local images in Photo.',
        'Fine-tune layers, shapes, fonts, colors, shadows, and borders in Design.',
        'Add celebratory animation in Surprise or save to Drafts.',
        'Download as PNG, JPG, PDF, Animated GIF, or WebM/MP4 video.',
      ],
      features: [
        'Full access to 250+ multi-layer editable templates',
        '7-tab studio workflow: Templates, Info, Wishes, Photo, Design, Surprise, Drafts',
        'Complete layer stack with visibility, locking, duplication, and z-order controls',
        'PNG, JPG, PDF, Animated GIF, and browser video recording export',
      ],
      useCases: [
        'Custom cards for St. Patrick’s Day, Family Day, or St. Brigid’s Day',
        'Everyday Thinking of You, Get Well Soon, and New Home cards',
        'Starting a blank custom-sized greeting card from scratch',
        'Editing previously exported ShareTara JSON projects',
      ],
      examples: [
        'Custom 5x7 portrait card built from scratch with uploaded photography',
        'Animated celebration card exported as a looping GIF',
        'Square 1080 x 1080 card designed for social sharing',
      ],
      faqs: [
        {
          question: 'How is this different from the occasion-specific card makers?',
          answer: 'The Greeting Card Maker opens the full studio with all template categories unlocked at once, ideal when browsing multiple occasions or starting from a blank canvas.',
        },
        {
          question: 'Can I import an existing ShareTara JSON project?',
          answer: 'Yes. Go to the Drafts tab and click Import Project JSON to restore any saved layer structure.',
        },
        {
          question: 'Does the editor support keyboard shortcuts?',
          answer: 'Yes. Use Delete/Backspace to remove selected layers, arrow keys to nudge position, and Ctrl/Cmd+Z for Undo.',
        },
        {
          question: 'Does it work on iPad and Android tablets?',
          answer: 'Yes. The responsive canvas scales smoothly and supports touch dragging and pinch/button zoom.',
        },
        {
          question: 'Is there any cloud storage or account wall?',
          answer: 'No. Drafts are stored locally in your browser via IndexedDB/LocalStorage for maximum privacy.',
        },
      ],
      relatedToolSlugs: ['christmas-card-maker', 'birthday-card-maker', 'wedding-invitation-maker', 'photo-collage-maker'],
    }
  ),

  makeStudioTool(
    'christmas-gift-tag-maker',
    'Christmas Gift Tag Maker',
    'Create printable holiday gift tags with custom To/From labels and festive borders.',
    'festival-cards',
    'Festival & Holiday Cards',
    'Tag',
    800,
    1200,
    'Gift Tags',
    {
      seoTitle: 'Christmas Gift Tag Maker – Printable To & From Tags',
      seoDescription:
        'Design custom printable Christmas and holiday gift tags with To/From labels, festive icons, and dashed cut-out borders.',
      about: [
        'Finish wrapping presents with custom-printed gift tags that match your wrapping paper and family personality. Our 2:3 vertical tag canvas includes dashed cut borders, crisp To/From lines, and seasonal motifs.',
        'Personalize tags for family members, Secret Santa exchanges, or homemade food gifts, then export to PDF or PNG for easy scissors-or-craft-punch printing.',
      ],
      howToUseIntro: 'Design custom printable gift tags in two minutes.',
      steps: [
        'Pick a Gift Tag layout featuring kraft paper, pine green, or winter slate.',
        'Edit the To and From text fields with each recipient’s name.',
        'Swap icons (gift box, snowflake, Christmas tree) or add a tiny photo.',
        'Download as PNG or PDF and print on heavy cardstock.',
      ],
      features: [
        '2:3 tall gift tag proportions with optional dashed trim guides',
        'Editable To/From labels and handwritten script styles',
        'Kraft, evergreen, crimson, and minimalist white backgrounds',
        'Printable PDF and PNG outputs',
      ],
      useCases: [
        'Personalized Christmas morning gift tags for kids and relatives',
        'Office Secret Santa and holiday bake-sale packaging tags',
        'Small-business handmade order thank-you hangtags',
        'Stocking stuffer name labels',
      ],
      examples: [
        'Kraft & pine tag reading "Special Delivery · To: Oliver · From: Santa"',
        'Crimson velvet hangtag for holiday cookie tins',
        'Minimalist monochrome tag for modern gift wrap',
      ],
      faqs: [
        {
          question: 'Can I leave the To/From lines blank so I can handwrite names?',
          answer: 'Yes. Leave the underscores in place and export directly to PDF for handwriting with a metallic pen.',
        },
        {
          question: 'What paper works best for printing gift tags?',
          answer: '200–300 gsm cardstock or matte photo paper holds hole-punches and ribbon cleanly.',
        },
        {
          question: 'Can I use these for birthday gifts too?',
          answer: 'Yes. Swap the Christmas stickers for birthday cakes or balloons in the Design tab.',
        },
        {
          question: 'Can I add a small family logo or photo to the tag?',
          answer: 'Yes. Upload a local PNG/JPG image via the Photo tab and scale it down.',
        },
        {
          question: 'Are the tags saved locally?',
          answer: 'Yes. Save any tag layout inside Drafts so you can print more next December.',
        },
      ],
      relatedToolSlugs: ['christmas-card-maker', 'holiday-poster-maker', 'thank-you-card-maker', 'qr-code-generator'],
    }
  ),

  makeStudioTool(
    'holiday-poster-maker',
    'Holiday Poster Maker',
    'Create event posters for winter markets, Canada Day, 4th of July, and community festivals.',
    'social-design',
    'Social Media & Print',
    'LayoutTemplate',
    1200,
    1600,
    'Posters',
    {
      seoTitle: 'Holiday Poster Maker – Event Flyers & Community Posters',
      seoDescription:
        'Design seasonal event posters for winter markets, national holidays, concerts, and community fairs. Free PDF & PNG downloads.',
      about: [
        'Promote local holiday markets, Bastille Day street concerts, Waitangi Day gatherings, Australia Day picnics, or neighborhood block parties with bold, structured poster layouts.',
        'Strong typographic hierarchy keeps dates, times, ticket info, and venue addresses scannable from across the street or in a crowded social feed.',
      ],
      howToUseIntro: 'Build an event poster with crisp hierarchy and QR codes.',
      steps: [
        'Choose a Poster layout from the Templates tab.',
        'Replace the headline, date/time line, and venue details.',
        'Add a feature image or festival emblem and adjust grid/dot overlays.',
        'Export a print-ready PDF for noticeboards or PNG for social feeds.',
      ],
      features: [
        'High-contrast editorial poster grids built for readability',
        'Supports custom poster dimensions including A4, US Letter, and 18x24 ratios',
        'Geometric accent panels, badges, and grid overlays',
        'Instant PNG, JPG, and PDF download',
      ],
      useCases: [
        'Christmas market and craft fair flyers',
        'National holiday community celebrations (July 4, Canada Day, Bastille Day)',
        'School concerts, PTA fundraisers, and charity drives',
        'Café and boutique seasonal schedule signs',
      ],
      examples: [
        'Cobalt & gold Winter Market Weekend poster with schedule details',
        'Canada Day lakeside concert flyer with bold Oswald headlines',
        'School holiday concert poster with QR code to ticket reservations',
      ],
      faqs: [
        {
          question: 'Can I print these posters on US Letter or A4 paper?',
          answer: 'Yes. Export as PDF and choose Fit to Page in your printer dialog, or set exact custom pixel ratios in the Design tab.',
        },
        {
          question: 'Can I include a QR code for event registration?',
          answer: 'Yes. Generate a QR code in ShareTara and place it cleanly in the bottom corner.',
        },
        {
          question: 'Can I lock background shapes while editing text?',
          answer: 'Yes. Click the lock toggle next to any layer in the layer panel.',
        },
        {
          question: 'Does this work for non-holiday community flyers?',
          answer: 'Yes. All colors, titles, and patterns are customizable for any season.',
        },
        {
          question: 'Is there any branding added to exported posters?',
          answer: 'No. Your posters export completely clean with zero ShareTara watermarks.',
        },
      ],
      relatedToolSlugs: ['holiday-banner-maker', 'party-invitation-maker', 'qr-code-generator', 'pinterest-pin-maker'],
    }
  ),

  makeStudioTool(
    'holiday-banner-maker',
    'Holiday Banner Maker',
    'Design wide horizontal banners for websites, email headers, Black Friday, and Cyber Monday.',
    'social-design',
    'Social Media & Print',
    'RectangleHorizontal',
    1600,
    600,
    'Banners',
    {
      seoTitle: 'Holiday Banner Maker – Wide Web, Email & Sale Banners',
      seoDescription:
        'Create crisp horizontal banners for websites, newsletters, Black Friday, Cyber Monday, and seasonal announcements in your browser.',
      about: [
        'Create wide-format seasonal headers for online storefronts, newsletters, club portals, and holiday announcements without wrestling with bloated desktop software.',
        'Pre-sized at 1600 x 600 px with balanced split-panel layouts, the Holiday Banner Maker keeps headlines sharp and product or lifestyle photos cleanly framed on the right.',
      ],
      howToUseIntro: 'Design a wide seasonal or promotional banner in four steps.',
      steps: [
        'Pick a wide Banner template in the Templates tab.',
        'Edit your announcement headline, promo subtext, and call-to-action line.',
        'Drop in a local product or seasonal photo in the right-hand slot.',
        'Export as lightweight JPG or crisp PNG ready for your CMS or newsletter.',
      ],
      features: [
        '1600 x 600 wide split-layout architecture built for web headers',
        'Custom pixel dimension controls for Shopify, Substack, or Mailchimp headers',
        'Clean geometric accent panels for high text legibility',
        'Fast local PNG and JPG exports',
      ],
      useCases: [
        'Black Friday & Cyber Monday storefront hero banners',
        'Email newsletter seasonal headers for international businesses',
        'School or club website holiday closure notices',
        'Memorial Day, Labor Day, and Summer Bank Holiday announcements',
      ],
      examples: [
        'Violet Horizon Black Friday announcement banner with product photo',
        'Warm winter team greeting header for December client newsletters',
        'Canada Day / Memorial Day shipping schedule notice banner',
      ],
      faqs: [
        {
          question: 'Can I customize the banner width and height for my email tool?',
          answer: 'Yes. Use the Design tab to set any exact width and height, such as 1200 x 400 or 600 x 200.',
        },
        {
          question: 'Which file format is best for email headers?',
          answer: 'JPG offers smaller file sizes for fast inbox loading, while PNG preserves sharp edges for flat typography.',
        },
        {
          question: 'Can I upload my company logo as an image layer?',
          answer: 'Yes. Upload a transparent PNG logo in the Photo tab and position it anywhere on the banner.',
        },
        {
          question: 'Are the templates safe for commercial storefronts?',
          answer: 'Yes. All templates, fonts, and geometric shapes are safe for commercial websites and newsletters.',
        },
        {
          question: 'Do my product photos stay private?',
          answer: 'Yes. All rendering happens locally inside your browser.',
        },
      ],
      relatedToolSlugs: ['facebook-cover-maker', 'youtube-thumbnail-maker', 'holiday-poster-maker', 'christmas-card-maker'],
    }
  ),

  makeStudioTool(
    'instagram-story-maker',
    'Instagram Story Maker',
    'Create full-screen 1080x1920 vertical stories with photos, gradients, and bold type.',
    'social-design',
    'Social Media & Print',
    'Smartphone',
    1080,
    1920,
    'Social Graphics',
    {
      popular: true,
      seoTitle: 'Instagram Story Maker – 1080x1920 Vertical Story Studio',
      seoDescription:
        'Design crisp 1080x1920 vertical Instagram Stories with custom photos, gradients, and fonts. Export straight to your phone with zero watermarks.',
      about: [
        'Built natively at the exact 9:16 vertical ratio (1080 x 1920 px), our Instagram Story Maker helps creators, small brands, and travelers publish polished Stories without app subscriptions.',
        'Arrange photos, gradient backdrops, bold headline callouts, and handle tags while respecting top and bottom safe zones.',
      ],
      howToUseIntro: 'Design a vertical 9:16 Story graphic right from mobile or desktop.',
      steps: [
        'Load the 1080 x 1920 Story canvas or pick a Social Graphics template.',
        'Upload photos from your camera roll and apply Warm, Cool, or Vivid filters.',
        'Customize headlines, swipe-up/link callouts, and your @handle.',
        'Download PNG or JPG, or export a looping animated GIF.',
      ],
      features: [
        'Exact 1080 x 1920 (9:16) vertical canvas framing',
        'Instant photo upload with rounded corners and drop shadows',
        'Curated gradient angles and pattern overlays',
        'Animated Surprise effects and GIF export',
      ],
      useCases: [
        'Event countdowns and weekend trip photo recaps',
        'Product drop teasers and seasonal sale announcements',
        'Quote cards, polls, and Q&A story backgrounds',
        'Holiday greetings formatted cleanly for phone screens',
      ],
      examples: [
        'Indigo gradient weekend event story with rounded photo inset',
        'Minimalist cream quote story for daily creator posts',
        'Animated sparkle New Year countdown story GIF',
      ],
      faqs: [
        {
          question: 'Will my exported Story fit Instagram and TikTok without cropping?',
          answer: 'Yes. 1080 x 1920 px is the standard 9:16 vertical resolution for Instagram Stories, Reels covers, and TikTok.',
        },
        {
          question: 'Can I pair this with custom bio text?',
          answer: 'Yes. Try our Instagram Bio Maker and Fancy Text Generator for matching profile copy.',
        },
        {
          question: 'Does it add a ShareTara logo to the corner?',
          answer: 'Never. Your exported stories are completely clean.',
        },
        {
          question: 'Can I save a Story template for weekly series?',
          answer: 'Yes. Save your layout in Drafts to update the photo and text each week.',
        },
        {
          question: 'Does it work directly in mobile Safari and Chrome?',
          answer: 'Yes. The studio scales to fit mobile screens with touch controls.',
        },
      ],
      relatedToolSlugs: ['instagram-bio-maker', 'pinterest-pin-maker', 'youtube-thumbnail-maker', 'photo-collage-maker'],
    }
  ),

  makeStudioTool(
    'facebook-cover-maker',
    'Facebook Cover Maker',
    'Design crisp 1640x624 Facebook page and profile cover banners that stay legible on mobile.',
    'social-design',
    'Social Media & Print',
    'Image',
    1640,
    624,
    'Social Graphics',
    {
      seoTitle: 'Facebook Cover Maker – Crisp Page & Profile Banner Editor',
      seoDescription:
        'Create high-resolution 1640x624 Facebook cover banners for business pages, groups, and profiles. Free browser-based PNG export.',
      about: [
        'A sharp Facebook Cover immediately communicates what your community, podcast, or local business stands for. Built at 1640 x 624 px (retina 2x safe resolution), our Facebook Cover Maker keeps key headlines centered away from profile photo overlap.',
        'Combine slate or indigo gradients with a right-aligned photo spotlight and crisp tagline typography.',
      ],
      howToUseIntro: 'Create a high-resolution Facebook banner in three minutes.',
      steps: [
        'Start with a Facebook Cover template pre-sized to 1640 x 624 px.',
        'Edit your brand title, tagline, and update schedule.',
        'Upload a team, storefront, or seasonal photo to the feature frame.',
        'Download PNG for sharpest text rendering on Facebook.',
      ],
      features: [
        'High-DPI 1640 x 624 cover dimensions for crisp desktop and mobile display',
        'Balanced text-left, photo-right composition avoiding profile avatar overlap',
        'Custom brand colors, gradients, and grid textures',
        'Local draft saving for seasonal cover refreshes',
      ],
      useCases: [
        'Local business and café Facebook Page headers',
        'Community group, HOA, and hobby club banners',
        'Author, musician, and creator profile covers',
        'Seasonal holiday cover swaps for Q4 and spring',
      ],
      examples: [
        'Slate & Indigo community page cover with group photo',
        'Minimalist studio header featuring brand tagline and schedule',
        'Winter holiday edition page banner',
      ],
      faqs: [
        {
          question: 'Why use 1640 x 624 pixels instead of 820 x 312?',
          answer: '1640 x 624 keeps the exact same aspect ratio at 2x resolution, preventing blurry compression when Facebook resizes your upload.',
        },
        {
          question: 'Should I export as PNG or JPG for Facebook covers?',
          answer: 'PNG preserves crisp text edges and gradients much better than compressed JPGs.',
        },
        {
          question: 'Can I reuse this banner for LinkedIn company covers?',
          answer: 'Yes, or adjust the pixel dimensions in the Design tab to 1128 x 191 for LinkedIn.',
        },
        {
          question: 'Can I add social handles or a website URL?',
          answer: 'Yes. Edit the bottom line layer to display your website or schedule.',
        },
        {
          question: 'Are uploaded images stored on ShareTara?',
          answer: 'No. All images remain locally in your browser.',
        },
      ],
      relatedToolSlugs: ['holiday-banner-maker', 'youtube-thumbnail-maker', 'linkedin-post-formatter', 'instagram-story-maker'],
    }
  ),

  makeStudioTool(
    'pinterest-pin-maker',
    'Pinterest Pin Maker',
    'Craft tall 1000x1500 Pinterest pins with editorial headlines, photos, and URL tags.',
    'social-design',
    'Social Media & Print',
    'Bookmark',
    1000,
    1500,
    'Social Graphics',
    {
      seoTitle: 'Pinterest Pin Maker – 1000x1500 Tall Pin Design Studio',
      seoDescription:
        'Create high-performing 2:3 Pinterest pins (1000x1500) for recipes, DIY crafts, blogs, and gift guides right in your browser.',
      about: [
        'Pinterest rewards vertical 2:3 imagery with clean, scannable headlines and warm editorial framing. Our Pinterest Pin Maker locks in the ideal 1000 x 1500 px canvas so your blog posts, DIY tutorials, and seasonal guides stand out in the feed.',
        'Pair bold serif or geometric titles with lifestyle photography and a discreet site URL footer.',
      ],
      howToUseIntro: 'Build save-worthy 2:3 Pinterest graphics in minutes.',
      steps: [
        'Open a 1000 x 1500 Pinterest Pin layout from Templates.',
        'Upload your craft, recipe, or home decor photo.',
        'Customize the headline hook, kicker label, and domain footer.',
        'Download crisp PNG or JPG ready to pin.',
      ],
      features: [
        'Recommended 2:3 vertical Pinterest ratio (1000 x 1500 px)',
        'High-legibility editorial typography with optional text background blocks',
        'Warm, vivid, and vintage photo filters',
        'Reusable project drafts for consistent blog branding',
      ],
      useCases: [
        'Food blog recipe pins and holiday baking guides',
        'DIY greeting card and gift-wrapping tutorials',
        'Seasonal home decor and travel itinerary roundups',
        'Etsy and handmade shop product showcase pins',
      ],
      examples: [
        'Warm Editorial pin: "10 Cozy Holiday Hosting Ideas"',
        'Split photo pin showcasing homemade Christmas gift tags',
        'Bold typographic checklist pin for wedding planning',
      ],
      faqs: [
        {
          question: 'Is 1000 x 1500 still the optimal Pinterest pin size?',
          answer: 'Yes. Pinterest officially recommends a 2:3 aspect ratio (1000 x 1500 px) to avoid feed truncation.',
        },
        {
          question: 'Can I duplicate a pin template for A/B testing headlines?',
          answer: 'Yes. Save your pin in Drafts, change the headline or photo, and export a second version in seconds.',
        },
        {
          question: 'Can I put a semi-transparent background behind my headline?',
          answer: 'Yes. Select any text layer and adjust its background color and padding in the Design panel.',
        },
        {
          question: 'Do you restrict commercial blogger use?',
          answer: 'No. Use your exported pins freely on blogs, shops, and client Pinterest accounts.',
        },
        {
          question: 'Can I import a project JSON across devices?',
          answer: 'Yes, via Export/Import Project JSON in the Drafts tab.',
        },
      ],
      relatedToolSlugs: ['instagram-story-maker', 'youtube-thumbnail-maker', 'holiday-poster-maker', 'photo-collage-maker'],
    }
  ),

  makeStudioTool(
    'youtube-thumbnail-maker',
    'YouTube Thumbnail Maker',
    'Build punchy 1280x720 YouTube thumbnails with bold typography and cutout-style frames.',
    'social-design',
    'Social Media & Print',
    'PlaySquare',
    1280,
    720,
    'Social Graphics',
    {
      popular: true,
      seoTitle: 'YouTube Thumbnail Maker – 1280x720 HD Thumbnail Studio',
      seoDescription:
        'Design high-contrast 1280x720 YouTube thumbnails with bold headlines, shadows, and local photo framing. Free instant PNG & JPG export.',
      about: [
        'Great videos deserve thumbnails that read clearly even at small mobile feed sizes. Built at 1280 x 720 px (16:9 HD), our YouTube Thumbnail Maker pairs high-impact condensed type, drop shadows, and vibrant accent panels.',
        'Upload a frame grab or studio headshot from your computer, adjust contrast with Vivid or Cool filters, and download an under-2MB PNG or JPG ready for YouTube Studio.',
      ],
      howToUseIntro: 'Design a crisp 16:9 YouTube thumbnail in under three minutes.',
      steps: [
        'Start with a 1280 x 720 YouTube Thumbnail layout.',
        'Upload your video still, transparent PNG cutout, or product shot.',
        'Write a short 3–5 word hook using bold Oswald or Outfit type.',
        'Add subtle shadows or accent arrows/badges and download JPG/PNG.',
      ],
      features: [
        'Standard 1280 x 720 (16:9) HD thumbnail canvas',
        'Bold display fonts with drop-shadow and background highlight controls',
        'Supports transparent PNG overlays and layered badges',
        'Instant JPG export well below YouTube’s 2MB upload limit',
      ],
      useCases: [
        'Tutorial, software review, and creator vlog thumbnails',
        'Podcast episode 16:9 video covers',
        'Gaming stream highlights and challenge thumbnails',
        'Course module and webinar preview covers',
      ],
      examples: [
        'Dark slate & indigo tutorial cover: "HOW TO DESIGN CARDS FAST"',
        'High-contrast yellow accent badge thumbnail with creator portrait',
        'Clean software walkthrough cover with screenshot inset',
      ],
      faqs: [
        {
          question: 'Will exported thumbnails stay under YouTube’s 2MB file size limit?',
          answer: 'Yes. JPG exports are crisp at 1280 x 720 and typically weigh only 150–450 KB.',
        },
        {
          question: 'Can I upload a background-removed PNG portrait of myself?',
          answer: 'Yes. Transparent PNGs preserve alpha transparency cleanly on the canvas.',
        },
        {
          question: 'Can I avoid putting text in the bottom-right corner where the timestamp sits?',
          answer: 'Yes. Our templates keep headlines on the left and upper zones away from YouTube’s duration badge.',
        },
        {
          question: 'Can I save a channel thumbnail template for every video?',
          answer: 'Yes. Save your channel layout in Drafts and swap the image and title for each upload.',
        },
        {
          question: 'Is there any watermark on exported thumbnails?',
          answer: 'Never. Every download is completely clean.',
        },
      ],
      relatedToolSlugs: ['facebook-cover-maker', 'instagram-story-maker', 'x-post-formatter', 'image-resizer-compressor'],
    }
  ),

  {
    slug: 'photo-collage-maker',
    name: 'Photo Collage Maker',
    shortDescription: 'Arrange multiple local photos into 2-up, 3-up, 4-up, 6-up, and polaroid grids.',
    category: 'image-tools',
    categoryLabel: 'Image Editing Tools',
    iconName: 'LayoutGrid',
    mode: 'collage',
    popular: true,
    seoTitle: 'Photo Collage Maker – Free Grid & Polaroid Collage Studio',
    seoDescription:
      'Create multi-photo collages in 2x2, 3x2, split, and polaroid grids right in your browser. Adjust spacing, corners, filters, and export PNG or PDF.',
    about: [
      'Turn vacation albums, family holiday highlights, or before-and-after snapshots into clean, balanced photo collages without uploading a single picture to the cloud.',
      'Choose from 6 versatile multi-photo grid layouts, customize background colors, outer padding, inner cell gap, corner roundness, and per-photo color filters, then download high-resolution PNG, JPG, or PDF prints.',
    ],
    howToUseIntro: 'Assemble a private multi-photo collage directly inside your browser.',
    steps: [
      'Select a grid layout: 2-Column Split, 3-Photo Editorial, 2x2 Classic Grid, 3x2 Gallery, or Featured Hero + 3.',
      'Click any cell to upload a photo from your device (or drop multiple photos at once).',
      'Adjust cell spacing, rounded corners, aspect ratio (Square, Portrait, Landscape), and optional caption.',
      'Apply color filters to individual cells and download as PNG, JPG, or PDF.',
    ],
    features: [
      '6 responsive grid presets from 2-up splits to 6-photo galleries',
      'Customizable spacing, corner radius, background color, and optional bottom title strip',
      'Per-cell zoom/pan positioning and color filters (Warm, Cool, B&W, Vintage)',
      'High-resolution Canvas rendering up to 2400px with instant PNG, JPG, and PDF download',
    ],
    useCases: [
      'Year-in-review holiday photo collages for Christmas and New Year cards',
      'Travel highlight grids for Instagram or printed scrapbooks',
      'Real estate, renovation, or fitness before-and-after comparisons',
      'Grandparent photo keepsake prints combining grandkids’ milestones',
    ],
    examples: [
      'Square 2x2 grid with crisp white borders and a "Summer 2026" caption',
      '3-Photo vertical Story collage for weekend trip recaps',
      '6-Photo 3x2 gallery printed as a framed keepsake PDF',
    ],
    faqs: [
      {
        question: 'Are my collage photos ever uploaded to ShareTara?',
        answer: 'No. Every image is read directly from your device via browser FileReader/ObjectURL and composited onto a local HTML5 Canvas.',
      },
      {
        question: 'Can I swap two photos between collage cells?',
        answer: 'Yes. Use the Swap / Replace controls on any photo cell or adjust framing with zoom and pan sliders.',
      },
      {
        question: 'Can I change the aspect ratio from Square to Portrait?',
        answer: 'Yes. Toggle between 1:1 Square, 4:5 Portrait, 16:9 Landscape, and 9:16 Story formats.',
      },
      {
        question: 'Can I print a high-resolution collage?',
        answer: 'Yes. Collages render at crisp HD resolution and export cleanly as both PNG and PDF.',
      },
      {
        question: 'Does it work on iPhone and Android photo libraries?',
        answer: 'Yes. Tap any cell on mobile to select photos straight from your gallery.',
      },
    ],
    privacyNote:
      'All photos selected in the Photo Collage Maker remain strictly on your device and are composited locally using the HTML5 Canvas API.',
    relatedToolSlugs: ['image-resizer-compressor', 'christmas-card-maker', 'birthday-card-maker', 'instagram-story-maker'],
  },

  {
    slug: 'image-resizer-compressor',
    name: 'Image Resizer & Compressor',
    shortDescription: 'Resize, crop, convert PNG/JPG/WebP, and compress images locally in your browser.',
    category: 'image-tools',
    categoryLabel: 'Image Editing Tools',
    iconName: 'SlidersHorizontal',
    mode: 'image-editor',
    recentlyAdded: true,
    seoTitle: 'Image Resizer & Compressor – Local PNG, JPG & WebP Converter',
    seoDescription:
      'Resize dimensions, crop aspect ratios, adjust filters, convert between PNG/JPG/WebP, and compress images 100% locally in your browser.',
    about: [
      'Prepare photos for websites, email attachments, Shopify stores, or government portals without sending private scans or photography to third-party servers.',
      'Resize by exact pixels or percentage with aspect-ratio locking, apply aspect-ratio crops, fine-tune brightness/contrast/saturation, and compare live original vs. compressed file sizes before downloading.',
    ],
    howToUseIntro: 'Resize, optimize, and convert any image locally in seconds.',
    steps: [
      'Drop or select a PNG, JPG, or WebP image from your device.',
      'Set target width/height (with optional aspect lock) or pick a quick preset (1080px, 1200px, 800px).',
      'Choose output format (WebP, JPEG, or PNG) and drag the Quality slider while watching live output KB size.',
      'Click Download Optimized Image to save straight to your device.',
    ],
    features: [
      'Exact pixel resizing with aspect-ratio lock and social/web presets',
      'Client-side PNG, JPEG, and WebP format conversion',
      'Real-time file-size comparison showing exact KB/MB savings percentage',
      'Rotate, flip, grayscale/warmth adjustments, and zero server uploads',
    ],
    useCases: [
      'Shrinking multi-megabyte smartphone photos for fast email attachments',
      'Converting heavy PNG screenshots into fast WebP blog images',
      'Preparing square 1000 x 1000 product images for e-commerce listings',
      'Resizing profile avatars and ID photos privately on your own computer',
    ],
    examples: [
      'Compressing a 4.2 MB DSLR JPEG down to a sharp 240 KB WebP at 82% quality',
      'Converting a transparent PNG graphic to clean white-background JPG',
      'Rotating and resizing a portrait photo to 1080 x 1350 for social feeds',
    ],
    faqs: [
      {
        question: 'Does ShareTara send my images to an image compression API?',
        answer: 'No. Compression and format conversion run natively inside your browser using HTML5 Canvas encoding.',
      },
      {
        question: 'Which output format produces the smallest file size?',
        answer: 'WebP typically achieves 25–40% smaller file sizes than JPEG at matching visual quality.',
      },
      {
        question: 'Are EXIF metadata tags stripped when exporting?',
        answer: 'Yes. Re-encoding through HTML5 Canvas naturally strips camera GPS and EXIF metadata, enhancing privacy.',
      },
      {
        question: 'Can I preserve transparency?',
        answer: 'Yes. Export as PNG or WebP to keep transparent backgrounds intact.',
      },
      {
        question: 'Is there a file count limit?',
        answer: 'No. Process as many images as you need locally.',
      },
    ],
    privacyNote:
      'Images are decoded and re-encoded entirely within your browser memory. Zero bytes are transmitted to external servers.',
    relatedToolSlugs: ['photo-collage-maker', 'youtube-thumbnail-maker', 'facebook-cover-maker', 'qr-code-generator'],
  },
];
