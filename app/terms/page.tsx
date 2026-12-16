import type { Metadata } from 'next';
import { LegalPageLayout } from '@/components/legal-page-layout';
import { SITE_NAME, SITE_URL } from '@/lib/site-config';

export const metadata: Metadata = {
  title: `Terms & Conditions — ${SITE_NAME}`,
  description: `Review the Terms and Conditions for using ${SITE_NAME}'s greeting card studio, templates, and browser-based creative utilities.`,
  alternates: {
    canonical: `${SITE_URL}/terms`,
  },
  openGraph: {
    title: `Terms & Conditions — ${SITE_NAME}`,
    description: `Terms governing personal and commercial output on ${SITE_NAME}.`,
    url: `${SITE_URL}/terms`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `Terms & Conditions — ${SITE_NAME}`,
    description: `Terms governing use of ${SITE_NAME}.`,
  },
};

export default function TermsPage() {
  return (
    <LegalPageLayout
      title="Terms & Conditions"
      path="/terms"
      subtitle={`Please read these terms carefully before using ${SITE_NAME} (${SITE_URL}).`}
    >
      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          1. Acceptance of Terms
        </h2>
        <p>
          By accessing or using {SITE_NAME}, you agree to comply with these Terms &amp; Conditions and all applicable local, national, and international laws. If you do not agree with these terms, please discontinue use of the platform.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          2. Permitted Use of Studio &amp; Templates
        </h2>
        <p>
          You may use {SITE_NAME}&apos;s greeting card maker, customizable templates, worksheets, social formatters, and browser utilities for personal, educational, and commercial creative output. You may not resell or redistribute raw {SITE_NAME} template collections as competing template marketplaces without written permission.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          3. User Responsibility for Local Content
        </h2>
        <p>
          Because all processing occurs locally in your browser, you retain sole ownership and legal responsibility for any photos, graphics, text, QR payloads, or designs you upload, customize, or share. Ensure you hold appropriate rights to any third-party photographs or trademarks you place into a design.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          4. Advertising &amp; External Websites
        </h2>
        <p>
          {SITE_NAME} may display clearly labeled advertisements powered by Google AdSense to support free access to our creative studios and tools. Clicking an advertisement or third-party link directs you to external sites operated independently of {SITE_NAME}.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          5. Service Availability &amp; Changes
        </h2>
        <p>
          {SITE_NAME} is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis. We continuously improve tools, update international holiday calendars, and refine browser export capabilities, and we reserve the right to modify or update features at any time.
        </p>
      </section>
    </LegalPageLayout>
  );
}
