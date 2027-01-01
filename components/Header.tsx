"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isCurrent = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="site-header sticky top-0 z-40 w-full border-b border-white/10 bg-slate-950/85 backdrop-blur-md transition-colors">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          className="group flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-cyan-400 rounded-xl"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 shadow-md shadow-cyan-500/20 group-hover:scale-105 transition-transform">
            <svg
              aria-hidden="true"
              className="h-5 w-5 text-slate-950"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
              />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-base font-bold tracking-tight text-white group-hover:text-cyan-300 transition-colors">
              Freelance Calculator Suite
            </span>
            <span className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
              Tax &amp; Rate Intelligence
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-6 text-sm font-semibold text-slate-300 md:flex">
          <Link
            href="/"
            aria-current={isCurrent("/") ? "page" : undefined}
            className={`py-1 transition-colors hover:text-cyan-300 ${isCurrent("/") ? "text-cyan-300 underline decoration-2 underline-offset-4" : ""}`}
          >
            Main Suite
          </Link>

          <div className="relative group">
            <Link
              href="/calculators"
              aria-current={isCurrent("/calculators") || isCurrent("/calculator") ? "page" : undefined}
              className={`flex items-center gap-1 py-1 transition-colors hover:text-cyan-300 ${isCurrent("/calculators") || isCurrent("/calculator") ? "text-cyan-300 underline decoration-2 underline-offset-4" : ""}`}
            >
              <span>Calculators</span>
              <svg aria-hidden="true" className="h-3.5 w-3.5 text-slate-400 group-hover:text-cyan-300 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </Link>
            <div className="invisible absolute left-0 top-full mt-2 w-64 rounded-2xl border border-white/10 bg-slate-900/95 p-2 shadow-2xl backdrop-blur-md opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-all duration-150 z-50">
              <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Core Modeling Tools
              </div>
              <Link href="/calculators/1099-vs-w2" className="block rounded-xl px-3 py-2 text-xs font-medium text-slate-300 hover:bg-white/5 hover:text-cyan-300">
                1099 vs. W-2 Rate Converter
              </Link>
              <Link href="/calculators/quarterly-taxes" className="block rounded-xl px-3 py-2 text-xs font-medium text-slate-300 hover:bg-white/5 hover:text-cyan-300">
                Quarterly 1040-ES Safe Harbor
              </Link>
              <Link href="/calculators/s-corp-savings" className="block rounded-xl px-3 py-2 text-xs font-medium text-slate-300 hover:bg-white/5 hover:text-cyan-300">
                S-Corp vs. Sole Prop Savings
              </Link>
              <div className="my-1 border-t border-white/10" />
              <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Role &amp; State Benchmarks
              </div>
              <Link href="/calculator/software-engineer" className="block rounded-xl px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-white/5 hover:text-cyan-300">Software Engineers</Link>
              <Link href="/calculator/graphic-designer" className="block rounded-xl px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-white/5 hover:text-cyan-300">Graphic Designers</Link>
              <Link href="/calculator/consultant" className="block rounded-xl px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-white/5 hover:text-cyan-300">Consultants</Link>
              <Link href="/calculator/copywriter" className="block rounded-xl px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-white/5 hover:text-cyan-300">Copywriters</Link>
              <Link href="/calculator/digital-marketer" className="block rounded-xl px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-white/5 hover:text-cyan-300">Digital Marketers</Link>
              <Link href="/calculator/california-freelance" className="block rounded-xl px-3 py-1.5 text-xs font-medium text-amber-300/90 hover:bg-white/5 hover:text-amber-200">California Freelancers</Link>
              <Link href="/calculator/texas-freelance" className="block rounded-xl px-3 py-1.5 text-xs font-medium text-amber-300/90 hover:bg-white/5 hover:text-amber-200">Texas Freelancers</Link>
            </div>
          </div>

          <Link
            href="/guides"
            aria-current={isCurrent("/guides") ? "page" : undefined}
            className={`py-1 transition-colors hover:text-cyan-300 ${isCurrent("/guides") ? "text-cyan-300 underline decoration-2 underline-offset-4" : ""}`}
          >
            Guides &amp; Articles
          </Link>
          <Link
            href="/about"
            aria-current={isCurrent("/about") ? "page" : undefined}
            className={`py-1 transition-colors hover:text-cyan-300 ${isCurrent("/about") ? "text-cyan-300 underline decoration-2 underline-offset-4" : ""}`}
          >
            Methodology &amp; About
          </Link>
          <Link
            href="/contact"
            aria-current={isCurrent("/contact") ? "page" : undefined}
            className={`py-1 transition-colors hover:text-cyan-300 ${isCurrent("/contact") ? "text-cyan-300 underline decoration-2 underline-offset-4" : ""}`}
          >
            Contact
          </Link>
        </nav>

        <div className="hidden items-center gap-3 sm:flex">
          <Link
            href="/calculators/quarterly-taxes"
            className="rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-semibold text-cyan-300 hover:bg-cyan-500/20 transition-all"
          >
            2026–2027 Tax Deadlines
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-primary-nav"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 md:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? (
            <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div id="mobile-primary-nav" className="border-b border-white/10 bg-slate-950 px-4 py-4 md:hidden">
          <nav aria-label="Mobile Primary" className="flex flex-col gap-2 text-sm font-semibold text-slate-300">
            <Link href="/" onClick={() => setMobileMenuOpen(false)} className="rounded-lg px-3 py-2 hover:bg-white/5 hover:text-cyan-300">
              Main Tax &amp; Rate Calculator
            </Link>
            <Link href="/calculators" onClick={() => setMobileMenuOpen(false)} className="rounded-lg px-3 py-2 hover:bg-white/5 hover:text-cyan-300">
              All Calculators Hub
            </Link>
            <div className="grid grid-cols-1 gap-1 pl-3 text-xs">
              <Link href="/calculators/1099-vs-w2" onClick={() => setMobileMenuOpen(false)} className="rounded-lg px-2 py-1.5 text-slate-400 hover:text-cyan-300">
                1099 vs. W-2 Converter
              </Link>
              <Link href="/calculators/quarterly-taxes" onClick={() => setMobileMenuOpen(false)} className="rounded-lg px-2 py-1.5 text-slate-400 hover:text-cyan-300">
                Quarterly 1040-ES Calculator
              </Link>
              <Link href="/calculators/s-corp-savings" onClick={() => setMobileMenuOpen(false)} className="rounded-lg px-2 py-1.5 text-slate-400 hover:text-cyan-300">
                S-Corp Tax Savings Calculator
              </Link>
            </div>
            <Link href="/guides" onClick={() => setMobileMenuOpen(false)} className="rounded-lg px-3 py-2 hover:bg-white/5 hover:text-cyan-300">
              Freelance Tax Guides
            </Link>
            <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="rounded-lg px-3 py-2 hover:bg-white/5 hover:text-cyan-300">
              About &amp; Methodology
            </Link>
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="rounded-lg px-3 py-2 hover:bg-white/5 hover:text-cyan-300">
              Contact Support
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
