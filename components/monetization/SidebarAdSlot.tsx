import Link from "next/link";
import type { TaxYear } from "../../types/financial";
import { TAX_YEAR_CONFIGS } from "../../utils/data/taxConstants";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export interface SidebarAdSlotProps {
  taxYear?: TaxYear;
}

export default function SidebarAdSlot({ taxYear = 2027 }: SidebarAdSlotProps = {}) {
  const cfg = TAX_YEAR_CONFIGS[taxYear];
  const priorCfg = taxYear === 2027 ? TAX_YEAR_CONFIGS[2026] : null;
  const deadlines = cfg.quarterlyDeadlines ?? [];
  const priorQ4 = priorCfg?.quarterlyDeadlines?.[3];
  const section179Formatted = cfg.section179MaxDeduction
    ? `$${(cfg.section179MaxDeduction / 1_000_000).toFixed(2)}M`
    : "Year 1 expensing";

  return (
    <div className="w-full space-y-6">
      {/* Dynamic Form 1040-ES Tax Deadlines Card */}
      <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 space-y-4 shadow-xl backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-cyan-400" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
            {taxYear} Tax Deadlines
          </h3>
        </div>

        <p className="text-xs text-slate-400 leading-relaxed">
          IRS Form 1040-ES quarterly estimated payments follow these statutory due dates:
        </p>

        <ul className="space-y-2.5 text-xs text-slate-300">
          {deadlines.map((deadline, index) => (
            <li
              key={deadline.quarter}
              className={`flex items-center justify-between ${
                index < deadlines.length - 1 ? "border-b border-white/5 pb-2" : ""
              }`}
            >
              <span className="text-slate-400">
                {deadline.quarter} ({deadline.period})
              </span>
              <strong className="text-cyan-300 text-right shrink-0 ml-2">{deadline.dueDate}</strong>
            </li>
          ))}
        </ul>

        {priorQ4 ? (
          <p className="rounded-xl border border-amber-400/20 bg-amber-400/10 px-3 py-2 text-[11px] leading-4 text-amber-200">
            <strong>2026 Q4 reminder:</strong> Due {priorQ4.dueDate}.
          </p>
        ) : null}

        <Link
          href="/calculators/quarterly-taxes"
          className="mt-2 block w-full rounded-xl border border-cyan-400/20 bg-cyan-400/10 py-2.5 text-center text-xs font-semibold text-cyan-300 hover:bg-cyan-400/20 transition-all"
        >
          Open 1040-ES Calculator &rarr;
        </Link>
      </div>

      {/* Dynamic Tax Strategy Quick Tips */}
      <div className="theme-card rounded-3xl border border-white/10 bg-slate-900/80 p-6 space-y-3 shadow-xl backdrop-blur-sm">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
          Tax Strategy Checklist ({taxYear})
        </h3>
        <ul className="space-y-2 text-xs text-slate-400">
          <li>
            &bull; <strong>Section 179:</strong> Up to {section179Formatted} immediate expensing cap in {taxYear}
            {cfg.section179HeavySuvCap
              ? ` (Heavy SUV cap: ${currency.format(cfg.section179HeavySuvCap)})`
              : ""}
            .
          </li>
          <li>
            &bull; <strong>Mileage:</strong> {cfg.businessMileageRateShortLabel}
            {priorCfg ? ` (${priorCfg.year}: ${priorCfg.businessMileageRateShortLabel})` : ""}.
          </li>
          <li>
            &bull; <strong>Health Insurance:</strong> 100% above-the-line deduction (IRC §162(l)) — capped at net profit; excludes months eligible for an employer-subsidized plan (own or spouse&apos;s).
          </li>
          <li>
            &bull; <strong>Solo 401(k):</strong> Up to {currency.format(cfg.solo401kTotalCap)} total ({currency.format(cfg.solo401kEmployeeCap)} deferral)
            {priorCfg ? `; ${priorCfg.year}: ${currency.format(priorCfg.solo401kTotalCap)}` : ""}.
          </li>
          {cfg.qbi ? (
            <li>
              &bull; <strong>QBI (§199A):</strong> {currency.format(cfg.qbi.minDeduction)} min (≥{currency.format(cfg.qbi.minActiveQbiForFloor)} active QBI); {currency.format(cfg.qbi.phaseInStart.single)} Single / {currency.format(cfg.qbi.phaseInStart.married)} MFJ threshold.
            </li>
          ) : null}
        </ul>
        <Link
          href="/guides/freelance-tax-deductions"
          className="inline-block text-xs font-semibold text-cyan-400 hover:underline pt-1"
        >
          Explore Top Write-Offs &rarr;
        </Link>
      </div>
    </div>
  );
}
