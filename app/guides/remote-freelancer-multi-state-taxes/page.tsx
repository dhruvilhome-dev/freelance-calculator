import type { Metadata } from "next";
import Link from "next/link";
import AuthorBio from "../../../components/AuthorBio";

export const metadata: Metadata = {
  title: "Remote Freelancers & Multi-State Tax Nexus Guide (2026 & 2027)",
  description:
    "Understand state tax domicile vs. physical presence nexus, working remotely across state lines, New York's Convenience Rule, and credits for taxes paid to other states.",
  alternates: {
    canonical: "https://www.freelancecalcsuite.online/guides/remote-freelancer-multi-state-taxes",
  },
};

export default function MultiStateRemoteGuidePage() {
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Remote Freelancers & Multi-State Tax Nexus Guide",
    description:
      "Guide to state tax residency, nonresident sourcing rules, and multi-state compliance for remote US freelancers and traveling contractors.",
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
          <span className="text-slate-200">Multi-State Remote Taxes</span>
        </nav>

        <header className="border-b border-white/10 pb-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/10 px-3.5 py-1 text-xs font-semibold text-amber-300">
            <span>State &amp; Multi-Jurisdiction Taxes</span>
          </div>
          <h1 className="page-title mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Remote Freelancers &amp; Multi-State Tax Rules: Domicile, Nexus &amp; Avoiding Double Tax
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-400">
            <span className="text-slate-300 font-medium">By Dhruvil Patel</span>
            <span>&bull;</span>
            <span>Updated December 2026</span>
            <span>&bull;</span>
            <span>10 min read</span>
          </div>
        </header>

        <div className="mt-10 space-y-10 text-slate-300 leading-relaxed text-sm sm:text-base">
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              Where You Sit vs. Where Your Client Is Located
            </h2>
            <p>
              Remote freelancers frequently ask: <em>&ldquo;If I live in Texas (0% state tax) and invoice a client in New York or California, do I owe NY or CA state income tax?&rdquo;</em>
            </p>
            <p>
              For true 1099 independent contractors, personal income is generally sourced to <strong>where you physically perform the work</strong>, not where the client&apos;s headquarters is located—though high-tax states enforce strict rules around <strong>market-based sourcing</strong> for business entities, temporary on-site client visits, and statutory residency.
            </p>
          </section>

          <section className="theme-card rounded-3xl border border-white/10 bg-slate-900/80 p-6 sm:p-8 space-y-4">
            <h2 className="text-lg font-bold text-white">Key Multi-State Concepts Every Remote Contractor Should Know</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-slate-400 font-bold uppercase tracking-wider">
                    <th className="py-3 px-2">Rule / Concept</th>
                    <th className="py-3 px-2">How It Works</th>
                    <th className="py-3 px-2 text-cyan-300">Freelancer Impact</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-slate-300">
                  <tr>
                    <td className="py-3 px-2 font-semibold text-white">Domicile vs. Statutory Residency</td>
                    <td className="py-3 px-2">Many states treat you as a full-year resident if you maintain a home and spend 183+ days there.</td>
                    <td className="py-3 px-2">Keep travel calendars if splitting time across states.</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-semibold text-white">Physical Presence (On-Site Work)</td>
                    <td className="py-3 px-2">Flying to a client&apos;s state for a 2-week sprint creates nonresident sourced income in that state.</td>
                    <td className="py-3 px-2">May require a nonresident state return if earnings exceed state thresholds.</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-semibold text-white">Market-Based Sourcing (CA / Others)</td>
                    <td className="py-3 px-2">California sources sole-proprietor service revenue where the <em>benefit of the service is received</em>.</td>
                    <td className="py-3 px-2">High-revenue out-of-state contractors serving CA clients should check <a href="https://www.ftb.ca.gov/" target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline">CA FTB thresholds</a>.</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-semibold text-white">Credit for Taxes Paid to Other States</td>
                    <td className="py-3 px-2">Your home state typically credits taxes paid to another state on the same income.</td>
                    <td className="py-3 px-2 text-emerald-400">Prevents full double taxation, though you pay the higher state&apos;s rate.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              Moving From a High-Tax State to a 0% Income Tax State
            </h2>
            <p className="text-sm text-slate-300">
              If you relocate from California, New York, or New Jersey to a 0% state like Texas, Florida, or Washington, simply renting an apartment is not enough to sever your old state&apos;s residency claim. States audit domicile changes by checking where you registered your vehicle, updated voter registration, moved your primary healthcare providers, and ended your prior lease. Document your exact move date so you cleanly file part-year resident returns.
            </p>
          </section>

          <AuthorBio
            lastUpdated="2026 & 2027 Tax Years"
            irsCitations="State Residency & Sourcing Statutes (CA FTB, NY DTF & Multi-State Credits)"
          />

          <div className="theme-card rounded-3xl border border-white/10 bg-gradient-to-r from-cyan-950/40 via-slate-900 to-blue-950/40 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-white">Compare Taxes Across All 50 US States</h3>
              <p className="text-xs text-slate-300 mt-1">
                Switch states instantly in our main calculator to see progressive CA/NY/NJ/MA vs. 0% state take-home impact.
              </p>
            </div>
            <Link
              href="/"
              className="shrink-0 rounded-2xl bg-cyan-400 px-5 py-2.5 text-xs font-bold text-slate-950 hover:bg-cyan-300 transition-colors"
            >
              Compare State Taxes &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
