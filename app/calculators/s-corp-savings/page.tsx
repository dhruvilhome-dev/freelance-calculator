import type { Metadata } from "next";
import Link from "next/link";
import SCorpCalculator from "../../../components/calculators/SCorpCalculator";
import AuthorBio from "../../../components/AuthorBio";

export const metadata: Metadata = {
  title: "S-Corp vs. Sole Proprietor Tax Savings Calculator (Form 2553)",
  description:
    "Calculate whether electing S-Corporation taxation saves self-employment taxes after modeling reasonable W-2 officer salary, FICA, QBI 20% impact, and payroll/CPA costs.",
  alternates: {
    canonical: "https://www.freelancecalcsuite.online/calculators/s-corp-savings",
  },
};

export default function SCorpCalculatorPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "S-Corp vs. Sole Proprietor Tax Savings Calculator",
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    url: "https://www.freelancecalcsuite.online/calculators/s-corp-savings",
  };

  return (
    <div className="min-h-screen px-4 py-10 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="mx-auto max-w-6xl space-y-12">
        <nav className="flex items-center gap-2 text-xs font-semibold text-slate-400">
          <Link href="/" className="hover:text-cyan-300">Home</Link>
          <span>/</span>
          <Link href="/calculators" className="hover:text-cyan-300">Calculators</Link>
          <span>/</span>
          <span className="text-slate-200">S-Corp Savings Model</span>
        </nav>

        <header className="max-w-3xl space-y-3">
          <span className="inline-flex rounded-full border border-rose-400/20 bg-rose-400/10 px-3 py-1 text-xs font-semibold text-rose-300">
            IRS Form 2553 Comparison
          </span>
          <h1 className="page-title text-3xl font-bold tracking-tight text-white sm:text-4xl">
            S-Corp vs. Sole Proprietor / LLC Tax Savings Calculator
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-slate-300">
            Test your exact net profit and reasonable compensation salary to see when an S-Corporation election beats sole proprietorship—after accounting for the reduced Section 199A QBI base and annual payroll/1120-S compliance costs.
          </p>
        </header>

        <SCorpCalculator />

        <div className="mx-auto max-w-4xl space-y-8 text-sm leading-relaxed text-slate-300">
          <section className="theme-card rounded-3xl border border-white/10 bg-slate-900/80 p-7 space-y-4">
            <h2 className="text-xl font-bold text-white">Why the QBI Deduction Changes the S-Corp Breakeven</h2>
            <p>
              Many simplified S-Corp calculators ignore a critical tax trade-off: under{" "}
              <a href="https://www.irs.gov/newsroom/qualified-business-income-deduction" target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline">
                IRC Section 199A (QBI)
              </a>, your 20% QBI deduction applies to your <strong>K-1 pass-through business profit</strong>—<strong>not</strong> your W-2 officer salary. Meanwhile, a Sole Proprietor gets the 20% QBI deduction on net profit minus half of SE tax.
            </p>
            <p>
              Our model accounts for both FICA savings on shareholder distributions and the slight QBI reduction, plus annual payroll software and{" "}
              <a href="https://www.irs.gov/forms-pubs/about-form-2553" target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline">
                IRS Form 2553
              </a>{" "}
              / Form 1120-S tax preparation overhead. Read our full{" "}
              <Link href="/guides/s-corp-election-freelancers" className="text-cyan-400 underline">
                S-Corp Election Guide
              </Link>.
            </p>
          </section>

          <AuthorBio
            lastUpdated="2026 & 2027 Tax Years"
            irsCitations="IRS Form 2553, Form 1120-S, IRC §199A & §3121"
          />
        </div>
      </div>
    </div>
  );
}
