import type { Metadata } from "next";
import Link from "next/link";
import AuthorBio from "../../components/AuthorBio";

export const metadata: Metadata = {
  title: "Freelance Financial & Tax Calculators Hub",
  description:
    "Explore dedicated calculators for 1099 self-employment taxes, 1099 vs. W-2 equivalent hourly rates, Form 1040-ES quarterly tax safe harbors, and S-Corp tax savings.",
  alternates: {
    canonical: "https://www.freelancecalcsuite.online/calculators",
  },
};

export default function CalculatorsHubPage() {
  const coreTools = [
    {
      href: "/",
      badge: "Core Suite",
      title: "1099 Self-Employment Tax, 50-State & Hourly Rate Calculator",
      description:
        "Model 2026 & 2027 progressive federal tax brackets, 15.3% SECA tax, QBI 20% pass-through deductions, all 50 US states + DC, target billable hourly rates, and project margins.",
      cta: "Open Main Tax & Rate Suite",
    },
    {
      href: "/calculators/1099-vs-w2",
      badge: "Rate Conversion",
      title: "1099 Contractor vs. W-2 Salary Equivalent Calculator",
      description:
        "Convert a salaried W-2 offer (with health insurance, 401(k) match, and PTO) into your exact break-even 1099 contract hourly rate and required annual gross revenue.",
      cta: "Compare 1099 vs. W-2",
    },
    {
      href: "/calculators/quarterly-taxes",
      badge: "IRS Form 1040-ES",
      title: "Quarterly Estimated Tax & Safe Harbor Calculator",
      description:
        "Calculate your April 15, June 15, September 15, and January 15 IRS Form 1040-ES installments using both the 90% current-year and 100%/110% prior-year Safe Harbor rules.",
      cta: "Calculate 1040-ES Payments",
    },
    {
      href: "/calculators/s-corp-savings",
      badge: "Entity Election",
      title: "S-Corp vs. Sole Proprietor Tax Savings Calculator",
      description:
        "Evaluate whether filing IRS Form 2553 saves money after accounting for reasonable W-2 officer salary FICA, K-1 distributions, QBI impact, and payroll/CPA costs.",
      cta: "Model S-Corp Savings",
    },
  ];

  return (
    <div className="min-h-screen px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-5xl space-y-12">
        <header className="border-b border-white/10 pb-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3.5 py-1 text-xs font-semibold text-cyan-300">
            <span>Interactive Financial Modeling Tools</span>
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Specialized Freelance Tax &amp; Pricing Calculators
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-300">
            Independent contractors face distinct tax mechanics at every stage—from pricing your first 1099 contract against a W-2 job offer, to budgeting quarterly 1040-ES payments, to evaluating an S-Corp election. Choose a specialized model below.
          </p>
        </header>

        <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {coreTools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="theme-card group flex flex-col justify-between rounded-3xl border border-white/10 bg-slate-900/75 p-7 hover:border-cyan-400/50 transition-all"
            >
              <div>
                <span className="inline-block rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-0.5 text-xs font-semibold text-cyan-300">
                  {tool.badge}
                </span>
                <h2 className="mt-4 text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {tool.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {tool.description}
                </p>
              </div>
              <span className="mt-6 inline-flex items-center text-xs font-bold text-cyan-400 group-hover:translate-x-1 transition-transform">
                {tool.cta} &rarr;
              </span>
            </Link>
          ))}
        </section>

        <AuthorBio
          lastUpdated="2026 & 2027 Tax Years"
          irsCitations="IRS Rev. Proc. 2025-32 (2026), Rev. Proc. 2026-35 (2027), Notice 2025-67 / 2026-66, IRC §1401, §199A & Form 1040-ES"
        />
      </div>
    </div>
  );
}
