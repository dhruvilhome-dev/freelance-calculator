"use client";

import { useMemo, useState } from "react";
import type { FilingStatus, TaxYear } from "../../types/financial";
import { compareSCorpVsSoleProp } from "../../utils/math/freelanceCalculators";
import { US_STATES_TAX_DATA } from "../../utils/data/stateTaxData";
import { TAX_YEAR_CONFIGS } from "../../utils/data/taxConstants";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export default function SCorpCalculator() {
  const [netBusinessProfit, setNetBusinessProfit] = useState(160_000);
  const [reasonableW2Salary, setReasonableW2Salary] = useState(75_000);
  const [annualAdminAndPayrollCost, setAnnualAdminAndPayrollCost] = useState(2_800);
  const [filingStatus, setFilingStatus] = useState<FilingStatus>("single");
  const [stateCode, setStateCode] = useState("NONE");
  const [taxYear, setTaxYear] = useState<TaxYear>(2026);

  const result = useMemo(
    () =>
      compareSCorpVsSoleProp({
        netBusinessProfit,
        reasonableW2Salary,
        annualAdminAndPayrollCost,
        filingStatus,
        stateCode,
        taxYear,
      }),
    [
      annualAdminAndPayrollCost,
      filingStatus,
      netBusinessProfit,
      reasonableW2Salary,
      stateCode,
      taxYear,
    ],
  );

  return (
    <section className="mx-auto w-full max-w-6xl space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)]">
        <div className="theme-card rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <h2 className="text-lg font-bold text-white">Sole Prop / LLC vs. S-Corporation (Form 2553)</h2>
              <p className="mt-1 text-xs text-slate-400">
                Compare 15.3% SECA tax against S-Corp W-2 salary FICA, 20% QBI impact, and payroll compliance costs.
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

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="sc-profit" className="block text-xs font-semibold text-slate-300">
                Annual Net Business Profit ($/yr)
              </label>
              <input
                id="sc-profit"
                type="number"
                min={0}
                max={1_000_000}
                step={2_500}
                value={netBusinessProfit}
                onChange={(e) => setNetBusinessProfit(Math.max(0, Number(e.target.value) || 0))}
                className="theme-input mt-1.5 h-10 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm font-semibold text-slate-100"
              />
              <p className="mt-1 text-[11px] text-slate-400">Revenue minus Schedule C business overhead</p>
            </div>

            <div>
              <label htmlFor="sc-salary" className="block text-xs font-semibold text-slate-300">
                Reasonable W-2 Officer Salary ($/yr)
              </label>
              <input
                id="sc-salary"
                type="number"
                min={0}
                max={netBusinessProfit}
                step={2_500}
                value={reasonableW2Salary}
                onChange={(e) => setReasonableW2Salary(Math.max(0, Number(e.target.value) || 0))}
                className="theme-input mt-1.5 h-10 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm font-semibold text-slate-100"
              />
              <p className="mt-1 text-[11px] text-slate-400">Must satisfy IRS market-rate standards</p>
            </div>

            <div>
              <label htmlFor="sc-admin" className="block text-xs font-semibold text-slate-300">
                Annual Payroll + Form 1120-S CPA Cost ($)
              </label>
              <input
                id="sc-admin"
                type="number"
                min={0}
                max={20_000}
                step={250}
                value={annualAdminAndPayrollCost}
                onChange={(e) => setAnnualAdminAndPayrollCost(Math.max(0, Number(e.target.value) || 0))}
                className="theme-input mt-1.5 h-10 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm font-semibold text-slate-100"
              />
            </div>

            <div>
              <label htmlFor="sc-state" className="block text-xs font-semibold text-slate-300">
                State Reference
              </label>
              <select
                id="sc-state"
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
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-2">
            <div className="theme-metric rounded-2xl border border-white/10 p-4 space-y-2 text-xs">
              <h3 className="font-bold text-white">Sole Proprietor / Single-Member LLC</h3>
              <div className="flex justify-between">
                <span className="text-slate-400">SECA Tax (15.3% up to SS cap)</span>
                <span className="text-slate-200">{currency.format(result.solePropSETax)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">20% QBI Deduction</span>
                <span className="text-emerald-400">-{currency.format(result.solePropQbiDeduction)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Federal Income Tax</span>
                <span className="text-slate-200">{currency.format(result.solePropFederalTax)}</span>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-2 font-bold">
                <span className="text-slate-300">Total Federal + SE Cost</span>
                <span className="text-rose-400">{currency.format(result.solePropTotalFedAndSE)}</span>
              </div>
            </div>

            <div className="theme-metric rounded-2xl border border-white/10 p-4 space-y-2 text-xs">
              <h3 className="font-bold text-cyan-300">S-Corporation Election</h3>
              <div className="flex justify-between">
                <span className="text-slate-400">W-2 FICA Payroll Tax</span>
                <span className="text-slate-200">{currency.format(result.scorpPayrollFica)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">K-1 Shareholder Distribution</span>
                <span className="text-cyan-300">{currency.format(result.scorpShareholderDistribution)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">20% QBI (on K-1 Profit Only)</span>
                <span className="text-emerald-400">-{currency.format(result.scorpQbiDeduction)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Federal Tax + Payroll Admin</span>
                <span className="text-slate-200">{currency.format(result.scorpFederalTax + result.scorpAdminCost)}</span>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-2 font-bold">
                <span className="text-slate-300">Total S-Corp Cost</span>
                <span className="text-emerald-400">{currency.format(result.scorpTotalCost)}</span>
              </div>
            </div>
          </div>
        </div>

        <aside className="lg:sticky lg:top-20 lg:self-start">
          <div className="theme-summary rounded-3xl border border-white/10 bg-gradient-to-b from-slate-800 to-slate-950 p-6 shadow-2xl space-y-4">
            <div className="rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 p-5 text-slate-950">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-900/75">
                Estimated Net Annual S-Corp Savings
              </span>
              <div className="mt-1 text-4xl font-black">
                {result.netAnnualSavings >= 0 ? "+" : ""}
                {currency.format(result.netAnnualSavings)}
              </div>
              <p className="mt-2 text-xs font-semibold text-slate-900/80">
                {result.recommended
                  ? "Financially favorable after accounting for payroll, Form 1120-S CPA fees, and QBI reduction."
                  : "Net savings below $1,500 — administrative overhead may outweigh FICA savings at this profit level."}
              </p>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              {TAX_YEAR_CONFIGS[taxYear].qbiNote} Note: Some states (such as California&apos;s 1.5% S-Corp franchise tax / $800 minimum, or NYC&apos;s non-recognition of S-Corp status) impose entity-level taxes not deducted from this federal comparison.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
