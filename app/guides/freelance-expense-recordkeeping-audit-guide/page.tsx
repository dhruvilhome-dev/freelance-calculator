import type { Metadata } from "next";
import Link from "next/link";
import AuthorBio from "../../../components/AuthorBio";

export const metadata: Metadata = {
  title: "IRS Freelance Bookkeeping, Receipt Retention & Audit-Proofing Guide",
  description:
    "How long freelancers must keep receipts under IRC §6001, how to separate business accounts, document business mileage, and avoid high-risk Schedule C audit flags.",
  alternates: {
    canonical: "https://www.freelancecalcsuite.online/guides/freelance-expense-recordkeeping-audit-guide",
  },
};

export default function AuditRecordkeepingGuidePage() {
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "IRS Freelance Bookkeeping, Receipt Retention & Audit-Proofing Guide",
    description:
      "Practical IRS recordkeeping compliance guide covering IRC §6001, receipt retention timelines, mileage logs, and Schedule C documentation.",
    author: {
      "@type": "Person",
      name: "Dhruvil Patel",
      jobTitle: "Founder & Software Engineer",
      url: "https://www.freelancecalcsuite.online/about",
    },
    publisher: { "@type": "Organization", name: "Freelance Calc Suite" },
    datePublished: "2026-12-13T08:00:00+00:00",
    dateModified: "2027-01-01T00:00:00+00:00",
  };

  return (
    <div className="min-h-screen px-4 py-12 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      <div className="mx-auto max-w-4xl">
        <nav className="mb-8 flex items-center gap-2 text-xs font-semibold text-slate-400">
          <Link href="/" className="hover:text-cyan-300 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/guides" className="hover:text-cyan-300 transition-colors">Guides</Link>
          <span>/</span>
          <span className="text-slate-200">Recordkeeping &amp; Audit Guide</span>
        </nav>

        <header className="border-b border-white/10 pb-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3.5 py-1 text-xs font-semibold text-cyan-300">
            <span>Bookkeeping &amp; IRS Compliance</span>
          </div>
          <h1 className="page-title mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            IRS Recordkeeping, Receipt Retention &amp; Schedule C Audit-Proofing Guide
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-400">
            <span className="text-slate-300 font-medium">By Dhruvil Patel</span>
            <span>&bull;</span>
            <span>Updated December 2026 (IRS Pub. 583 &amp; IRC §6001)</span>
            <span>&bull;</span>
            <span>10 min read</span>
          </div>
        </header>

        <div className="mt-10 space-y-10 text-slate-300 leading-relaxed text-sm sm:text-base">
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              Why Bank Statements Alone Are Not Enough Under IRC §6001
            </h2>
            <p>
              A common freelance misconception is that a credit card or bank statement proves a business deduction. In an IRS examination, a bank line item showing <em>&ldquo;Amazon.com — $489.00&rdquo;</em> only proves you spent money—it does not prove what you bought or its business purpose. Under{" "}
              <a href="https://www.irs.gov/businesses/small-businesses-self-employed/recordkeeping" target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline">
                IRS Recordkeeping Rules (Publication 583)
              </a>, supporting documents must show the payee, amount, date, itemized description of goods/services, and business purpose.
            </p>
          </section>

          <section className="theme-card rounded-3xl border border-white/10 bg-slate-900/80 p-6 sm:p-8 space-y-4">
            <h2 className="text-lg font-bold text-white">How Long Must Freelancers Keep Tax Records?</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-slate-400 font-bold uppercase tracking-wider">
                    <th className="py-3 px-2">Record Category</th>
                    <th className="py-3 px-2 text-cyan-300">Minimum Retention Period</th>
                    <th className="py-3 px-2">Statutory Basis</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-slate-300">
                  <tr>
                    <td className="py-3 px-2 font-semibold text-white">Standard Returns, 1099s &amp; Receipts</td>
                    <td className="py-3 px-2 text-cyan-300">3 years from filing date (or due date)</td>
                    <td className="py-3 px-2">IRC §6501(a) general statute</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-semibold text-white">Omitted Income &gt;25% of Gross</td>
                    <td className="py-3 px-2 text-amber-300">6 years</td>
                    <td className="py-3 px-2">IRC §6501(e)</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-semibold text-white">Depreciable Assets &amp; Section 179</td>
                    <td className="py-3 px-2 text-cyan-300">3 years after asset is sold/disposed</td>
                    <td className="py-3 px-2">IRS Pub. 946 / Basis tracking</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-semibold text-white">S-Corp W-2 / Employment Payroll Records</td>
                    <td className="py-3 px-2 text-cyan-300">At least 4 years after tax due/paid</td>
                    <td className="py-3 px-2">IRS Pub. 15</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              High-Scrutiny Schedule C Categories &amp; How to Document Them
            </h2>
            <ul className="list-disc pl-5 space-y-2.5 text-sm text-slate-300">
              <li><strong>Dedicated Business Checking &amp; Card:</strong> Never commingle personal groceries and client expenses. Even as a sole proprietor, separating accounts cleanly prevents missed deductions and makes reconciliation simple.</li>
              <li><strong>Contemporaneous Mileage Logs:</strong> To claim the{" "}
                <a href="https://www.irs.gov/tax-professionals/standard-mileage-rates" target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline">
                  IRS standard mileage rate
                </a>{" "}
                (<strong>76.5¢/mi in 2027; 72.5¢/mi Jan–Jun 2026; 76.0¢/mi Jul–Dec 2026; 70.0¢/mi in 2025</strong>), keep a dated log recording start/end odometer, destination, and business purpose for each trip. Claiming 100% business use on a single personal vehicle is a classic audit trigger.
              </li>
              <li><strong>Business Meals (IRC §274):</strong> Record the date, restaurant, amount, attendees, and business topic discussed right on the digital receipt note.</li>
              <li><strong>Subcontractor Form W-9 Collection:</strong> Always collect a signed{" "}
                <a href="https://www.irs.gov/forms-pubs/about-form-w-9" target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline">
                  Form W-9
                </a>{" "}
                <em>before</em> paying any US contractor, so you can issue Form 1099-NEC by January 31.
              </li>
            </ul>
          </section>

          <AuthorBio
            lastUpdated="2026 & 2027 Tax Years"
            irsCitations="IRS Publication 583, IRC §6001, §274 & Standard Mileage Rates"
          />
        </div>
      </div>
    </div>
  );
}
