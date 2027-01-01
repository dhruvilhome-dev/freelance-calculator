import type { Metadata } from "next";
import Link from "next/link";
import QuarterlyTaxCalculator from "../../../components/calculators/QuarterlyTaxCalculator";
import AuthorBio from "../../../components/AuthorBio";

export const metadata: Metadata = {
  title: "Quarterly Estimated Tax Calculator (IRS Form 1040-ES Safe Harbor)",
  description:
    "Calculate your 2026 & 2027 IRS Form 1040-ES quarterly tax payments with 90% current-year and 100%/110% prior-year Safe Harbor checks plus W-2 withholding offsets.",
  alternates: {
    canonical: "https://www.freelancecalcsuite.online/calculators/quarterly-taxes",
  },
};

export default function QuarterlyTaxCalculatorPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "IRS Form 1040-ES Quarterly Estimated Tax Calculator",
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    url: "https://www.freelancecalcsuite.online/calculators/quarterly-taxes",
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
          <span className="text-slate-200">Quarterly 1040-ES Estimator</span>
        </nav>

        <header className="max-w-3xl space-y-3">
          <span className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300">
            IRS Form 1040-ES Safe Harbor
          </span>
          <h1 className="page-title text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Quarterly Estimated Tax &amp; Safe Harbor Calculator
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-slate-300">
            Avoid IRS Form 2210 underpayment penalties by computing the exact minimum quarterly installment required under the 90% current-year rule or the 100%/110% prior-year Safe Harbor provision.
          </p>
        </header>

        <QuarterlyTaxCalculator />

        <div className="mx-auto max-w-4xl space-y-8 text-sm leading-relaxed text-slate-300">
          <section className="theme-card rounded-3xl border border-white/10 bg-slate-900/80 p-7 space-y-4">
            <h2 className="text-xl font-bold text-white">Understanding IRS Safe Harbor Protection</h2>
            <p>
              Under{" "}
              <a href="https://www.irs.gov/forms-pubs/about-form-1040-es" target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline">
                IRS Form 1040-ES
              </a>{" "}
              and{" "}
              <a href="https://www.irs.gov/taxtopics/tc306" target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline">
                IRS Tax Topic 306
              </a>, you generally avoid underpayment penalties if your combined withholding and timely quarterly payments cover at least the <strong>smaller</strong> of:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-slate-300">
              <li><strong>90% of your current year&apos;s total federal tax</strong> (income tax + self-employment tax), OR</li>
              <li><strong>100% of your prior year&apos;s total tax</strong> (Form 1040 Line 24), increasing to <strong>110%</strong> if your prior-year Adjusted Gross Income exceeded $150,000 ($75,000 if Married Filing Separately).</li>
            </ul>
            <p className="pt-2 text-xs text-slate-400">
              See payment instructions in our{" "}
              <Link href="/guides/quarterly-estimated-taxes" className="text-cyan-400 underline">
                Complete Quarterly Estimated Taxes Guide
              </Link>.
            </p>
          </section>

          <AuthorBio
            lastUpdated="2026 & 2027 Tax Years"
            irsCitations="IRS Form 1040-ES, Publication 505 & IRC §6654"
          />
        </div>
      </div>
    </div>
  );
}
