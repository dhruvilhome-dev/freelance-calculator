"use client";

import { memo, useMemo, useState } from "react";
import type { ChangeEvent } from "react";
import type {
  FilingStatus,
  MarginResult,
  TaxBreakdownResult,
  TaxInputPayload,
  TaxYear,
} from "../../types/financial";
import {
  calculateTargetHourlyRate,
  estimateProjectMargin,
  estimateSelfEmploymentTax,
} from "../../utils/math/freelanceCalculators";
import { getStateTaxRule, US_STATES_TAX_DATA } from "../../utils/data/stateTaxData";
import { TAX_YEAR_CONFIGS } from "../../utils/data/taxConstants";
import SidebarAdSlot from "../monetization/SidebarAdSlot";

interface SliderInputProps {
  label: string;
  description?: string;
  value: number;
  min: number;
  max: number;
  step: number;
  prefix?: string;
  suffix?: string;
  onChange: (value: number) => void;
}

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const compactCurrency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  notation: "compact",
  maximumFractionDigits: 1,
});

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

const SliderInput = memo(function SliderInput({
  label,
  description,
  value,
  min,
  max,
  step,
  prefix,
  suffix,
  onChange,
}: SliderInputProps) {
  const updateFromInput = (event: ChangeEvent<HTMLInputElement>) => {
    const nextValue = Number(event.target.value);
    onChange(Number.isFinite(nextValue) ? clamp(nextValue, min, max) : min);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-end justify-between gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-100">
            {label}
          </label>
          {description ? (
            <p className="mt-1 text-xs text-slate-400">{description}</p>
          ) : null}
        </div>
        <div className="relative shrink-0">
          {prefix ? (
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-400">
              {prefix}
            </span>
          ) : null}
          <input
            aria-label={label}
            className={`theme-input h-10 w-32 rounded-xl border border-slate-700 bg-slate-950 px-3 text-right text-sm font-semibold tabular-nums text-slate-100 outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/10 ${prefix ? "pl-7" : ""} ${suffix ? "pr-9" : ""}`}
            inputMode="decimal"
            min={min}
            max={max}
            step="any"
            type="number"
            value={String(value)}
            onChange={updateFromInput}
          />
          {suffix ? (
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
              {suffix}
            </span>
          ) : null}
        </div>
      </div>
      <input
        aria-label={`${label} slider`}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        className="finance-range theme-range h-1.5 w-full cursor-pointer appearance-none rounded-full bg-slate-700"
        min={min}
        max={max}
        step={step}
        type="range"
        value={value}
        onChange={updateFromInput}
      />
      <div className="flex justify-between text-xs font-medium text-slate-500">
        <span>
          {prefix}
          {min.toLocaleString()}
          {suffix ? ` ${suffix}` : ""}
        </span>
        <span>
          {prefix}
          {max.toLocaleString()}
          {suffix ? ` ${suffix}` : ""}
        </span>
      </div>
    </div>
  );
});

function MetricCard({
  label,
  sublabel,
  value,
  tone = "default",
}: {
  label: string;
  sublabel?: string;
  value: string;
  tone?: "default" | "positive" | "negative";
}) {
  const valueColor = {
    default: "text-white",
    positive: "text-emerald-400",
    negative: "text-rose-400",
  }[tone];

  return (
    <div className="theme-metric rounded-2xl border border-white/10 bg-white/[0.045] p-4">
      <p className="text-xs font-medium text-slate-400">{label}</p>
      <p className={`mt-2 text-2xl font-bold tracking-tight ${valueColor}`}>
        {value}
      </p>
      {sublabel ? (
        <p className="mt-1 text-[11px] text-slate-500">{sublabel}</p>
      ) : null}
    </div>
  );
}

function TaxLine({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center justify-between gap-4 text-sm">
      <span className="text-slate-400">{label}</span>
      <span className="font-semibold tabular-nums text-slate-100">
        {currency.format(value)}
      </span>
    </div>
  );
}

export interface TaxCalculatorSuiteProps {
  initialGrossRevenue?: number;
  initialExpenses?: number;
  initialDesiredTakeHome?: number;
  initialBillableHours?: number;
  initialWeeksWorked?: number;
  initialFilingStatus?: FilingStatus;
  initialStateTaxRate?: number;
  initialStateCode?: string;
  initialTaxYear?: TaxYear;
  initialProjectFee?: number;
  initialDirectCosts?: number;
  headingLevel?: "h1" | "h2";
  showSidebar?: boolean;
  afterCalculator?: import("react").ReactNode;
}

export default function TaxCalculatorSuite({
  initialGrossRevenue = 120_000,
  initialExpenses = 20_000,
  initialDesiredTakeHome = 80_000,
  initialBillableHours = 30,
  initialWeeksWorked = 48,
  initialFilingStatus = "single",
  initialStateTaxRate = 0,
  initialStateCode = "NONE",
  initialTaxYear = 2026,
  initialProjectFee = 5_000,
  initialDirectCosts = 1_500,
  headingLevel = "h1",
  showSidebar = false,
  afterCalculator,
}: TaxCalculatorSuiteProps = {}) {
  const [grossRevenue, setGrossRevenue] = useState(initialGrossRevenue);
  const [expenses, setExpenses] = useState(initialExpenses);
  const [desiredTakeHome, setDesiredTakeHome] = useState(initialDesiredTakeHome);
  const [billableHours, setBillableHours] = useState(initialBillableHours);
  const [weeksWorked, setWeeksWorked] = useState(initialWeeksWorked);
  const [filingStatus, setFilingStatus] = useState<FilingStatus>(initialFilingStatus);
  const [stateCode, setStateCode] = useState(initialStateCode);
  const [taxYear, setTaxYear] = useState<TaxYear>(initialTaxYear);
  const [projectFee, setProjectFee] = useState(initialProjectFee);
  const [directCosts, setDirectCosts] = useState(initialDirectCosts);
  const [copied, setCopied] = useState(false);

  const selectedStateRule = useMemo(() => getStateTaxRule(stateCode), [stateCode]);
  const effectiveFallbackRate = selectedStateRule
    ? selectedStateRule.flatOrSummaryRate
    : initialStateTaxRate;

  const taxPayload: TaxInputPayload = useMemo(
    () => ({
      grossIncome: grossRevenue,
      businessExpenses: expenses,
      filingStatus,
      stateTaxRate: effectiveFallbackRate,
      stateCode,
      taxYear,
    }),
    [effectiveFallbackRate, expenses, filingStatus, grossRevenue, stateCode, taxYear],
  );

  const taxBreakdown: TaxBreakdownResult = useMemo(
    () => estimateSelfEmploymentTax(taxPayload),
    [taxPayload],
  );

  const hourlyRateResult = useMemo(
    () =>
      calculateTargetHourlyRate({
        targetNetSalary: desiredTakeHome,
        annualOverhead: expenses,
        billableHoursPerWeek: billableHours,
        weeksOff: 52 - weeksWorked,
        filingStatus,
        stateTaxRate: effectiveFallbackRate,
        stateCode,
        taxYear,
      }),
    [
      billableHours,
      desiredTakeHome,
      effectiveFallbackRate,
      expenses,
      filingStatus,
      stateCode,
      taxYear,
      weeksWorked,
    ],
  );

  const projectMargin: MarginResult = useMemo(
    () => estimateProjectMargin({ projectFee, directCosts }),
    [directCosts, projectFee],
  );

  const availableBillableHours = billableHours * weeksWorked;
  const currentEffectiveRate =
    availableBillableHours > 0 ? grossRevenue / availableBillableHours : null;
  const grossRevenueForBar = Math.max(grossRevenue, 1);
  const takeHomePercent = Math.max(
    0,
    Math.min(100, (taxBreakdown.netAfterTaxes / grossRevenueForBar) * 100),
  );
  const taxPercent = Math.max(
    0,
    Math.min(100, (taxBreakdown.totalTax / grossRevenueForBar) * 100),
  );
  const expensePercent = Math.max(
    0,
    Math.min(100, (expenses / grossRevenueForBar) * 100),
  );
  const netTone = taxBreakdown.netProfit >= 0 ? "positive" : "negative";
  const marginTone =
    projectMargin.grossMarginAmount >= 0 ? "positive" : "negative";
  const roundedSETax = Math.round(taxBreakdown.selfEmploymentTax);
  const roundedAdditionalMedicareTax = Math.round(taxBreakdown.additionalMedicareTax);
  const roundedFederalTax = Math.round(taxBreakdown.estimatedFederalTax);
  const roundedStateTax = Math.round(taxBreakdown.estimatedStateTax);
  const displayedTotalTax =
    roundedSETax + roundedAdditionalMedicareTax + roundedFederalTax + roundedStateTax;
  const quarterlyTax = Math.round(displayedTotalTax / 4);

  const copySummary = () => {
    const text = [
      `📊 Freelance Tax & Rate Summary (${taxYear} Tax Year)`,
      `• Filing Status: ${filingStatus === "married" ? "Married Filing Jointly" : "Single"} | State: ${selectedStateRule?.name ?? "None"}`,
      `• Annual Gross Revenue: ${currency.format(grossRevenue)}`,
      `• Business Overhead: ${currency.format(expenses)}`,
      `• Net Profit (Sched C): ${currency.format(taxBreakdown.netProfit)}`,
      `• Total Estimated Tax: ${currency.format(displayedTotalTax)}`,
      `  - Self-Employment Tax (SECA): ${currency.format(roundedSETax)}`,
      roundedAdditionalMedicareTax > 0 ? `  - Additional Medicare Tax: ${currency.format(roundedAdditionalMedicareTax)}` : null,
      `  - Federal Income Tax: ${currency.format(roundedFederalTax)}`,
      roundedStateTax > 0 ? `  - State Income Tax: ${currency.format(roundedStateTax)}` : null,
      `• Quarterly 1040-ES Installment: ${currency.format(quarterlyTax)} / quarter (4x/yr)`,
      `• Desired Take-Home: ${currency.format(desiredTakeHome)}`,
      `• Recommended Minimum Hourly Rate: ${hourlyRateResult.minimumHourlyRate ? currency.format(hourlyRateResult.minimumHourlyRate) + '/hr' : 'N/A'} (${billableHours} hrs/wk, ${weeksWorked} wks/yr)`,
      `\nModeled with Freelance Calc Suite (https://www.freelancecalcsuite.online)`
    ].filter(Boolean).join('\n');

    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      });
    }
  };

  const HeadingTag = headingLevel;
  const yearCfg = TAX_YEAR_CONFIGS[taxYear];

  const calculatorContent = (
    <section className={`calculator-shell mx-auto w-full ${showSidebar ? "min-w-0" : "max-w-6xl"}`}>
      <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
            {taxYear} U.S. freelance estimator ({yearCfg.revProcCitation})
          </div>
          <HeadingTag className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Know your number. Price with confidence.
          </HeadingTag>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
            Model take-home pay, tax exposure, billable capacity, and project
            margin in one focused workspace.
          </p>
        </div>
        <div className="theme-stat rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-slate-300">
          <span className="block text-xs font-medium uppercase tracking-[0.12em] text-slate-500">
            Available billable time
          </span>
          <strong className="mt-1 block text-lg text-white">
            {availableBillableHours.toLocaleString()} hrs / year
          </strong>
        </div>
      </div>

      {/* Quick Scenario Presets */}
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Quick Presets:
        </span>
        <button
          type="button"
          onClick={() => {
            setGrossRevenue(55_000);
            setExpenses(6_000);
            setDesiredTakeHome(38_000);
            setBillableHours(25);
            setWeeksWorked(48);
            setFilingStatus("single");
          }}
          className="rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:border-cyan-400/40 hover:bg-white/10 hover:text-cyan-300 transition-all"
        >
          🌱 Starter Solo ($55k)
        </button>
        <button
          type="button"
          onClick={() => {
            setGrossRevenue(120_000);
            setExpenses(20_000);
            setDesiredTakeHome(80_000);
            setBillableHours(30);
            setWeeksWorked(48);
            setFilingStatus("single");
          }}
          className="rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:border-cyan-400/40 hover:bg-white/10 hover:text-cyan-300 transition-all"
        >
          💼 Established Pro ($120k)
        </button>
        <button
          type="button"
          onClick={() => {
            setGrossRevenue(220_000);
            setExpenses(35_000);
            setDesiredTakeHome(140_000);
            setBillableHours(35);
            setWeeksWorked(48);
            setFilingStatus("married");
          }}
          className="rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:border-cyan-400/40 hover:bg-white/10 hover:text-cyan-300 transition-all"
        >
          🚀 Six-Figure Solo / Duo ($220k)
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(290px,0.75fr)]">
        <div className="min-w-0 space-y-6">
          <div className="theme-card rounded-3xl border border-white/10 bg-slate-900/80 p-5 shadow-2xl shadow-slate-950/30 backdrop-blur sm:p-7">
            <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-lg font-bold text-white">
                  Income & tax profile
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  A high-level estimate, not a filed tax return.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap sm:items-center">
                <select
                  aria-label="Tax year"
                  className="theme-input h-10 appearance-none pr-8 rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm font-semibold text-slate-200 outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/10"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2394a3b8'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 0.75rem center",
                    backgroundSize: "1rem",
                  }}
                  value={taxYear}
                  onChange={(event) =>
                    setTaxYear(Number(event.target.value) as TaxYear)
                  }
                >
                  <option value={2026}>2026 (Filing in 2027)</option>
                  <option value={2027}>2027 (Rate Planning)</option>
                  <option value={2025}>2025 (Prior Year)</option>
                </select>
                <select
                  aria-label="Filing status"
                  className="theme-input h-10 appearance-none pr-8 rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm font-semibold text-slate-200 outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/10"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2394a3b8'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 0.75rem center",
                    backgroundSize: "1rem",
                  }}
                  value={filingStatus}
                  onChange={(event) =>
                    setFilingStatus(event.target.value as FilingStatus)
                  }
                >
                  <option value="single">Single</option>
                  <option value="married">Married jointly</option>
                </select>
                <select
                  aria-label="State tax jurisdiction"
                  className="theme-input h-10 max-w-full sm:max-w-[13rem] appearance-none pr-9 rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm font-semibold text-slate-200 outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/10"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2394a3b8'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 0.75rem center",
                    backgroundSize: "1rem",
                  }}
                  value={stateCode}
                  onChange={(event) => setStateCode(event.target.value)}
                >
                  {US_STATES_TAX_DATA.map((st) => (
                    <option key={st.code} value={st.code}>
                      {st.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            {selectedStateRule?.notes ? (
              <p className="mt-3 text-xs text-slate-400">
                <span className="font-semibold text-cyan-400">State model:</span> {selectedStateRule.notes}
              </p>
            ) : null}

            <div className="mt-7 space-y-8">
              <SliderInput
                label="Annual gross revenue"
                value={grossRevenue}
                min={0}
                max={500_000}
                step={1_000}
                prefix="$"
                onChange={setGrossRevenue}
              />
              <SliderInput
                label="Deductible business expenses"
                description="Software, insurance, contractors, and other annual overhead."
                value={expenses}
                min={0}
                max={200_000}
                step={500}
                prefix="$"
                onChange={setExpenses}
              />
            </div>
          </div>

          <div className="theme-card rounded-3xl border border-white/10 bg-slate-900/80 p-5 shadow-xl shadow-slate-950/20 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-white">Rate planner</h2>
                <p className="mt-1 text-sm text-slate-400">
                  Set the take-home goal; taxes and overhead are grossed up
                  automatically.
                </p>
              </div>
              <span className="rounded-full bg-violet-400/10 px-3 py-1 text-xs font-semibold text-violet-300">
                Goal based
              </span>
            </div>
            <div className="mt-7 space-y-8">
              <SliderInput
                label="Desired annual take-home"
                value={desiredTakeHome}
                min={0}
                max={300_000}
                step={1_000}
                prefix="$"
                onChange={setDesiredTakeHome}
              />
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <SliderInput
                  label="Billable hours per week"
                  description="After sales and admin time."
                  value={billableHours}
                  min={0}
                  max={80}
                  step={1}
                  suffix="hrs"
                  onChange={setBillableHours}
                />
                <SliderInput
                  label="Weeks worked per year"
                  description="Vacation and planned time off excluded."
                  value={weeksWorked}
                  min={0}
                  max={52}
                  step={1}
                  suffix="wks"
                  onChange={setWeeksWorked}
                />
              </div>
            </div>
          </div>

          <div className="theme-card rounded-3xl border border-white/10 bg-slate-900/80 p-5 shadow-xl shadow-slate-950/20 sm:p-7">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-white">
                  Project margin check
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  Gross margin = (revenue − direct costs) / revenue.
                </p>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${marginTone === "positive" ? "bg-emerald-400/10 text-emerald-300" : "bg-rose-400/10 text-rose-300"}`}
              >
                {projectMargin.grossMarginPercentage === null
                  ? "No revenue"
                  : `${projectMargin.grossMarginPercentage.toFixed(1)}% margin`}
              </span>
            </div>
            <div className="mt-7 grid grid-cols-1 gap-8 sm:grid-cols-2">
              <SliderInput
                label="Project fee"
                value={projectFee}
                min={0}
                max={50_000}
                step={250}
                prefix="$"
                onChange={setProjectFee}
              />
              <SliderInput
                label="Direct project costs"
                description="Contractors, materials, or project-specific tools."
                value={directCosts}
                min={0}
                max={50_000}
                step={50}
                prefix="$"
                onChange={setDirectCosts}
              />
            </div>
          </div>
        </div>

        <aside className="lg:sticky lg:top-6 lg:self-start">
          <div className="theme-summary overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-slate-800 to-slate-950 p-5 shadow-2xl shadow-slate-950/40 sm:p-6">
            <p className="text-sm font-semibold text-slate-300">
              Your financial snapshot
            </p>

            <div className="mt-5 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 p-5 text-slate-950 shadow-lg shadow-cyan-950/40">
              <span className="text-xs font-bold uppercase tracking-[0.12em] text-slate-900/70">
                Recommended minimum rate
              </span>
              <span className="mt-0.5 block text-[11px] font-semibold text-slate-900/75">
                for take-home goal
              </span>
              <div className="mt-2 flex items-end gap-2">
                <span className="text-5xl font-black tracking-tight">
                  {hourlyRateResult.minimumHourlyRate === null
                    ? "—"
                    : currency.format(hourlyRateResult.minimumHourlyRate)}
                </span>
                <span className="mb-1.5 text-sm font-bold text-slate-900/70">
                  / hr
                </span>
              </div>
              <p className="mt-3 text-xs font-medium leading-5 text-slate-900/75">
                Revenue needed:{" "}
                {compactCurrency.format(hourlyRateResult.requiredGrossRevenue)}{" "}
                to reach your take-home goal.
              </p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <MetricCard
                label="Net profit"
                value={currency.format(taxBreakdown.netProfit)}
                tone={netTone}
              />
              <MetricCard
                label="Effective rate"
                sublabel="at current revenue"
                value={
                  currentEffectiveRate === null
                    ? "—"
                    : currency.format(currentEffectiveRate)
                }
              />
            </div>

            <div className="theme-metric mt-4 rounded-2xl border border-white/10 bg-white/[0.045] p-4">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-slate-400">
                    Estimated annual tax
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold text-cyan-400">
                    Quarterly: {currency.format(quarterlyTax)} / qtr (1040-ES)
                  </p>
                </div>
                <p className="text-2xl font-bold tracking-tight text-rose-400">
                  {currency.format(displayedTotalTax)}
                </p>
              </div>
              <div className="mt-4 space-y-3 border-t border-white/10 pt-4">
                <TaxLine
                  label="Self-employment tax"
                  value={roundedSETax}
                />
                {roundedAdditionalMedicareTax > 0 ? (
                  <TaxLine
                    label="Additional Medicare"
                    value={roundedAdditionalMedicareTax}
                  />
                ) : null}
                <TaxLine
                  label="Federal income tax"
                  value={roundedFederalTax}
                />
                {roundedStateTax > 0 ? (
                  <TaxLine
                    label={`Estimated state tax (${selectedStateRule?.code ?? "State"})`}
                    value={roundedStateTax}
                  />
                ) : null}
              </div>
            </div>

            <div className="theme-metric mt-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="flex h-2 overflow-hidden rounded-full bg-slate-700">
                <div
                  className="bg-emerald-400"
                  style={{ width: `${takeHomePercent}%` }}
                />
                <div
                  className="bg-rose-400"
                  style={{ width: `${taxPercent}%` }}
                />
                <div
                  className="bg-slate-400"
                  style={{ width: `${expensePercent}%` }}
                />
              </div>
              <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs font-medium text-slate-400">
                <span>
                  <i className="mr-1 inline-block h-2 w-2 rounded-full bg-emerald-400" />
                  Take-home
                </span>
                <span>
                  <i className="mr-1 inline-block h-2 w-2 rounded-full bg-rose-400" />
                  Tax
                </span>
                <span>
                  <i className="mr-1 inline-block h-2 w-2 rounded-full bg-slate-400" />
                  Expenses
                </span>
              </div>
            </div>

            {/* 1-Click Copy Summary Button */}
            <button
              type="button"
              onClick={copySummary}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 py-2.5 text-xs font-semibold text-slate-200 hover:border-cyan-400/40 hover:bg-white/10 hover:text-white transition-all active:scale-[0.98]"
            >
              {copied ? (
                <>
                  <svg className="h-4 w-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-emerald-400 font-bold">Summary Copied to Clipboard!</span>
                </>
              ) : (
                <>
                  <svg className="h-4 w-4 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  <span>Copy Financial Summary</span>
                </>
              )}
            </button>

            <p className="mt-4 text-xs leading-5 text-slate-500">
              Uses {taxYear} federal brackets (Std Ded. {currency.format(yearCfg.standardDeduction[filingStatus])}, SS cap {currency.format(yearCfg.socialSecurityWageBase)}) and a simplified QBI estimate. {yearCfg.qbiNote} Excludes credits, itemized deductions, capital gains, and high-income QBI limitations. Total tax reflects the sum of rounded component rows.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );

  if (!showSidebar) {
    return calculatorContent;
  }

  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 xl:flex-row xl:items-start">
      <div className="min-w-0 flex-1">
        {calculatorContent}
        <details className="mt-6 rounded-3xl border border-white/10 bg-slate-900/60 p-4 xl:hidden">
          <summary className="cursor-pointer list-none text-xs font-bold uppercase tracking-wider text-cyan-300 flex items-center justify-between">
            <span>{taxYear} Tax Deadlines &amp; Strategy Checklist</span>
            <span className="text-[11px] font-semibold text-slate-400">Tap to expand</span>
          </summary>
          <div className="mt-4">
            <SidebarAdSlot taxYear={taxYear} />
          </div>
        </details>
        {afterCalculator}
      </div>
      <aside className="hidden w-full shrink-0 xl:block xl:w-80">
        <SidebarAdSlot taxYear={taxYear} />
      </aside>
    </div>
  );
}
