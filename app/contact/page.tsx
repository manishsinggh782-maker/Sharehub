import type { Metadata } from 'next';
import { LegalPageLayout } from '@/components/legal-page-layout';
import { ContactForm } from '@/components/contact-form';
import { SITE_NAME, SITE_URL } from '@/lib/site-config';

export const metadata: Metadata = {
  title: `Contact ${SITE_NAME} — Support, Feedback & Template Requests`,
  description: `Get in touch with the ${SITE_NAME} team for bug reports, international holiday requests, accessibility feedback, or partnership inquiries.`,
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  openGraph: {
    title: `Contact ${SITE_NAME}`,
    description: `Reach ${SITE_NAME} support or legal teams directly.`,
    url: `${SITE_URL}/contact`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `Contact ${SITE_NAME}`,
    description: `Contact ${SITE_NAME} support, copyright, or template feedback team.`,
  },
};

export default function ContactPage() {
  return (
    <LegalPageLayout
      title={`Contact ${SITE_NAME}`}
      path="/contact"
      schemaType="ContactPage"
      subtitle="Have a suggestion for a new utility tool, a regional holiday calendar addition, or a bug report? Reach out directly."
    >
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          Send a Message
        </h2>
        <p>
          Because {SITE_NAME} does not store personal user accounts or form submissions in external databases, submitting the form below validates your note locally and prepares an instant message for your email app, or you can write directly to{' '}
          <a
            href="mailto:support@pdftara.com"
            className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
          >
            support@pdftara.com
          </a>
          .
        </p>
      </section>

      <ContactForm />

      <section className="space-y-2 pt-2">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          Direct Channels
        </h2>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <strong className="text-slate-900 dark:text-white">General &amp; Product Support:</strong>{' '}
            support@pdftara.com
          </li>
          <li>
            <strong className="text-slate-900 dark:text-white">Privacy &amp; Copyright Notices:</strong>{' '}
            legal@pdftara.com
          </li>
          <li>
            <strong className="text-slate-900 dark:text-white">Official Domain:</strong>{' '}
            {SITE_URL}
          </li>
        </ul>
      </section>
    </LegalPageLayout>
  );
}
