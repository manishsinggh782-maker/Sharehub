import type { Metadata } from 'next';
import { LegalPageLayout } from '@/components/legal-page-layout';
import { SITE_NAME, SITE_URL } from '@/lib/site-config';

export const metadata: Metadata = {
  title: `Disclaimer — ${SITE_NAME}`,
  description: `Read the general disclaimer regarding accuracy of holiday dates, printable worksheets, utility outputs, and external links on ${SITE_NAME}.`,
  alternates: {
    canonical: `${SITE_URL}/disclaimer`,
  },
  openGraph: {
    title: `Disclaimer — ${SITE_NAME}`,
    description: `Important disclosures on holiday dates, browser outputs, and third-party advertisements on ${SITE_NAME}.`,
    url: `${SITE_URL}/disclaimer`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `Disclaimer — ${SITE_NAME}`,
    description: `General disclaimer for ${SITE_NAME}.`,
  },
};

export default function DisclaimerPage() {
  return (
    <LegalPageLayout
      title="Disclaimer"
      path="/disclaimer"
      subtitle={`Important notes regarding regional holiday dates, browser-rendered exports, and utility outputs on ${SITE_NAME}.`}
    >
      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          1. General Information &amp; Utility Accuracy
        </h2>
        <p>
          All tools, calculators, random generators, text formatters, and educational worksheets on {SITE_NAME} are provided for creative, educational, and informational purposes. While we verify our algorithms carefully, you should double-check critical outputs (such as QR codes, email signatures, or print dimensions) before large-scale printing or publishing.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          2. Regional &amp; Public Holiday Schedules
        </h2>
        <p>
          Our International Festival Studio calculates national and cultural observances for the United States, Canada, the United Kingdom, Australia, New Zealand, Ireland, Germany, and France using official rules and calendar formulas. Regional bank holidays or one-off royal/civic proclamations may occasionally vary by state, province, or territory.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          3. Browser Capability Variations
        </h2>
        <p>
          Advanced client-side exports—including animated video recording via MediaRecorder and native Web Share sheets—depend on your browser engine and operating system codecs. Standard PNG, JPG, and PDF downloads are supported across all modern desktop and mobile browsers.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          4. Third-Party Links &amp; Advertisements
        </h2>
        <p>
          Display of an advertisement through Google AdSense or inclusion of a reference link does not constitute an endorsement by {SITE_NAME}. Third-party products, services, and websites are governed by their own terms and privacy policies.
        </p>
      </section>
    </LegalPageLayout>
  );
}
