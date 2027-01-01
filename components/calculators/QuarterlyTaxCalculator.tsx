"use client";

import { useMemo, useState } from "react";
import type { FilingStatus, TaxYear } from "../../types/financial";
import { estimateQuarterly1040ES } from "../../utils/math/freelanceCalculators";
import { US_STATES_TAX_DATA } from "../../utils/data/stateTaxData";
import { TAX_YEAR_CONFIGS } from "../../utils/data/taxConstants";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export default function QuarterlyTaxCalculator() {
  const [projectedGrossRevenue, setProjectedGrossRevenue] = useState(140_000);
  const [projectedBusinessExpenses, setProjectedBusinessExpenses] = useState(20_000);
  const [priorYearTotalTax, setPriorYearTotalTax] = useState(24_000);
  const [priorYearAgiOver150k, setPriorYearAgiOver150k] = useState(false);
  const [w2FederalWithholding, setW2FederalWithholding] = useState(0);
  const [w2SocialSecurityWages, setW2SocialSecurityWages] = useState(0);
  const [w2MedicareWages, setW2MedicareWages] = useState(0);
  const [filingStatus, setFilingStatus] = useState<FilingStatus>("single");
  const [stateCode, setStateCode] = useState("NONE");
  const [taxYear, setTaxYear] = useState<TaxYear>(2026);

  const result = useMemo(
    () =>
      estimateQuarterly1040ES({
        projectedGrossRevenue,
        projectedBusinessExpenses,
        priorYearTotalTax,
        priorYearAgiOver150k,
        w2FederalWithholding,
        w2SocialSecurityWages,
        w2MedicareWages: w2MedicareWages > 0 ? w2MedicareWages : w2SocialSecurityWages,
        filingStatus,
        stateCode,
        taxYear,
      }),
    [
      filingStatus,
      priorYearAgiOver150k,
      priorYearTotalTax,
      projectedBusinessExpenses,
      projectedGrossRevenue,
      stateCode,
      taxYear,
      w2FederalWithholding,
      w2MedicareWages,
      w2SocialSecurityWages,
    ],
  );

  const yearCfg = TAX_YEAR_CONFIGS[taxYear];
  const deadlines = yearCfg.quarterlyDeadlines ?? [];

  return (
    <section className="mx-auto w-full max-w-6xl space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)]">
        <div className="space-y-6">
          <div className="theme-card rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <h2 className="text-lg font-bold text-white">Projected Annual Income &amp; Prior-Year Safe Harbor</h2>
                <p className="mt-1 text-xs text-slate-400">
                  Models IRS Form 1040-ES using the lesser of 90% current-year tax or 100%/110% prior-year safe harbor.
                </p>
              </div>
              <div className="flex gap-2">
                <select
                  aria-label="Tax year"
                  value={taxYear}
                  onChange={(e) => setTaxYear(Number(e.target.value) as TaxYear)}
                  className="theme-input h-9 rounded-xl border border-slate-700 bg-slate-950 px-3 text-xs font-semibold text-slate-200"
                >
                  <option value={2026}>2026 (Filing in 2027)</option>
                  <option value={2027}>2027 (Rate Planning)</option>
                  <option value={2025}>2025 (Prior Year)</option>
                </select>
                <select
                  aria-label="Filing status"
                  value={filingStatus}
                  onChange={(e) => setFilingStatus(e.target.value as FilingStatus)}
                  className="theme-input h-9 rounded-xl border border-slate-700 bg-slate-950 px-3 text-xs font-semibold text-slate-200"
                >
                  <option value="single">Single</option>
                  <option value="married">Married Jointly</option>
                </select>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="q-gross" className="block text-xs font-semibold text-slate-300">
                  Projected 1099 Gross Revenue ($/yr)
                </label>
                <input
                  id="q-gross"
                  type="number"
                  min={0}
                  step={1_000}
                  value={projectedGrossRevenue}
                  onChange={(e) => setProjectedGrossRevenue(Math.max(0, Number(e.target.value) || 0))}
                  className="theme-input mt-1.5 h-10 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm font-semibold text-slate-100"
                />
              </div>

              <div>
                <label htmlFor="q-exp" className="block text-xs font-semibold text-slate-300">
                  Projected Schedule C Expenses ($/yr)
                </label>
                <input
                  id="q-exp"
                  type="number"
                  min={0}
                  step={500}
                  value={projectedBusinessExpenses}
                  onChange={(e) => setProjectedBusinessExpenses(Math.max(0, Number(e.target.value) || 0))}
                  className="theme-input mt-1.5 h-10 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm font-semibold text-slate-100"
                />
              </div>

              <div>
                <label htmlFor="q-prior" className="block text-xs font-semibold text-slate-300">
                  Prior Year Total Federal Tax (Form 1040 Line 24)
                </label>
                <input
                  id="q-prior"
                  type="number"
                  min={0}
                  step={500}
                  value={priorYearTotalTax}
                  onChange={(e) => setPriorYearTotalTax(Math.max(0, Number(e.target.value) || 0))}
                  className="theme-input mt-1.5 h-10 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm font-semibold text-slate-100"
                />
              </div>

              <div>
                <label htmlFor="q-state" className="block text-xs font-semibold text-slate-300">
                  State Tax Jurisdiction
                </label>
                <select
                  id="q-state"
                  value={stateCode}
                  onChange={(e) => setStateCode(e.target.value)}
                  className="theme-input mt-1.5 h-10 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm font-semibold text-slate-100"
                >
                  {US_STATES_TAX_DATA.map((st) => (
                    <option key={st.code} value={st.code}>
                      {st.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="q-w2-withholding" className="block text-xs font-semibold text-slate-300">
                  Expected W-2 Federal Withholding ($/yr)
                </label>
                <input
                  id="q-w2-withholding"
                  type="number"
                  min={0}
                  step={500}
                  value={w2FederalWithholding}
                  onChange={(e) => setW2FederalWithholding(Math.max(0, Number(e.target.value) || 0))}
                  className="theme-input mt-1.5 h-10 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm font-semibold text-slate-100"
                />
              </div>

              <div>
                <label htmlFor="q-w2-ss" className="block text-xs font-semibold text-slate-300">
                  W-2 Social Security Wages (Box 3)
                </label>
                <input
                  id="q-w2-ss"
                  type="number"
                  min={0}
                  step={1_000}
                  value={w2SocialSecurityWages}
                  onChange={(e) => setW2SocialSecurityWages(Math.max(0, Number(e.target.value) || 0))}
                  className="theme-input mt-1.5 h-10 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm font-semibold text-slate-100"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="q-w2-med" className="block text-xs font-semibold text-slate-300">
                  W-2 Medicare Wages (Box 5, optional — leave 0 to match Box 3)
                </label>
                <input
                  id="q-w2-med"
                  type="number"
                  min={0}
                  step={1_000}
                  value={w2MedicareWages}
                  onChange={(e) => setW2MedicareWages(Math.max(0, Number(e.target.value) || 0))}
                  className="theme-input mt-1.5 h-10 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm font-semibold text-slate-100"
                />
                <p className="mt-1 text-[11px] text-slate-500">
                  Needed only when W-2 earnings exceed the Social Security wage cap (for 0.9% Additional Medicare Tax).
                </p>
              </div>
            </div>

            <label className="mt-5 flex items-center gap-2.5 text-xs font-medium text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={priorYearAgiOver150k}
                onChange={(e) => setPriorYearAgiOver150k(e.target.checked)}
                className="h-4 w-4 rounded border-slate-600 accent-cyan-400"
              />
              <span>Prior year Adjusted Gross Income (AGI) exceeded $150,000 ($75k MFS) — applies 110% Safe Harbor rule</span>
            </label>
          </div>

          <div className="theme-card rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-xl">
            <h3 className="text-base font-bold text-white">{taxYear} IRS Form 1040-ES Installment Schedule</h3>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {deadlines.map((item) => (
                <div key={item.quarter} className="theme-metric rounded-2xl border border-white/10 p-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400">
                    {item.label}
                  </span>
                  <p className="mt-1 text-sm font-bold text-white">{item.dueDate}</p>
                  <p className="mt-0.5 text-[11px] text-slate-400">{item.period}</p>
                  <p className="mt-2 text-base font-extrabold text-emerald-400">
                    {currency.format(result.quarterlyInstallment)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="lg:sticky lg:top-20 lg:self-start">
          <div className="theme-summary rounded-3xl border border-white/10 bg-gradient-to-b from-slate-800 to-slate-950 p-6 shadow-2xl space-y-4">
            <div className="rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 p-5 text-slate-950">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-900/75">
                Federal 1040-ES Payment Per Quarter
              </span>
              <div className="mt-1 text-4xl font-black">
                {currency.format(result.quarterlyInstallment)}
              </div>
              <p className="mt-2 text-xs font-semibold text-slate-900/80">
                {result.requiresEstimatedPayments
                  ? "Estimated payments required (projected tax due ≥ $1,000)"
                  : "Below $1,000 IRS threshold — quarterly vouchers typically optional"}
              </p>
            </div>

            <div className="theme-metric rounded-2xl border border-white/10 p-4 space-y-2.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Projected Federal + SE Tax</span>
                <strong className="text-white">{currency.format(result.currentYearFederalAndSE)}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">90% Current-Year Minimum</span>
                <strong className="text-slate-200">{currency.format(result.requiredCurrentYear90)}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">{result.safeHarborThresholdPercent}% Prior-Year Safe Harbor</span>
                <strong className="text-slate-200">{currency.format(result.requiredPriorYearSafeHarbor)}</strong>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-2">
                <span className="text-slate-300 font-semibold">Annual Safe Harbor Target</span>
                <strong className="text-cyan-300">{currency.format(result.safeHarborTargetAnnual)}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Remaining After W-2 Withholding</span>
                <strong className="text-emerald-400">{currency.format(result.remainingAnnualDueAfterWithholding)}</strong>
              </div>
              {result.currentYearStateTax > 0 ? (
                <div className="flex justify-between border-t border-white/10 pt-2">
                  <span className="text-slate-400">Est. State Quarterly Reserve</span>
                  <strong className="text-amber-300">{currency.format(result.quarterlyStateReserve)} / qtr</strong>
                </div>
              ) : null}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
