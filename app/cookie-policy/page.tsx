import type { Metadata } from 'next';
import { LegalPageLayout } from '@/components/legal-page-layout';
import { SITE_NAME, SITE_URL } from '@/lib/site-config';

export const metadata: Metadata = {
  title: `Cookie Policy — ${SITE_NAME}`,
  description: `Understand how ${SITE_NAME} uses local browser storage for your drafts and manages third-party Google AdSense advertising cookies with clear opt-out controls.`,
  alternates: {
    canonical: `${SITE_URL}/cookie-policy`,
  },
  openGraph: {
    title: `Cookie Policy — ${SITE_NAME}`,
    description: `Cookie categories, browser-local storage, and Google AdSense opt-out instructions for ${SITE_NAME}.`,
    url: `${SITE_URL}/cookie-policy`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `Cookie Policy — ${SITE_NAME}`,
    description: `How cookies and local browser storage work on ${SITE_NAME}.`,
  },
};

export default function CookiePolicyPage() {
  return (
    <LegalPageLayout
      title="Cookie Policy"
      path="/cookie-policy"
      subtitle={`Clear explanation of how ${SITE_NAME} uses browser-local storage for your creative workspace and how third-party Google AdSense cookies may operate.`}
    >
      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          1. Strictly Necessary &amp; Functional Local Storage
        </h2>
        <p>
          To run our creative tools smoothly without forcing user logins, {SITE_NAME} stores lightweight workspace preferences inside your browser&apos;s LocalStorage and IndexedDB:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Theme preference (Light or Deep Charcoal Dark mode).</li>
          <li>Saved greeting card projects, custom drafts, and template favorites.</li>
          <li>Recently copied emojis, symbols, and locally recorded puzzle or typing personal bests.</li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          2. Google AdSense &amp; Advertising Cookies
        </h2>
        <p>
          When advertisements served by Google AdSense are enabled on {SITE_NAME}, Google and its certified third-party ad partners may place or read advertising cookies in your browser to measure ad performance, limit repetitive ad impressions, prevent click fraud, and—where permitted by your regional consent choices—display relevant ads.
        </p>
        <p>
          These cookies never gain access to photos, greeting card text, QR payloads, or local files you edit inside our HTML5 Canvas studios.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          3. How to Manage, Opt Out, or Clear Cookies
        </h2>
        <p>
          You can opt out of personalized Google advertising via{' '}
          <a
            href="https://adssettings.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
          >
            Google Ads Settings
          </a>{' '}
          or manage participating ad networks at{' '}
          <a
            href="https://www.aboutads.info/choices/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
          >
            aboutads.info/choices
          </a>
          . You may also block third-party cookies or clear site storage for {SITE_URL} at any time in your browser&apos;s Privacy &amp; Security settings.
        </p>
      </section>
    </LegalPageLayout>
  );
}
