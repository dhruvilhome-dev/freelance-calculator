import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us & Calculation Methodology",
  description:
    "Learn about the mission, editorial transparency, primary IRS/SSA sources, and exact mathematical formulas powering Freelance Calc Suite.",
  alternates: {
    canonical: "https://www.freelancecalcsuite.online/about",
  },
};

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Us & Calculation Methodology",
    url: "https://www.freelancecalcsuite.online/about",
    description:
      "Mathematical calculation methodology, official IRS/SSA citations, and authorship details for Freelance Calc Suite.",
    mainEntity: {
      "@type": "Person",
      name: "Dhruvil Patel",
      jobTitle: "Founder & Software Engineer",
      worksFor: {
        "@type": "Organization",
        name: "Freelance Calc Suite",
        url: "https://www.freelancecalcsuite.online",
      },
    },
  };

  return (
    <div className="min-h-screen px-4 py-12 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-4xl space-y-12">
        <header className="border-b border-white/10 pb-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3.5 py-1 text-xs font-semibold text-cyan-300">
            <span>Transparency &amp; Mathematical Methodology</span>
          </div>
          <h1 className="page-title mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            About Us &amp; Calculation Methodology
          </h1>
          <p className="mt-3 text-base text-slate-300 leading-relaxed">
            Freelance Calc Suite is an independent educational financial modeling platform built to help 1099 contractors, freelancers, and solo business owners understand self-employment taxes, compare W-2 offers, and price services sustainably.
          </p>
        </header>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-white sm:text-2xl">Our Mission &amp; Scope</h2>
          <p className="text-slate-300 leading-relaxed">
            Transitioning from W-2 employment to 1099 contracting requires accounting for the full 15.3% Self-Employment Contributions Act (SECA) tax, non-billable administrative hours, self-funded health coverage, and quarterly estimated payments. Most free online calculators either apply flat tax guesses or ignore the Section 199A QBI deduction.
          </p>
          <p className="text-slate-300 leading-relaxed">
            Our calculators are designed for <strong>educational estimation and planning</strong>—not as a substitute for a licensed Certified Public Accountant (CPA) or Enrolled Agent (EA). Every formula runs 100% client-side in your browser and references published IRS and Social Security Administration parameters for the 2026 and 2027 tax years.
          </p>
        </section>

        <section className="theme-card rounded-3xl border border-white/10 bg-slate-900/80 p-6 sm:p-8 space-y-6">
          <div className="border-b border-white/10 pb-4">
            <h2 className="text-xl font-bold text-white sm:text-2xl">Exact Tax &amp; Rate Engine Formulas</h2>
            <p className="mt-1 text-xs text-slate-400">
              Open mathematical workflow shared across our Main Suite, 1099 vs. W-2 Converter, 1040-ES Safe Harbor, and S-Corp Calculators. <strong className="text-emerald-300">Last verified: January 2027 (2026 &amp; 2027 tables).</strong>
            </p>
          </div>

          <div className="space-y-6 text-xs sm:text-sm text-slate-300">
            <div>
              <h3 className="text-base font-bold text-cyan-300">1. Schedule C Net Business Profit</h3>
              <p className="mt-1 leading-relaxed">
                <code className="text-cyan-200">Net Profit = Gross Revenue − Ordinary &amp; Necessary Business Expenses</code>
              </p>
              <p className="mt-1 leading-relaxed text-slate-400">
                Both SECA taxes and federal income taxes apply to net profit after deductible business expenses under IRC §162, never gross revenue.
              </p>
            </div>

            <div>
              <h3 className="text-base font-bold text-cyan-300">2. Self-Employment Tax (SECA — IRC §1401)</h3>
              <p className="mt-1 leading-relaxed">
                <code className="text-cyan-200">Taxable SE Base = max(0, Net Profit) × 0.9235</code>
              </p>
              <ul className="mt-2 space-y-1 text-xs text-slate-400 list-disc pl-5">
                <li><strong>Social Security (12.4%):</strong> Applies up to the statutory wage cap of <strong>$192,300 (2027)</strong>, <strong>$184,500 (2026)</strong>, or <strong>$176,100 (2025)</strong>, reduced by any W-2 Social Security wages.</li>
                <li><strong>Medicare (2.9%):</strong> Applies to all net SE earnings with no wage limit.</li>
                <li><strong>Additional Medicare (0.9%):</strong> Applies above $200,000 (Single) or $250,000 (Married Filing Jointly).</li>
              </ul>
            </div>

            <div>
              <h3 className="text-base font-bold text-cyan-300">3. Federal Income Tax &amp; Section 199A QBI</h3>
              <ul className="mt-2 space-y-1 text-xs text-slate-400 list-disc pl-5">
                <li><strong>Deductible Half of SE Tax (IRC §164(f)):</strong> 50% of SECA tax is subtracted above the line.</li>
                <li><strong>Standard Deduction:</strong> <strong>$16,600 Single / $33,200 MFJ (2027)</strong>; <strong>$16,100 / $32,200 (2026)</strong>; <strong>$15,750 / $31,500 (2025 post-OBBBA)</strong>.</li>
                <li><strong>Section 199A QBI Deduction:</strong> Models up to 20% of qualified business income (capped at 20% of taxable income before QBI).</li>
                <li><strong>Progressive Federal Brackets:</strong> Computed piecewise across all 7 IRS marginal tiers (10% through 37%).</li>
                <li><strong>50-State + DC Support:</strong> Uses progressive bracket schedules for CA, NY, NJ, and MA, flat/effective rates for remaining taxing states, and 0% for AK, FL, NV, NH, SD, TN, TX, WA, and WY.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-base font-bold text-cyan-300">4. Binary-Search Rate Solver</h3>
              <p className="mt-1 leading-relaxed text-slate-400">
                To solve for your minimum hourly floor rate, our solver runs 60 iterations of binary search over gross revenue until <code className="text-cyan-200">netAfterTaxes</code> converges on your target take-home pay, then divides by annual billable hours.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-white sm:text-2xl">Official Primary Sources</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="theme-card rounded-2xl border border-white/10 bg-slate-900/60 p-5 space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">IRS Guidance &amp; Publications</h3>
              <ul className="space-y-2 text-xs text-slate-300 list-disc pl-4">
                <li>
                  <a href="https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes" target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline">
                    IRS Self-Employment Tax Overview (Schedule SE)
                  </a>
                </li>
                <li>
                  <a href="https://www.irs.gov/forms-pubs/about-form-1040-es" target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline">
                    IRS Form 1040-ES &amp; Publication 505 (Estimated Taxes)
                  </a>
                </li>
                <li>
                  <a href="https://www.irs.gov/forms-pubs/about-schedule-c-form-1040" target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline">
                    IRS Schedule C (Form 1040) Profit or Loss from Business
                  </a>
                </li>
                <li>
                  <a href="https://www.irs.gov/newsroom/qualified-business-income-deduction" target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline">
                    IRS Section 199A Qualified Business Income Deduction
                  </a>
                </li>
              </ul>
            </div>

            <div className="theme-card rounded-2xl border border-white/10 bg-slate-900/60 p-5 space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">Wage Base, Retirement &amp; State Agencies</h3>
              <ul className="space-y-2 text-xs text-slate-300 list-disc pl-4">
                <li>
                  <a href="https://www.ssa.gov/oact/cola/cbb.html" target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline">
                    IRS Rev. Proc. 2025-32 (2026), Rev. Proc. 2026-35 (2027), Notice 2025-67 / 2026-66 &amp; SSA Wage Base (2026–2027)
                  </a>
                </li>
                <li>
                  <a href="https://www.irs.gov/retirement-plans/one-participant-401k-plans" target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline">
                    IRS One-Participant (Solo) 401(k) Plans
                  </a>
                </li>
                <li>
                  <a href="https://www.irs.gov/tax-professionals/standard-mileage-rates" target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline">
                    IRS Standard Business Mileage Rates
                  </a>
                </li>
                <li>
                  <a href="https://www.ftb.ca.gov/" target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline">
                    California Franchise Tax Board (FTB)
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="theme-card rounded-3xl border border-cyan-500/20 bg-gradient-to-b from-slate-900 to-slate-950 p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row items-start gap-6">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 text-2xl font-black text-slate-950 shadow-lg shadow-cyan-500/20">
              DP
            </div>
            <div className="space-y-3">
              <div>
                <h2 className="text-lg font-bold text-white">Dhruvil Patel</h2>
                <p className="text-xs font-medium text-cyan-300">
                  Founder &amp; Software Engineer
                </p>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Dhruvil is a full-stack software engineer who built Freelance Calc Suite as a transparent, privacy-first financial modeling tool for independent contractors. Source code and mathematical test suites are openly maintained and updated whenever IRS annual inflation adjustments are released.
              </p>
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                <span>Based in Ahmedabad, Gujarat, India</span>
                <span>&bull;</span>
                <a href="mailto:support@freelancecalcsuite.online" className="text-cyan-400 hover:underline">
                  support@freelancecalcsuite.online
                </a>
                <span>&bull;</span>
                <a
                  href="https://github.com/dhruvilhome-dev/freelance-calculator"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 hover:underline"
                >
                  GitHub Repository
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="border-t border-white/10 pt-6 flex justify-between items-center text-xs">
          <Link href="/" className="text-cyan-400 hover:text-cyan-300 font-semibold">&larr; Return to Calculator Suite</Link>
          <Link href="/contact" className="text-slate-400 hover:text-white font-semibold">Contact Support &rarr;</Link>
        </div>
      </div>
    </div>
  );
}
