import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  BadgeIndianRupee,
  Building2,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  FileText,
  GraduationCap,
  HelpCircle,
  Landmark,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { AdBanner } from '@/components/ad-banner';
import {
  DocumentChecklist,
  EligibilityChecker,
  OfficialLinkCopyButton,
} from '@/components/cm-kamal-interactive';
import { SITE_NAME, SITE_URL } from '@/lib/site-config';

const PAGE_PATH = '/cm-kamal-yojana-2026';
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;
const OFFICIAL_PORTAL = 'https://cmkamal.up.gov.in/';

export const metadata: Metadata = {
  title: 'CM Kamal Yojana 2026: Official Link & Guide',
  description:
    'CM Kamal Yojana 2026 (UP) guide: Rs 20,000 grant, Rs 5-10 lakh loan, eligibility, documents, apply steps & official cmkamal.up.gov.in portal link.',
  keywords: [
    'CM Kamal Yojana 2026',
    'cmkamal.up.gov.in',
    'CM Kamal Yojana official website',
    'CM Kamal Yojana online apply',
    'Mukhyamantri Karmasheel Atmanirbhar Mahila Labh Yojana',
    'UP CM Kamal Yojana 2026',
    'CM Kamal Yojana eligibility',
    'CM Kamal Yojana required documents',
    'CM Kamal Yojana 20000 grant',
    'CM Kamal Yojana status check',
    'CM Kamal Yojana registration link',
    'UP women entrepreneurship scheme 2026',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: 'article',
    locale: 'en_IN',
    url: PAGE_URL,
    siteName: SITE_NAME,
    title: 'CM Kamal Yojana 2026: Official Link, Eligibility & Apply Guide',
    description:
      'Complete guide to UP CM Kamal Yojana 2026 with verified official link (cmkamal.up.gov.in), Rs 20,000 grant details, loan support, eligibility, documents, and step-by-step registration.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CM Kamal Yojana 2026: Official Link & Guide',
    description:
      'Verified official portal link (cmkamal.up.gov.in), Rs 20,000 grant details, eligibility checker, documents, and online application steps.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
    },
  },
};

const QUICK_FACTS = [
  { label: 'Scheme Name', value: 'Mukhyamantri Karmasheel Atmanirbhar Mahila Labh Yojana (CM Kamal)' },
  { label: 'Launched By', value: 'Government of Uttar Pradesh' },
  { label: 'Beneficiaries', value: 'Permanent women residents of UP (18–60 years)' },
  { label: 'Direct Grant', value: 'Rs. 20,000 total (2 installments of Rs. 10,000 each)' },
  { label: 'Business Loan Support', value: 'Rs. 5 Lakh to Rs. 10 Lakh collateral-free / subsidized facility' },
  { label: 'Application Mode', value: 'Online portal or assisted via CSC / Gram Sachivalaya' },
  { label: 'Family Limit', value: 'Generally 1 eligible woman per family' },
  { label: 'Official Website', value: 'cmkamal.up.gov.in', isLink: true },
];

const APPLY_STEPS = [
  {
    step: 1,
    title: 'Open the Official Portal',
    description:
      'Go directly to the verified Government of Uttar Pradesh portal at cmkamal.up.gov.in and verify the .gov.in domain in your browser address bar before entering any details.',
  },
  {
    step: 2,
    title: 'Select Application Mode',
    description:
      'Click the "Apply Yourself" option for self-registration online. Applicants who prefer in-person help can visit a nearby Common Service Centre (CSC), Gram Sachivalaya, or municipal office.',
  },
  {
    step: 3,
    title: 'Complete Aadhaar OTP Verification',
    description:
      'Enter your 12-digit Aadhaar number, accept the verification consent, and submit the OTP delivered to your Aadhaar-linked mobile number.',
  },
  {
    step: 4,
    title: 'Fill Personal, Voter & Family ID Details',
    description:
      'Provide your UP Voter ID (EPIC) number or Form-6 application reference, residential address, marital status, social category, and verify your UP Family ID mapping.',
  },
  {
    step: 5,
    title: 'Choose Business Sector & Self-Declaration',
    description:
      'Pick your preferred self-employment sector (such as tailoring, retail, dairy, food processing, or handloom), confirm eligibility self-declarations, and submit the application.',
  },
  {
    step: 6,
    title: 'Save Acknowledgement & Track Status',
    description:
      'Download or print the registration reference number shown on screen and sent via SMS so you can track approval and DBT installment status later.',
  },
];

const ELIGIBILITY_ITEMS = [
  'Applicant must be a woman and permanent resident of Uttar Pradesh.',
  'Age must be between 18 and 60 years as per official guidelines.',
  'Name must be registered in the Uttar Pradesh voter list (Voter ID / Form-6 reference).',
  'Active Aadhaar-linked savings bank account is required for Direct Benefit Transfer (DBT).',
  'Generally limited to one eligible woman beneficiary per family.',
  'Regular salaried government employees are excluded from applying.',
];

const PRIORITY_GROUPS = [
  'Women associated with Self-Help Groups (SHGs)',
  'Widow and destitute pension recipients',
  'Women working in outsourced or contractual roles',
  'Rural and urban women launching micro-enterprises',
];

const FAQS = [
  {
    question: 'What is the official website for CM Kamal Yojana 2026?',
    answer:
      'The official website of the Uttar Pradesh CM Kamal Yojana (Mukhyamantri Karmasheel Atmanirbhar Mahila Labh Yojana) is https://cmkamal.up.gov.in/. Always check that the address ends in .up.gov.in before entering Aadhaar or bank information.',
  },
  {
    question: 'How much financial assistance is given under CM Kamal Yojana?',
    answer:
      'Eligible women receive a total direct government grant of Rs. 20,000 in two equal installments of Rs. 10,000 each. The first Rs. 10,000 helps kickstart an income-generating activity after verification, while the second Rs. 10,000 follows prescribed training or loan milestones. Beneficiaries can also explore Rs. 5 lakh to Rs. 10 lakh business loan support.',
  },
  {
    question: 'Who is eligible to apply for UP CM Kamal Yojana 2026?',
    answer:
      'Permanent women residents of Uttar Pradesh aged 18 to 60 years whose names appear on the UP voter list (or who hold a Form-6 reference) can apply. Regular government employees are not eligible, and benefits are generally capped at one woman per family.',
  },
  {
    question: 'What documents are needed for CM Kamal Yojana online registration?',
    answer:
      'Keep your Aadhaar Card (linked to an active mobile number), UP Voter ID (EPIC) or Form-6 reference receipt, active Aadhaar-seeded bank passbook details, UP Family ID information, and a recent passport-size photograph ready.',
  },
  {
    question: 'Can I apply offline if I cannot fill the online form myself?',
    answer:
      'Yes. In addition to the self-service option on cmkamal.up.gov.in, eligible applicants can receive assisted registration at local Common Service Centres (CSCs / Jan Seva Kendras), Gram Sachivalayas, or designated urban local body offices.',
  },
  {
    question: 'Is this page the official government website?',
    answer:
      'No. ShareTara is an independent informational portal providing an organized summary, checklist, and direct redirect link to the official Government of Uttar Pradesh portal at cmkamal.up.gov.in. We never collect Aadhaar numbers, bank details, or application fees.',
  },
];

export default function CmKamalYojanaPage() {
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'CM Kamal Yojana 2026', item: PAGE_URL },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'GovernmentService',
      name: 'CM Kamal Yojana 2026 (Mukhyamantri Karmasheel Atmanirbhar Mahila Labh Yojana)',
      serviceType: 'Women Entrepreneurship Grant & Self-Employment Support',
      provider: {
        '@type': 'GovernmentOrganization',
        name: 'Government of Uttar Pradesh',
        url: OFFICIAL_PORTAL,
      },
      areaServed: {
        '@type': 'State',
        name: 'Uttar Pradesh',
      },
      url: OFFICIAL_PORTAL,
      audience: {
        '@type': 'PeopleAudience',
        suggestedGender: 'female',
        suggestedMinAge: 18,
        suggestedMaxAge: 60,
      },
      description:
        'Guide to Uttar Pradesh CM Kamal Yojana 2026 offering Rs 20,000 grant in two installments, skill training, and business loan support of Rs 5 lakh to Rs 10 lakh.',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: 'How to Apply Online for CM Kamal Yojana 2026',
      description:
        'Step-by-step instructions to register on the official UP CM Kamal Yojana portal (cmkamal.up.gov.in).',
      step: APPLY_STEPS.map((s) => ({
        '@type': 'HowToStep',
        position: s.step,
        name: s.title,
        text: s.description,
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ];

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400"
      >
        <Link href="/" className="hover:text-indigo-600 dark:hover:text-indigo-400">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-medium text-slate-800 dark:text-slate-200">
          CM Kamal Yojana 2026
        </span>
      </nav>

      {/* Hero Section */}
      <header className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 dark:border-slate-800 dark:bg-[#111420]">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
          <Landmark className="h-4 w-4" />
          <span>Uttar Pradesh Government Scheme Guide · Updated December 2026</span>
        </div>

        <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          CM Kamal Yojana 2026: Official Website, Benefits &amp; Online Apply Guide
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
          The <strong className="text-slate-900 dark:text-white">Mukhyamantri Karmasheel Atmanirbhar Mahila Labh Yojana</strong> (commonly known as <strong className="text-slate-900 dark:text-white">CM Kamal Yojana 2026</strong>) supports women across Uttar Pradesh with a <strong className="text-slate-900 dark:text-white">Rs. 20,000 grant</strong> in two installments, skill training, and access to <strong className="text-slate-900 dark:text-white">Rs. 5–10 lakh</strong> business loans. Use the verified official portal link below to register or check updates securely.
        </p>

        {/* Official Redirect CTA Box */}
        <div className="mt-7 rounded-2xl border border-indigo-200 bg-indigo-50/70 p-5 dark:border-indigo-900/60 dark:bg-indigo-950/30">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1">
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                <ShieldCheck className="h-4 w-4" />
                Verified Official Portal Redirect
              </p>
              <p className="font-mono text-sm font-semibold text-slate-900 sm:text-base dark:text-white">
                {OFFICIAL_PORTAL}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Opens the Government of Uttar Pradesh website directly in a new tab. Always verify the <span className="font-semibold">.up.gov.in</span> domain.
              </p>
            </div>
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <a
                href={OFFICIAL_PORTAL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
              >
                <span>Go to Official Website</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <OfficialLinkCopyButton />
            </div>
          </div>
        </div>

        {/* Jump Links */}
        <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
          <a href="#overview" className="hover:text-indigo-600 dark:hover:text-indigo-400">Overview Table</a>
          <a href="#about-scheme" className="hover:text-indigo-600 dark:hover:text-indigo-400">About Scheme</a>
          <a href="#benefits" className="hover:text-indigo-600 dark:hover:text-indigo-400">Benefits &amp; Installments</a>
          <a href="#eligibility" className="hover:text-indigo-600 dark:hover:text-indigo-400">Eligibility Checker</a>
          <a href="#documents" className="hover:text-indigo-600 dark:hover:text-indigo-400">Documents Checklist</a>
          <a href="#how-to-apply" className="hover:text-indigo-600 dark:hover:text-indigo-400">How to Apply</a>
          <a href="#faq" className="hover:text-indigo-600 dark:hover:text-indigo-400">FAQs</a>
        </div>
      </header>

      {/* Top Ad Unit */}
      <div className="my-8">
        <AdBanner slot="cm-kamal-yojana-top" variant="top" />
      </div>

      {/* Overview Table */}
      <section id="overview" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          CM Kamal Yojana 2026: Key Highlights
        </h2>
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#111420]">
          <table className="w-full text-left text-sm">
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {QUICK_FACTS.map((fact) => (
                <tr key={fact.label} className="hover:bg-slate-50/70 dark:hover:bg-[#151928]">
                  <th
                    scope="row"
                    className="w-2/5 px-4 py-3.5 font-semibold text-slate-700 sm:w-1/3 sm:px-6 dark:text-slate-300"
                  >
                    {fact.label}
                  </th>
                  <td className="px-4 py-3.5 text-slate-900 sm:px-6 dark:text-slate-100">
                    {fact.isLink ? (
                      <a
                        href={OFFICIAL_PORTAL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-indigo-600 underline decoration-indigo-300 underline-offset-4 hover:text-indigo-700 dark:text-indigo-400"
                      >
                        {fact.value}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      fact.value
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* About CM Kamal Yojana 2026 */}
      <section id="about-scheme" className="mt-12 scroll-mt-24 space-y-5">
        <div className="space-y-2">
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            About CM Kamal Yojana 2026 (Scheme Details &amp; Covered Businesses)
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            The <strong className="text-slate-900 dark:text-white">Mukhyamantri Karmasheel Atmanirbhar Mahila Labh Yojana (CM KAMAL Yojana)</strong> is a flagship women empowerment and self-employment mission introduced by the <strong className="text-slate-900 dark:text-white">Government of Uttar Pradesh</strong>. Its core goal is to move eligible rural and urban women from financial dependency toward sustainable micro-entrepreneurship by combining direct seed capital (Rs. 20,000 DBT grant), practical sector training, and affordable expansion credit (Rs. 5–10 lakh loans).
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#111420]">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Popular Self-Employment Trades Covered
            </h3>
            <ul className="mt-3 grid grid-cols-1 gap-2 text-sm text-slate-600 sm:grid-cols-2 dark:text-slate-400">
              <li>• Tailoring &amp; Boutique Studio</li>
              <li>• Grocery / Kirana Retail Store</li>
              <li>• Dairy Farming &amp; Livestock</li>
              <li>• Food Processing &amp; Homemade Snacks</li>
              <li>• Handloom, Embroidery &amp; Crafts</li>
              <li>• Beauty Parlour &amp; Wellness Care</li>
              <li>• Stationery &amp; Photocopy Center</li>
              <li>• Local Tiffin &amp; Catering Service</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#111420]">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              How Verification &amp; Status Tracking Work
            </h3>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              <li>
                <strong className="text-slate-900 dark:text-white">1. Aadhaar e-KYC &amp; Voter Verification:</strong> Residency and identity are validated directly through Aadhaar OTP and UP Voter ID / UP Family ID records.
              </li>
              <li>
                <strong className="text-slate-900 dark:text-white">2. DBT Bank Transfer:</strong> Both Rs. 10,000 installments are credited directly into the beneficiary&apos;s NPCI/Aadhaar-seeded bank account.
              </li>
              <li>
                <strong className="text-slate-900 dark:text-white">3. Live Application Status:</strong> Track approval stages using your SMS application number directly on{' '}
                <a
                  href={OFFICIAL_PORTAL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-indigo-600 underline underline-offset-4 dark:text-indigo-400"
                >
                  cmkamal.up.gov.in
                </a>
                .
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Benefits Breakdown */}
      <section id="benefits" className="mt-12 scroll-mt-24 space-y-5">
        <div className="space-y-1.5">
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Financial Assistance, Installments &amp; Loan Benefits
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Financial support is designed as a blend of non-repayable direct grants, free skill training, and facilitated business credit for micro-enterprises.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#111420]">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400">
                <BadgeIndianRupee className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                  1st Installment
                </p>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Rs. 10,000 Seed Grant
                </h3>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Transferred directly to the beneficiary&apos;s Aadhaar-linked bank account (DBT) after application verification and initial approval to help start an income-generating activity.
            </p>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#111420]">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-400">
                <CalendarClock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                  2nd Installment
                </p>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Rs. 10,000 Follow-Up Grant
                </h3>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Disbursed after completing prescribed skill development training or qualifying milestones such as bank loan sanction, bringing the total direct grant to Rs. 20,000.
            </p>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#111420]">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-400">
                  Credit Support
                </p>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Rs. 5 Lakh – Rs. 10 Lakh Loan
                </h3>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Eligible beneficiaries scaling up small businesses can access collateral-free / interest-subsidized bank loan facilities ranging from Rs. 5 lakh up to Rs. 10 lakh in subsequent phases.
            </p>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#111420]">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-400">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-sky-700 dark:text-sky-400">
                  Capacity Building
                </p>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Free Skill Training
                </h3>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Training tailored to chosen sectors such as tailoring, handloom, retail shops, food processing, beauty services, and dairy helps women build sustainable livelihoods.
            </p>
          </article>
        </div>
      </section>

      {/* Mid Ad Unit */}
      <div className="my-10">
        <AdBanner slot="cm-kamal-yojana-mid" variant="mid" />
      </div>

      {/* Eligibility Section */}
      <section id="eligibility" className="scroll-mt-24 space-y-6">
        <div className="space-y-1.5">
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Eligibility Criteria &amp; Priority Groups
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Review the standard requirements below and use the interactive quick checker before visiting the official portal.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2 dark:border-slate-800 dark:bg-[#111420]">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Standard Conditions
            </h3>
            <ul className="mt-4 space-y-3">
              {ELIGIBILITY_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#111420]">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Priority / Inclusion Groups
              </h3>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              {PRIORITY_GROUPS.map((group) => (
                <li key={group} className="flex items-start gap-2">
                  <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
                  <span>{group}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <EligibilityChecker />
      </section>

      {/* Documents Checklist */}
      <section id="documents" className="mt-12 scroll-mt-24 space-y-5">
        <div className="space-y-1.5">
          <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-slate-900 dark:text-white">
            <FileText className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
            Required Documents for Registration
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Tick off each document below to make sure everything is ready before opening cmkamal.up.gov.in.
          </p>
        </div>

        <DocumentChecklist />
      </section>

      {/* Step-by-Step How to Apply */}
      <section id="how-to-apply" className="mt-12 scroll-mt-24 space-y-5">
        <div className="space-y-1.5">
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            How to Apply Online on cmkamal.up.gov.in
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Follow these 6 steps to complete self-registration on the official Uttar Pradesh portal without errors.
          </p>
        </div>

        <ol className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {APPLY_STEPS.map((item) => (
            <li
              key={item.step}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#111420]"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-sm font-bold text-white">
                  {item.step}
                </span>
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {item.description}
              </p>
            </li>
          ))}
        </ol>

        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-indigo-200 bg-indigo-50/70 p-6 sm:flex-row sm:items-center dark:border-indigo-900/60 dark:bg-indigo-950/30">
          <div>
            <p className="font-display text-base font-bold text-slate-900 dark:text-white">
              Ready to submit your application or check status?
            </p>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              You will be redirected safely to the official Government of Uttar Pradesh website.
            </p>
          </div>
          <a
            href={OFFICIAL_PORTAL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            <span>Open Official Portal</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* Third Ad Unit */}
      <div className="my-10">
        <AdBanner slot="cm-kamal-yojana-in-content" variant="in-content" />
      </div>

      {/* Offline Assistance & Safety Notice */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#111420]">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Offline Help &amp; Support Centers
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Applicants facing difficulty completing Aadhaar e-KYC or online form entry can visit their nearest <strong className="text-slate-900 dark:text-white">Common Service Centre (CSC / Jan Seva Kendra)</strong>, <strong className="text-slate-900 dark:text-white">Gram Sachivalaya</strong>, or designated <strong className="text-slate-900 dark:text-white">urban local body office</strong>. Official helpdesk numbers and updates are listed directly on <a href={OFFICIAL_PORTAL} target="_blank" rel="noopener noreferrer" className="font-semibold text-indigo-600 underline underline-offset-4 dark:text-indigo-400">cmkamal.up.gov.in</a>.
          </p>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-6 dark:border-amber-900/60 dark:bg-amber-950/25">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            <h2 className="font-display text-lg font-bold text-amber-950 dark:text-amber-200">
              Official Safety Disclaimer
            </h2>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-amber-900 dark:text-amber-200/90">
            This page on ShareTara is an independent informational guide and is <strong>not</strong> affiliated with the Government of Uttar Pradesh. Never share OTPs, Aadhaar numbers, or pay fees on unofficial websites. Always complete registration exclusively on <strong>https://cmkamal.up.gov.in/</strong>.
          </p>
        </div>
      </section>

      {/* FAQs */}
      <section id="faq" className="mt-12 scroll-mt-24 space-y-5">
        <div className="flex items-center gap-2">
          <HelpCircle className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm open:border-indigo-300 dark:border-slate-800 dark:bg-[#111420] dark:open:border-indigo-800"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-slate-900 dark:text-white">
                <span>{faq.question}</span>
                <ChevronRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-open:rotate-90" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Bottom Ad Unit */}
      <div className="my-10">
        <AdBanner slot="cm-kamal-yojana-bottom" variant="in-content" />
      </div>

      {/* Helpful Browser Tools */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#111420]">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          Helpful Free Tools for Document Preparation
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Prepare clean images and text directly in your browser with zero server uploads before visiting any portal.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/tools/image-resizer-compressor"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-800 hover:border-indigo-300 hover:text-indigo-700 dark:border-slate-700 dark:bg-[#0d101b] dark:text-slate-200"
          >
            Image Resizer &amp; Compressor
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/tools/photo-collage-maker"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-800 hover:border-indigo-300 hover:text-indigo-700 dark:border-slate-700 dark:bg-[#0d101b] dark:text-slate-200"
          >
            Photo Collage Maker
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/tools/qr-code-generator"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-800 hover:border-indigo-300 hover:text-indigo-700 dark:border-slate-700 dark:bg-[#0d101b] dark:text-slate-200"
          >
            QR Code Generator
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/tools"
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            Browse All Tools
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </main>
  );
}
