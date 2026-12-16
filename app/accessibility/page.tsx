import type { Metadata } from 'next';
import { LegalPageLayout } from '@/components/legal-page-layout';
import { SITE_NAME, SITE_URL } from '@/lib/site-config';

export const metadata: Metadata = {
  title: `Accessibility Statement — ${SITE_NAME}`,
  description: `Read ${SITE_NAME}'s commitment to WCAG accessibility, keyboard support, reduced motion, and high-contrast light and dark themes.`,
  alternates: {
    canonical: `${SITE_URL}/accessibility`,
  },
  openGraph: {
    title: `Accessibility Statement — ${SITE_NAME}`,
    description: `WCAG accessibility, keyboard controls, and contrast standards on ${SITE_NAME}.`,
    url: `${SITE_URL}/accessibility`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `Accessibility Statement — ${SITE_NAME}`,
    description: `Accessibility standards for ${SITE_NAME}.`,
  },
};

export default function AccessibilityPage() {
  return (
    <LegalPageLayout
      title="Accessibility Statement"
      path="/accessibility"
      subtitle={`${SITE_NAME} is committed to providing an inclusive creative studio and utility toolkit usable across assistive technologies and input devices.`}
    >
      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          1. Design &amp; Contrast Standards
        </h2>
        <p>
          We strive to align our interface with WCAG 2.1 AA guidelines. Both our Light and Deep Charcoal Dark themes are tuned for legible text contrast, distinct interactive focus states, and semantic HTML landmarks across desktop and mobile viewports.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          2. Keyboard Navigation &amp; Motion Preferences
        </h2>
        <p>
          Navigation links, search inputs, tool tabs, and modal controls support keyboard interaction. Inside the Card Studio, layers can be nudged using arrow keys, undone with keyboard shortcuts, and adjusted using numeric position, font size, and rotation controls—ensuring users never rely solely on pointer dragging. {SITE_NAME} also respects your system&apos;s reduced-motion setting.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          3. Feedback &amp; Assistance
        </h2>
        <p>
          If you encounter an accessibility barrier in any of our 46+ tools or studio tabs, please let us know at{' '}
          <a href="mailto:support@pdftara.com" className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
            support@pdftara.com
          </a>{' '}
          and specify the tool URL so we can prioritize improvements.
        </p>
      </section>
    </LegalPageLayout>
  );
}
