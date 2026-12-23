import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPageLayout } from '@/components/legal-page-layout';
import { INTERNATIONAL_COUNTRIES, SITE_NAME, SITE_TAGLINE, SITE_URL } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'About Us — Creative Studio & Utility Tools',
  description: `Learn about ${SITE_NAME} (${SITE_TAGLINE}): an international browser greeting card studio, festival calendar & 50+ privacy-first tools.`,
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  openGraph: {
    title: `About ${SITE_NAME} — International Creative Studio`,
    description: `Learn about ${SITE_NAME}, our international community coverage, and 100% browser-local privacy architecture.`,
    url: `${SITE_URL}/about`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `About ${SITE_NAME}`,
    description: `International creative studio and 46+ browser utility tools.`,
  },
};

export default function AboutPage() {
  return (
    <LegalPageLayout
      title={`About ${SITE_NAME}`}
      path="/about"
      schemaType="AboutPage"
      subtitle={`${SITE_TAGLINE} — A modern international creative studio and online utility platform built for speed, creative freedom, and strict browser-side privacy.`}
    >
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          Our Mission
        </h2>
        <p>
          {SITE_NAME} was created to replace cluttered, ad-heavy utility sites and paywalled greeting card builders with a fast, refined, privacy-first creative workspace. Whether you are designing a seasonal greeting card, resizing photography, formatting social posts, or building printable classroom worksheets, every workflow runs cleanly inside your browser.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          Designed for International Communities
        </h2>
        <p>
          Regional holidays and cultural observances vary widely across borders. {SITE_NAME} maintains curated, accurate holiday calendars and multi-layer editable templates tailored for users across eight international regions:
        </p>
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 list-disc pl-5">
          {INTERNATIONAL_COUNTRIES.map((country) => (
            <li key={country.code}>
              <strong className="text-slate-900 dark:text-white">{country.name}:</strong>{' '}
              {country.highlightOccasions.join(', ')}
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          100% Client-Side Architecture
        </h2>
        <p>
          Your photos, greeting card drafts, QR payloads, and text comparisons never touch a remote processing server. Rendering, PDF export, animated GIF encoding, and image compression execute directly on your device using native Web APIs, HTML5 Canvas, IndexedDB, and LocalStorage.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          CM Kamal Yojana 2026 Official Guide &amp; Scheme Information
        </h2>
        <p>
          Alongside creative and text utilities, {SITE_NAME} publishes clear, structured informational guides for high-interest public empowerment programs, including the{' '}
          <strong className="text-slate-900 dark:text-white">
            CM Kamal Yojana 2026 (Mukhyamantri Karmasheel Atmanirbhar Mahila Labh Yojana)
          </strong>{' '}
          launched by the Government of Uttar Pradesh.
        </p>
        <ul className="space-y-2 list-disc pl-5 text-sm">
          <li>
            <strong className="text-slate-900 dark:text-white">Financial Grant:</strong> Total Rs. 20,000 non-repayable grant released in two equal Direct Benefit Transfer (DBT) installments of Rs. 10,000 each.
          </li>
          <li>
            <strong className="text-slate-900 dark:text-white">Business Loan &amp; Training:</strong> Access to Rs. 5 Lakh to Rs. 10 Lakh collateral-free/interest-subsidized business loans and free skill training in tailoring, handloom, retail, food processing, and dairy.
          </li>
          <li>
            <strong className="text-slate-900 dark:text-white">Eligibility:</strong> Permanent women residents of Uttar Pradesh aged 18–60 years registered on the UP voter roll (EPIC or Form-6 reference), with an Aadhaar-seeded bank account (one beneficiary per family; regular government employees excluded).
          </li>
          <li>
            <strong className="text-slate-900 dark:text-white">Verified Portal Redirect:</strong> Applications and status checks must be completed directly on the official UP portal{' '}
            <a
              href="https://cmkamal.up.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-indigo-600 underline underline-offset-4 dark:text-indigo-400"
            >
              https://cmkamal.up.gov.in/
            </a>
            .
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          Explore the Platform
        </h2>
        <div className="flex flex-wrap gap-3 pt-1">
          <Link
            href="/cm-kamal-yojana-2026"
            className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            CM Kamal Yojana 2026 Guide
          </Link>
          <a
            href="https://cmkamal.up.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-indigo-200 bg-indigo-50/70 px-4 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-300"
          >
            cmkamal.up.gov.in Official Site
          </a>
          <Link
            href="/studio"
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#131622] dark:text-slate-100"
          >
            Launch Card Studio
          </Link>
          <Link
            href="/tools"
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#131622] dark:text-slate-100"
          >
            Browse All 50+ Tools
          </Link>
          <Link
            href="/festivals"
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#131622] dark:text-slate-100"
          >
            Open Festival Studio
          </Link>
        </div>
      </section>
    </LegalPageLayout>
  );
}
