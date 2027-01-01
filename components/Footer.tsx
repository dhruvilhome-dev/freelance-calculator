import Link from "next/link";
import ThemeToggle from "./theme/ThemeToggle";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer w-full border-t border-white/10 bg-slate-950/90 pt-12 pb-8 text-slate-400 backdrop-blur-md">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 shadow-md shadow-cyan-500/20">
                <svg aria-hidden="true" className="h-4 w-4 text-slate-950" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <span className="text-base font-bold tracking-tight text-white">
                Freelance Calc Suite
              </span>
            </div>
            <p className="text-xs leading-relaxed text-slate-400 max-w-sm">
              Transparent, browser-only financial modeling tools designed to help US freelancers, 1099 contractors, and solo professionals estimate federal and state taxes, convert W-2 offers, and price sustainable rates.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="h-2 w-2 rounded-full bg-emerald-400 inline-block" />
              <span>Updated for 2026 &amp; 2027 IRS Tax Provisions</span>
            </div>
          </div>

          {/* Calculators Col */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Calculators &amp; Tools
            </h3>
            <ul className="space-y-2 text-xs">
              <li><Link href="/" className="text-slate-400 hover:text-cyan-300 transition-colors">Main Tax &amp; Rate Suite</Link></li>
              <li><Link href="/calculators" className="text-slate-400 hover:text-cyan-300 transition-colors">All Calculators Hub</Link></li>
              <li><Link href="/calculators/1099-vs-w2" className="text-slate-400 hover:text-cyan-300 transition-colors">1099 vs. W-2 Converter</Link></li>
              <li><Link href="/calculators/quarterly-taxes" className="text-slate-400 hover:text-cyan-300 transition-colors">Quarterly 1040-ES Calculator</Link></li>
              <li><Link href="/calculators/s-corp-savings" className="text-slate-400 hover:text-cyan-300 transition-colors">S-Corp Savings Calculator</Link></li>
              <li><Link href="/calculator/software-engineer" className="text-slate-400 hover:text-cyan-300 transition-colors">Software Engineer Rates</Link></li>
              <li><Link href="/calculator/california-freelance" className="text-slate-400 hover:text-cyan-300 transition-colors">California Freelance Tax</Link></li>
              <li><Link href="/calculator/texas-freelance" className="text-slate-400 hover:text-cyan-300 transition-colors">Texas Freelance Tax</Link></li>
            </ul>
          </div>

          {/* Educational Guides Col */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Tax &amp; Rate Guides
            </h3>
            <ul className="space-y-2 text-xs">
              <li><Link href="/guides" className="text-slate-400 hover:text-cyan-300 transition-colors">All Financial Guides</Link></li>
              <li><Link href="/guides/quarterly-estimated-taxes" className="text-slate-400 hover:text-cyan-300 transition-colors">Quarterly Taxes (1040-ES)</Link></li>
              <li><Link href="/guides/freelance-tax-deductions" className="text-slate-400 hover:text-cyan-300 transition-colors">Schedule C Deductions</Link></li>
              <li><Link href="/guides/1099-vs-w2-tax-difference" className="text-slate-400 hover:text-cyan-300 transition-colors">1099 vs. W-2 Tax Differences</Link></li>
              <li><Link href="/guides/self-employed-retirement-plans" className="text-slate-400 hover:text-cyan-300 transition-colors">SEP-IRA &amp; Solo 401(k)</Link></li>
              <li><Link href="/guides/home-office-deduction-rules" className="text-slate-400 hover:text-cyan-300 transition-colors">Home Office Rules (IRC §280A)</Link></li>
              <li><Link href="/guides/s-corp-election-freelancers" className="text-slate-400 hover:text-cyan-300 transition-colors">S-Corp Election (Form 2553)</Link></li>
              <li><Link href="/guides/dual-w2-and-1099-income-taxes" className="text-slate-400 hover:text-cyan-300 transition-colors">Dual W-2 + 1099 Taxes</Link></li>
            </ul>
          </div>

          {/* Trust & Legal Col */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Trust &amp; Legal
            </h3>
            <ul className="space-y-2 text-xs">
              <li><Link href="/about" className="text-slate-400 hover:text-cyan-300 transition-colors">About &amp; Methodology</Link></li>
              <li><Link href="/contact" className="text-slate-400 hover:text-cyan-300 transition-colors">Contact Support</Link></li>
              <li><Link href="/privacy" className="text-slate-400 hover:text-cyan-300 transition-colors">Privacy &amp; Cookie Policy</Link></li>
              <li><Link href="/terms" className="text-slate-400 hover:text-cyan-300 transition-colors">Terms of Service</Link></li>
              <li><Link href="/disclaimer" className="text-slate-400 hover:text-cyan-300 transition-colors">Financial Disclaimer</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {currentYear} Freelance Calc Suite. All calculations and guides are for educational estimation purposes only.
          </p>
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
            <p className="text-[11px] text-slate-600">
              Not a CPA firm or tax advisory service. Verify filings with official IRS publications.
            </p>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </footer>
  );
}
