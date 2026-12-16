import type { Metadata } from 'next';
import { LegalPageLayout } from '@/components/legal-page-layout';
import { SITE_NAME, SITE_URL } from '@/lib/site-config';

export const metadata: Metadata = {
  title: `Privacy Policy — ${SITE_NAME}`,
  description: `Read ${SITE_NAME}'s Google AdSense compliant privacy policy. Creative editing runs 100% locally in your browser without file uploads, with clear cookie and opt-out controls.`,
  alternates: {
    canonical: `${SITE_URL}/privacy-policy`,
  },
  openGraph: {
    title: `Privacy Policy — ${SITE_NAME}`,
    description: `How ${SITE_NAME} protects browser-local user creations and complies with Google AdSense, GDPR, and CCPA privacy standards.`,
    url: `${SITE_URL}/privacy-policy`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `Privacy Policy — ${SITE_NAME}`,
    description: `${SITE_NAME} Privacy Policy: local browser processing and Google AdSense disclosure.`,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      path="/privacy-policy"
      subtitle={`${SITE_NAME} (${SITE_URL}) is engineered so your photos, greeting card designs, and utility inputs never leave your browser.`}
    >
      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          1. Zero File Uploads &amp; Local Browser Processing
        </h2>
        <p>
          Every creative studio tool, image resizer, photo collage maker, QR generator, text diff checker, and greeting card designer on {SITE_NAME} executes strictly on your device using client-side JavaScript, HTML5 Canvas, and Web APIs. We do not upload, transmit, store, or inspect the photos, documents, passwords, WiFi credentials, or messages you process inside our tools, and no personal creative files are ever shared with advertising networks.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          2. Local Browser Storage (IndexedDB &amp; LocalStorage)
        </h2>
        <p>
          To provide features such as saving card drafts, bookmarking favorite templates, remembering your light or dark theme preference, and tracking local puzzle or typing scores, {SITE_NAME} stores workspace data exclusively inside your browser&apos;s IndexedDB and LocalStorage. This local data stays on your device and can be deleted at any time from your browser settings or within the Studio Drafts tab.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          3. Google AdSense &amp; Third-Party Advertising Disclosure
        </h2>
        <p>
          To keep {SITE_NAME}&apos;s creative tools and templates free for everyone, we partner with <strong>Google AdSense</strong> and certified third-party advertising vendors to display advertisements on public pages.
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong>Use of Advertising Cookies:</strong> Third-party vendors, including Google, use cookies (such as the DoubleClick / Google advertising cookie) to serve ads based on a visitor&apos;s prior visits to {SITE_NAME} or other websites on the internet.
          </li>
          <li>
            <strong>Personalized vs. Non-Personalized Ads:</strong> Google&apos;s use of advertising cookies enables it and its partners to serve personalized ads based on your interests, or non-personalized contextual ads where required by regional consent rules.
          </li>
          <li>
            <strong>Opt-Out Choices:</strong> Visitors may opt out of personalized advertising at any time by visiting{' '}
            <a
              href="https://adssettings.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
            >
              Google Ads Settings
            </a>{' '}
            or by opting out of a third-party vendor&apos;s use of cookies via{' '}
            <a
              href="https://www.aboutads.info/choices/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
            >
              www.aboutads.info/choices
            </a>
            .
          </li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          4. Server Access Logs &amp; Infrastructure Security
        </h2>
        <p>
          {SITE_NAME} does not require user accounts or registration. Standard web server logs (such as anonymized IP addresses, browser user-agent headers, timestamps, and HTTP status codes) may be processed temporarily by our hosting infrastructure (Vercel) solely to deliver pages reliably, prevent abuse, and maintain uptime.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          5. Regional Privacy Rights (GDPR / UK GDPR &amp; CCPA / CPRA)
        </h2>
        <p>
          If you reside in the European Economic Area (EEA), the United Kingdom, Switzerland, or US states such as California, you have rights regarding personal data processed via advertising cookies, including the right to request non-personalized ads, withdraw consent, or opt out of the sharing of browsing identifiers for cross-context behavioral advertising through Google&apos;s Consent Management controls and your browser settings.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          6. Children&apos;s Privacy (COPPA Notice)
        </h2>
        <p>
          {SITE_NAME} does not knowingly collect personally identifiable information from children under the age of 13 (or the applicable digital age of consent in your jurisdiction). Because our creative tools do not require sign-ups or store user uploads on our servers, no child accounts exist on our platform.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          7. Contact for Privacy Questions
        </h2>
        <p>
          If you have any questions about this Privacy Policy, Google AdSense advertising compliance, or your privacy rights, please contact us at{' '}
          <a href="mailto:legal@pdftara.com" className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
            legal@pdftara.com
          </a>{' '}
          or{' '}
          <a href="mailto:support@pdftara.com" className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
            support@pdftara.com
          </a>
          .
        </p>
      </section>
    </LegalPageLayout>
  );
}
