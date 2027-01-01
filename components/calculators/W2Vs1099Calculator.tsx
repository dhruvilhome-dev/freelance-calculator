"use client";

import { useMemo, useState } from "react";
import type { FilingStatus, TaxYear } from "../../types/financial";
import { compare1099VsW2 } from "../../utils/math/freelanceCalculators";
import { US_STATES_TAX_DATA } from "../../utils/data/stateTaxData";
import { TAX_YEAR_CONFIGS } from "../../utils/data/taxConstants";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export default function W2Vs1099Calculator() {
  const [w2BaseSalary, setW2BaseSalary] = useState(110_000);
  const [employerHealthContribution, setEmployerHealthContribution] = useState(8_400);
  const [employer401kMatchPercent, setEmployer401kMatchPercent] = useState(4);
  const [paidTimeOffDays, setPaidTimeOffDays] = useState(20);
  const [billableHoursPerWeek, setBillableHoursPerWeek] = useState(30);
  const [annualOverhead, setAnnualOverhead] = useState(6_000);
  const [selfFundedHealthAnnual, setSelfFundedHealthAnnual] = useState(8_400);
  const [filingStatus, setFilingStatus] = useState<FilingStatus>("single");
  const [stateCode, setStateCode] = useState("NONE");
  const [taxYear, setTaxYear] = useState<TaxYear>(2026);

  const result = useMemo(
    () =>
      compare1099VsW2({
        w2BaseSalary,
        employerHealthContribution,
        employer401kMatchPercent,
        paidTimeOffDays,
        billableHoursPerWeek,
        annualOverhead,
        selfFundedHealthAnnual,
        filingStatus,
        stateCode,
        taxYear,
      }),
    [
      annualOverhead,
      billableHoursPerWeek,
      employer401kMatchPercent,
      employerHealthContribution,
      filingStatus,
      paidTimeOffDays,
      selfFundedHealthAnnual,
      stateCode,
      taxYear,
      w2BaseSalary,
    ],
  );

  return (
    <section className="mx-auto w-full max-w-6xl space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)]">
        <div className="space-y-6">
          <div className="theme-card rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <h2 className="text-lg font-bold text-white">W-2 Compensation Offer</h2>
                <p className="mt-1 text-xs text-slate-400">
                  Enter the salaried employee package you are comparing against.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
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
                <label htmlFor="w2-salary" className="block text-xs font-semibold text-slate-300">
                  W-2 Base Annual Salary ($)
                </label>
                <input
                  id="w2-salary"
                  type="number"
                  min={0}
                  max={1_000_000}
                  step={1_000}
                  value={w2BaseSalary}
                  onChange={(e) => setW2BaseSalary(Math.max(0, Number(e.target.value) || 0))}
                  className="theme-input mt-1.5 h-10 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm font-semibold text-slate-100"
                />
              </div>

              <div>
                <label htmlFor="w2-health" className="block text-xs font-semibold text-slate-300">
                  Employer Health Benefit Value ($/yr)
                </label>
                <input
                  id="w2-health"
                  type="number"
                  min={0}
                  max={60_000}
                  step={250}
                  value={employerHealthContribution}
                  onChange={(e) => setEmployerHealthContribution(Math.max(0, Number(e.target.value) || 0))}
                  className="theme-input mt-1.5 h-10 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm font-semibold text-slate-100"
                />
              </div>

              <div>
                <label htmlFor="w2-match" className="block text-xs font-semibold text-slate-300">
                  Employer 401(k) Match (%)
                </label>
                <input
                  id="w2-match"
                  type="number"
                  min={0}
                  max={25}
                  step={0.5}
                  value={employer401kMatchPercent}
                  onChange={(e) => setEmployer401kMatchPercent(Math.max(0, Math.min(25, Number(e.target.value) || 0)))}
                  className="theme-input mt-1.5 h-10 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm font-semibold text-slate-100"
                />
              </div>

              <div>
                <label htmlFor="w2-pto" className="block text-xs font-semibold text-slate-300">
                  Paid Vacation &amp; Holidays (days/yr)
                </label>
                <input
                  id="w2-pto"
                  type="number"
                  min={0}
                  max={60}
                  step={1}
                  value={paidTimeOffDays}
                  onChange={(e) => setPaidTimeOffDays(Math.max(0, Math.min(60, Number(e.target.value) || 0)))}
                  className="theme-input mt-1.5 h-10 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm font-semibold text-slate-100"
                />
              </div>
            </div>
          </div>

          <div className="theme-card rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-xl">
            <h2 className="text-lg font-bold text-white">1099 Contractor Operating Assumptions</h2>
            <p className="mt-1 text-xs text-slate-400">
              Factor in non-billable time, overhead, self-funded insurance (IRC §162(l)), and state tax.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="c1099-hours" className="block text-xs font-semibold text-slate-300">
                  Billable Hours / Week
                </label>
                <input
                  id="c1099-hours"
                  type="number"
                  min={1}
                  max={70}
                  step={1}
                  value={billableHoursPerWeek}
                  onChange={(e) => setBillableHoursPerWeek(Math.max(1, Math.min(70, Number(e.target.value) || 1)))}
                  className="theme-input mt-1.5 h-10 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm font-semibold text-slate-100"
                />
              </div>

              <div>
                <label htmlFor="c1099-state" className="block text-xs font-semibold text-slate-300">
                  State Tax Jurisdiction
                </label>
                <select
                  id="c1099-state"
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
                <label htmlFor="c1099-overhead" className="block text-xs font-semibold text-slate-300">
                  Annual Business Overhead ($/yr)
                </label>
                <input
                  id="c1099-overhead"
                  type="number"
                  min={0}
                  max={200_000}
                  step={500}
                  value={annualOverhead}
                  onChange={(e) => setAnnualOverhead(Math.max(0, Number(e.target.value) || 0))}
                  className="theme-input mt-1.5 h-10 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm font-semibold text-slate-100"
                />
              </div>

              <div>
                <label htmlFor="c1099-health" className="block text-xs font-semibold text-slate-300">
                  Self-Funded Health Insurance ($/yr)
                </label>
                <input
                  id="c1099-health"
                  type="number"
                  min={0}
                  max={60_000}
                  step={250}
                  value={selfFundedHealthAnnual}
                  onChange={(e) => setSelfFundedHealthAnnual(Math.max(0, Number(e.target.value) || 0))}
                  className="theme-input mt-1.5 h-10 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm font-semibold text-slate-100"
                />
              </div>
            </div>
          </div>
        </div>

        <aside className="lg:sticky lg:top-20 lg:self-start">
          <div className="theme-summary rounded-3xl border border-white/10 bg-gradient-to-b from-slate-800 to-slate-950 p-6 shadow-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Break-Even 1099 Target
            </p>
            <div className="mt-4 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 p-5 text-slate-950">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-900/75">
                Equivalent 1099 Hourly Rate
              </span>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-4xl font-black">
                  {result.required1099HourlyRate !== null
                    ? currency.format(result.required1099HourlyRate)
                    : "—"}
                </span>
                <span className="text-sm font-bold text-slate-900/75">/ hr</span>
              </div>
              <p className="mt-2 text-xs font-semibold text-slate-900/80">
                {result.rateMultiplier ? `${result.rateMultiplier.toFixed(2)}x` : "—"} your nominal W-2 rate ({currency.format(result.w2HourlyEquivalent)}/hr)
              </p>
            </div>

            <div className="mt-4 space-y-3">
              <div className="theme-metric rounded-2xl border border-white/10 p-4">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">Required 1099 Gross Revenue</span>
                  <strong className="text-white">{currency.format(result.required1099GrossRevenue)}</strong>
                </div>
                <div className="mt-2 flex justify-between text-xs">
                  <span className="text-slate-400">W-2 Total Comp Value</span>
                  <strong className="text-cyan-300">{currency.format(result.w2EquivalentTotalValue)}</strong>
                </div>
                <div className="mt-2 flex justify-between text-xs">
                  <span className="text-slate-400">W-2 Net Take-Home (after tax)</span>
                  <strong className="text-emerald-400">{currency.format(result.w2NetAfterTax)}</strong>
                </div>
                <div className="mt-2 flex justify-between text-xs">
                  <span className="text-slate-400">Annual Billable Hours</span>
                  <strong className="text-slate-200">{Math.round(result.billableHoursPerYear).toLocaleString()} hrs</strong>
                </div>
              </div>

              <div className="theme-metric rounded-2xl border border-white/10 p-4 text-xs space-y-2">
                <p className="font-bold text-white">1099 Taxes at Break-Even Revenue</p>
                <div className="flex justify-between">
                  <span className="text-slate-400">SECA Tax (15.3%)</span>
                  <span className="text-slate-200">{currency.format(result.freelanceTaxesAtTarget.selfEmploymentTax)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Federal Income Tax (after QBI)</span>
                  <span className="text-slate-200">{currency.format(result.freelanceTaxesAtTarget.estimatedFederalTax)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">State Tax</span>
                  <span className="text-slate-200">{currency.format(result.freelanceTaxesAtTarget.estimatedStateTax)}</span>
                </div>
                <div className="flex justify-between border-t border-white/10 pt-2 font-semibold">
                  <span className="text-slate-300">20% QBI Deduction Saved</span>
                  <span className="text-emerald-400">{currency.format(result.freelanceTaxesAtTarget.qbiDeduction)}</span>
                </div>
                <p className="pt-1 text-[11px] leading-4 text-slate-500">
                  {TAX_YEAR_CONFIGS[taxYear].qbiNote}
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
