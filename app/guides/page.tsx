import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import AuthorBio from "../../components/AuthorBio";
import GuidesExplorer, { type GuideCatalogItem } from "../../components/GuidesExplorer";

export const metadata: Metadata = {
  title: "Freelance Tax & Financial Guides — 1099 Contractor Playbooks",
  description:
    "In-depth, IRS-referenced financial guides covering quarterly estimated taxes, Schedule C deductions, dual W-2 + 1099 filing, S-Corp elections, multi-state remote taxes, and audit recordkeeping.",
  alternates: {
    canonical: "https://www.freelancecalcsuite.online/guides",
  },
  openGraph: {
    title: "Freelance Tax & Financial Guides",
    description:
      "Practical tax planning and pricing strategy guides for US freelancers, contractors, and solo consultants.",
    url: "https://www.freelancecalcsuite.online/guides",
    type: "website",
  },
};

export default function GuidesPage() {
  const guides: GuideCatalogItem[] = [
    {
      slug: "quarterly-estimated-taxes",
      title: "Quarterly Estimated Taxes (IRS Form 1040-ES & Safe Harbor)",
      description:
        "Master the 4 annual IRS payment deadlines, 90% vs. 100%/110% Safe Harbor rules to avoid Form 2210 penalties, and step-by-step IRS Direct Pay instructions.",
      category: "Tax Compliance",
      readTime: "10 min read",
      badgeColor: "bg-cyan-400/10 text-cyan-300 border-cyan-400/20",
    },
    {
      slug: "freelance-tax-deductions",
      title: "The Ultimate Schedule C Tax Deductions Checklist",
      description:
        "Explore legitimate IRC §162 write-offs: home office rules, Section 179 equipment expensing, 2026 & 2027 business mileage, health insurance, and retirement shelters.",
      category: "Tax Deductions",
      readTime: "12 min read",
      badgeColor: "bg-emerald-400/10 text-emerald-300 border-emerald-400/20",
    },
    {
      slug: "1099-vs-w2-tax-difference",
      title: "1099 Contractor vs. W-2 Employee: Tax & Rate Multiplier",
      description:
        "Break down the real compensation gap between employee salary and 1099 revenue, factoring in SECA 15.3%, health benefits, 401(k) match, PTO, and QBI.",
      category: "Pricing & Strategy",
      readTime: "10 min read",
      badgeColor: "bg-violet-400/10 text-violet-300 border-violet-400/20",
    },
    {
      slug: "dual-w2-and-1099-income-taxes",
      title: "Dual W-2 + 1099 Side-Income Tax Coordination Guide",
      description:
        "How W-2 wages interact with the Social Security wage cap ($184,500 in 2026), Additional Medicare Tax, and using W-4 extra withholding instead of 1040-ES vouchers.",
      category: "Tax Compliance",
      readTime: "10 min read",
      badgeColor: "bg-cyan-400/10 text-cyan-300 border-cyan-400/20",
    },
    {
      slug: "s-corp-election-freelancers",
      title: "S-Corp Election (Form 2553): Salary Split & QBI Trade-Offs",
      description:
        "The reasonable compensation vs. shareholder distribution split, payroll/1120-S admin costs, and how the Section 199A QBI deduction changes your breakeven profit.",
      category: "Business Structure",
      readTime: "11 min read",
      badgeColor: "bg-rose-400/10 text-rose-300 border-rose-400/20",
    },
    {
      slug: "llc-vs-sole-proprietor-vs-scorp",
      title: "Sole Proprietor vs. Single-Member LLC vs. S-Corp Comparison",
      description:
        "Compare legal liability protection, IRS tax forms, state franchise fees, QBI treatment, and compliance complexity at every freelance revenue milestone.",
      category: "Business Structure",
      readTime: "11 min read",
      badgeColor: "bg-rose-400/10 text-rose-300 border-rose-400/20",
    },
    {
      slug: "self-employed-retirement-plans",
      title: "Self-Employed Retirement: Solo 401(k), SEP-IRA & SIMPLE IRA",
      description:
        "Compare 2026 & 2027 contribution caps ($72,000 in 2026; $75,000 in 2027), employee vs. employer math, catch-up rules, and year-end setup deadlines.",
      category: "Retirement Planning",
      readTime: "10 min read",
      badgeColor: "bg-blue-400/10 text-blue-300 border-blue-400/20",
    },
    {
      slug: "home-office-deduction-rules",
      title: "Home Office Deduction Rules (IRC §280A & Form 8829)",
      description:
        "The IRS exclusive and regular use test explained, simplified $5/sq ft vs. actual expense comparison, and how to document workspace square footage.",
      category: "Tax Deductions",
      readTime: "9 min read",
      badgeColor: "bg-emerald-400/10 text-emerald-300 border-emerald-400/20",
    },
    {
      slug: "freelance-health-insurance-deduction",
      title: "Self-Employed Health Insurance Deduction (IRC §162(l))",
      description:
        "How to deduct 100% of medical, dental, and vision premiums above the line on Form 1040 Schedule 1, including ACA marketplace and spouse-plan eligibility limits.",
      category: "Tax Deductions",
      readTime: "9 min read",
      badgeColor: "bg-emerald-400/10 text-emerald-300 border-emerald-400/20",
    },
    {
      slug: "california-state-taxes-freelancers",
      title: "California Freelance Taxes: FTB Brackets, LLC Fee & AB5",
      description:
        "Franchise Tax Board 540-ES deadlines, progressive brackets up to 13.3%, the $800 annual LLC tax, AB 150 PTE election, and AB5 contractor rules.",
      category: "State Taxes",
      readTime: "11 min read",
      badgeColor: "bg-amber-400/10 text-amber-300 border-amber-400/20",
    },
    {
      slug: "remote-freelancer-multi-state-taxes",
      title: "Remote Freelancers & Multi-State Tax Nexus Guide",
      description:
        "Navigate state domicile vs. nonresident sourcing, New York's Convenience of the Employer rule, threshold days, and avoiding double taxation via state tax credits.",
      category: "State Taxes",
      readTime: "10 min read",
      badgeColor: "bg-amber-400/10 text-amber-300 border-amber-400/20",
    },
    {
      slug: "freelance-expense-recordkeeping-audit-guide",
      title: "IRS Bookkeeping, Receipt Retention & Audit-Proofing Guide",
      description:
        "Under IRC §6001, learn how long to keep tax records, how to structure separate business banking, log business mileage, and avoid common Schedule C audit triggers.",
      category: "Tax Compliance",
      readTime: "10 min read",
      badgeColor: "bg-cyan-400/10 text-cyan-300 border-cyan-400/20",
    },
  ];

  const collectionLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Freelance Tax & Financial Guides",
    description:
      "Comprehensive financial guides covering freelance quarterly estimated taxes, Schedule C deductions, dual W-2/1099 coordination, S-Corp elections, and state taxes.",
    url: "https://www.freelancecalcsuite.online/guides",
    publisher: {
      "@type": "Organization",
      name: "Freelance Calc Suite",
      url: "https://www.freelancecalcsuite.online",
    },
  };

  return (
    <div className="min-h-screen px-4 py-12 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionLd) }}
      />
      <div className="mx-auto max-w-5xl">
        <div className="border-b border-white/10 pb-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3.5 py-1 text-xs font-semibold text-cyan-300">
            <span>Knowledge Hub</span>
          </div>
          <h1 className="page-title mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Freelance Tax &amp; Financial Guides
          </h1>
          <p className="mt-3 text-base text-slate-300 max-w-3xl leading-relaxed">
            Practical, IRS-referenced playbooks covering quarterly taxes, Schedule C write-offs, business entity selection, dual W-2 + 1099 income, and multi-state remote contracting.
          </p>
        </div>

        <Suspense fallback={<div className="mt-8 text-xs text-slate-400">Loading guides...</div>}>
          <GuidesExplorer guides={guides} />
        </Suspense>

        <AuthorBio
          lastUpdated="2026 & 2027 Tax Years"
          irsCitations="IRS Rev. Proc. 2025-32 (2026), Rev. Proc. 2026-35 (2027), Notice 2025-67 / 2026-66, Form 1040-ES & IRC §1401"
        />

        <div className="theme-card mt-12 rounded-3xl border border-white/10 bg-gradient-to-r from-cyan-950/40 via-slate-900 to-blue-950/40 p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-white">Model your own 2026 &amp; 2027 numbers</h3>
            <p className="mt-1 text-xs text-slate-300">
              Run interactive projections across 50 states, compare 1099 vs. W-2 offers, or test S-Corp savings.
            </p>
          </div>
          <Link
            href="/calculators"
            className="shrink-0 rounded-2xl bg-cyan-400 px-6 py-3 text-xs font-bold text-slate-950 shadow-lg hover:bg-cyan-300 transition-colors"
          >
            Explore All Calculators &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
