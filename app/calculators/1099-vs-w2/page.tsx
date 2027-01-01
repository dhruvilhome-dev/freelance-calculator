import type { Metadata } from "next";
import Link from "next/link";
import W2Vs1099Calculator from "../../../components/calculators/W2Vs1099Calculator";
import AuthorBio from "../../../components/AuthorBio";

export const metadata: Metadata = {
  title: "1099 vs. W-2 Hourly Rate & Compensation Calculator (2026 & 2027)",
  description:
    "Convert any W-2 salary and benefits package into your true break-even 1099 freelance hourly rate, factoring in SECA 15.3%, health insurance, 401(k) match, PTO, and 20% QBI.",
  alternates: {
    canonical: "https://www.freelancecalcsuite.online/calculators/1099-vs-w2",
  },
};

export default function W2Vs1099CalculatorPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "1099 vs. W-2 Compensation Equivalent Calculator",
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    url: "https://www.freelancecalcsuite.online/calculators/1099-vs-w2",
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
          <span className="text-slate-200">1099 vs. W-2 Converter</span>
        </nav>

        <header className="max-w-3xl space-y-3">
          <span className="inline-flex rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1 text-xs font-semibold text-violet-300">
            Compensation Parity Engine
          </span>
          <h1 className="page-title text-3xl font-bold tracking-tight text-white sm:text-4xl">
            1099 Contractor vs. W-2 Employee Rate Equivalent Calculator
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-slate-300">
            Comparing a $110,000 salaried W-2 job to a 1099 contract requires adjusting for employer-paid FICA taxes, uncompensated PTO, employer health subsidies, 401(k) matching, non-billable administrative hours, and the Section 199A QBI pass-through deduction.
          </p>
        </header>

        <W2Vs1099Calculator />

        <div className="mx-auto max-w-4xl space-y-8 text-sm leading-relaxed text-slate-300">
          <section className="theme-card rounded-3xl border border-white/10 bg-slate-900/80 p-7 space-y-4">
            <h2 className="text-xl font-bold text-white">How the Break-Even 1099 Rate Formula Works</h2>
            <p>
              Instead of guessing a flat 1.3x rule of thumb, this solver matches your <strong>after-tax disposable income plus retirement savings</strong> under a W-2 offer against a 1099 business operating in the same state and tax year:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-slate-300">
              <li><strong>Employer FICA Replacement:</strong> W-2 workers pay 7.65% FICA while employers pay the other 7.65%. As a 1099 contractor, you pay the full 15.3% under{" "}
                <a href="https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes" target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline">
                  IRS SECA rules
                </a>{" "}
                on 92.35% of net profit, with half deductible above the line.
              </li>
              <li><strong>Self-Employed Health Insurance (IRC §162(l)):</strong> Out-of-pocket medical, dental, and vision premiums reduce federal income tax on Form 1040 Schedule 1, though they do not reduce Schedule SE self-employment tax.</li>
              <li><strong>Billable Utilization Reality:</strong> A 40-hour W-2 job with 20 PTO days covers 2,080 paid hours, whereas a solo freelancer typically bills 25–32 hours per week after sales, invoicing, and admin work.</li>
            </ul>
            <p className="pt-2 text-xs text-slate-400">
              Want the full breakdown? Read our{" "}
              <Link href="/guides/1099-vs-w2-tax-difference" className="text-cyan-400 underline">
                1099 vs. W-2 Financial Comparison Guide
              </Link>.
            </p>
          </section>

          <AuthorBio
            lastUpdated="2026 & 2027 Tax Years"
            irsCitations="IRC §1401, §162(l), §199A & SSA Wage Base ($184,500 in 2026; $192,300 in 2027)"
          />
        </div>
      </div>
    </div>
  );
}
