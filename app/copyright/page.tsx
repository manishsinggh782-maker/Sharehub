import type { Metadata } from 'next';
import { LegalPageLayout } from '@/components/legal-page-layout';
import { SITE_NAME, SITE_URL } from '@/lib/site-config';

export const metadata: Metadata = {
  title: `Copyright Policy — ${SITE_NAME}`,
  description: `Learn about intellectual property rights, template licensing, and copyright takedown procedures for ${SITE_NAME}.`,
  alternates: {
    canonical: `${SITE_URL}/copyright`,
  },
  openGraph: {
    title: `Copyright Policy — ${SITE_NAME}`,
    description: `Intellectual property guidelines and ownership of user exports on ${SITE_NAME}.`,
    url: `${SITE_URL}/copyright`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `Copyright Policy — ${SITE_NAME}`,
    description: `Copyright & template ownership policy for ${SITE_NAME}.`,
  },
};

export default function CopyrightPage() {
  return (
    <LegalPageLayout
      title="Copyright Policy"
      path="/copyright"
      subtitle={`Intellectual property guidelines for ${SITE_NAME} templates, software, and user-created designs.`}
    >
      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          1. Original Templates &amp; Platform Assets
        </h2>
        <p>
          The {SITE_NAME} brand identity, interface design, multi-layer template layouts, original wish presets, and client-side software code are protected by applicable copyright and intellectual property laws. All multi-layer templates included in the studio are original compositions created for {SITE_NAME} users.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          2. Ownership of Your Exported Creations
        </h2>
        <p>
          Cards, invitations, social graphics, collages, and worksheets that you customize and export using {SITE_NAME} may be freely shared with family, friends, classrooms, and clients. You retain full ownership of any personal photography or custom copy you add locally inside the editor.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          3. Copyright Inquiries
        </h2>
        <p>
          If you believe any content on {SITE_NAME} infringes an intellectual property right, please email{' '}
          <a href="mailto:legal@pdftara.com" className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
            legal@pdftara.com
          </a>{' '}
          with the specific URL and supporting ownership details so we can review promptly.
        </p>
      </section>
    </LegalPageLayout>
  );
}
