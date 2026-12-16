export type FaqCategory =
  | 'Card Studio & Exports'
  | 'International Holidays'
  | 'Tools & Editing'
  | 'Privacy & AdSense Policy';

export interface FaqEntry {
  category: FaqCategory;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqEntry[] = [
  {
    category: 'Card Studio & Exports',
    question: 'How do I make a New Year 2027 greeting card with tap-to-open envelope animation?',
    answer:
      'Open the New Year 2027 Card Maker or launch ShareTara Studio, pick a Ready Template preset such as Royal Gold or Golden Skyline Champagne, toggle between Cover and Opened views, customize recipient names and wishes, and export as PNG, JPG, PDF, Animated GIF, or Video.',
  },
  {
    category: 'Card Studio & Exports',
    question: 'Does ShareTara add watermarks to exported greeting cards or collages?',
    answer:
      'No. Every PNG, JPG, print-ready PDF, animated GIF, and video clip exported from ShareTara is completely watermark-free and ready for personal sharing or home printing.',
  },
  {
    category: 'Card Studio & Exports',
    question: 'Can I save my card project and continue editing later?',
    answer:
      'Yes. Click Save Draft in the Studio Drafts tab to store your full layer hierarchy locally inside your browser IndexedDB/LocalStorage, or export a portable .sharetara.json project file to transfer designs between devices.',
  },
  {
    category: 'Card Studio & Exports',
    question: 'How does tap-to-open Surprise & Envelope mode work?',
    answer:
      'In the Card Studio you can switch between the sealed foil Cover preview and the Opened card stage, trigger celebration sparkles, confetti, snow, or hearts, and replay the envelope opening reveal before recording a GIF or sharing a link.',
  },
  {
    category: 'International Holidays',
    question: 'Which countries and regional calendars does ShareTara support?',
    answer:
      'ShareTara is designed exclusively for international audiences across the United States, Canada, the United Kingdom, Australia, New Zealand, Ireland, Germany, and France—accurately distinguishing regional observances like October Canadian Thanksgiving vs. November US Thanksgiving, UK Mothering Sunday, ANZAC Day, Waitangi Day, and Boxing Day.',
  },
  {
    category: 'International Holidays',
    question: 'Are holiday countdown dates calculated automatically for each year?',
    answer:
      'Yes. ShareTara’s local holiday engine resolves fixed dates and rule-based holidays (such as floating Monday bank holidays, Mother’s Day, Father’s Day, Easter, and Thanksgiving) dynamically against your device clock.',
  },
  {
    category: 'Tools & Editing',
    question: 'Do image resizing, compression, and photo collages run without uploading files?',
    answer:
      'Yes. All image transformations—resizing to Instagram, YouTube, or LinkedIn dimensions, adjusting brightness/contrast/saturation, generating collages, and encoding WebP/JPG/PNG files—execute via local HTML5 Canvas APIs right in your browser tab.',
  },
  {
    category: 'Tools & Editing',
    question: 'What QR code types and customization options are supported?',
    answer:
      'You can create scannable QR codes for Website URLs, WiFi network logins (WPA/WEP/Open), Contact vCards, or custom text, customize foreground/background colors, add a framed SCAN ME banner, and download high-resolution PNG or vector SVG files.',
  },
  {
    category: 'Tools & Editing',
    question: 'Can I use ShareTara utilities on iOS, Android, and desktop browsers?',
    answer:
      'Yes. Every creative studio and utility page is built mobile-first with responsive controls, touch-friendly sizing, and both high-contrast Light and Deep Charcoal Dark modes.',
  },
  {
    category: 'Privacy & AdSense Policy',
    question: 'How does ShareTara protect user photos and personal files?',
    answer:
      'ShareTara operates on a strict zero-server-upload model for user creative content. Uploaded photos, WiFi passwords placed in QR codes, text comparisons, and card drafts remain strictly on your local device.',
  },
  {
    category: 'Privacy & AdSense Policy',
    question: 'How does Google AdSense advertising work on ShareTara?',
    answer:
      'To keep all 46+ creative tools and 250+ templates free to use, ShareTara may display advertisements served by Google AdSense and certified third-party ad partners. Advertising partners may use standard cookies or device identifiers to deliver relevant ads in accordance with your regional consent preferences.',
  },
  {
    category: 'Privacy & AdSense Policy',
    question: 'How can visitors opt out of personalized Google advertising?',
    answer:
      'You can manage or opt out of personalized ads at any time by visiting Google Ads Settings (https://adssettings.google.com) or the Digital Advertising Alliance opt-out portal (https://www.aboutads.info/choices/). For details, read our Privacy Policy and Cookie Policy.',
  },
];
