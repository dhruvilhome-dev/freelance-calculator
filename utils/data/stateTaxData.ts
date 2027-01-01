import type { FilingStatus, TaxYear } from "../../types/financial";
import type { TaxBracket } from "./taxConstants";

export interface StateTaxRule {
  code: string;
  name: string;
  model: "none" | "flat" | "progressive";
  /** Flat rate or representative marginal rate summary for display. */
  flatOrSummaryRate: number;
  brackets?: Record<FilingStatus, readonly TaxBracket[]>;
  notes?: string;
}

const CA_SINGLE_BRACKETS: readonly TaxBracket[] = [
  { limit: 11_456, rate: 0.01 },
  { limit: 27_157, rate: 0.02 },
  { limit: 42_861, rate: 0.04 },
  { limit: 59_498, rate: 0.06 },
  { limit: 75_197, rate: 0.08 },
  { limit: 384_109, rate: 0.093 },
  { limit: 460_927, rate: 0.103 },
  { limit: 768_213, rate: 0.113 },
  { limit: 1_000_000, rate: 0.123 },
  { limit: Infinity, rate: 0.133 },
];

const CA_MARRIED_BRACKETS: readonly TaxBracket[] = [
  { limit: 22_912, rate: 0.01 },
  { limit: 54_314, rate: 0.02 },
  { limit: 85_722, rate: 0.04 },
  { limit: 118_996, rate: 0.06 },
  { limit: 150_394, rate: 0.08 },
  { limit: 768_218, rate: 0.093 },
  { limit: 921_854, rate: 0.103 },
  { limit: 1_000_000, rate: 0.113 },
  { limit: 1_536_426, rate: 0.123 },
  { limit: Infinity, rate: 0.133 },
];

const CA_STANDARD_DEDUCTION_BY_YEAR: Record<TaxYear, Record<FilingStatus, number>> = {
  2025: { single: 5_706, married: 11_412 },
  2026: { single: 5_900, married: 11_800 },
  2027: { single: 5_900, married: 11_800 }, // 2026 baseline until FTB publishes final 2027 index
};

const CA_EXEMPTION_CREDIT_BY_YEAR: Record<TaxYear, Record<FilingStatus, number>> = {
  2025: { single: 153, married: 306 },
  2026: { single: 158, married: 316 },
  2027: { single: 158, married: 316 }, // 2026 baseline until FTB publishes final 2027 index
};

const NY_STANDARD_DEDUCTION: Record<FilingStatus, number> = {
  single: 8_000,
  married: 16_050,
};

const NJ_PERSONAL_EXEMPTION: Record<FilingStatus, number> = {
  single: 1_000,
  married: 2_000,
};

const NJ_FILING_THRESHOLD: Record<FilingStatus, number> = {
  single: 10_000,
  married: 20_000,
};

const MA_PERSONAL_EXEMPTION: Record<FilingStatus, number> = {
  single: 4_400,
  married: 8_800,
};

const NY_SINGLE_BRACKETS: readonly TaxBracket[] = [
  { limit: 8_500, rate: 0.04 },
  { limit: 11_700, rate: 0.045 },
  { limit: 13_900, rate: 0.0525 },
  { limit: 80_650, rate: 0.055 },
  { limit: 215_400, rate: 0.06 },
  { limit: 1_077_550, rate: 0.0685 },
  { limit: 5_000_000, rate: 0.0965 },
  { limit: 25_000_000, rate: 0.103 },
  { limit: Infinity, rate: 0.109 },
];

const NY_MARRIED_BRACKETS: readonly TaxBracket[] = [
  { limit: 17_150, rate: 0.04 },
  { limit: 23_600, rate: 0.045 },
  { limit: 27_900, rate: 0.0525 },
  { limit: 161_550, rate: 0.055 },
  { limit: 323_200, rate: 0.06 },
  { limit: 2_155_350, rate: 0.0685 },
  { limit: 5_000_000, rate: 0.0965 },
  { limit: 25_000_000, rate: 0.103 },
  { limit: Infinity, rate: 0.109 },
];

const NJ_SINGLE_BRACKETS: readonly TaxBracket[] = [
  { limit: 20_000, rate: 0.014 },
  { limit: 35_000, rate: 0.0175 },
  { limit: 40_000, rate: 0.035 },
  { limit: 75_000, rate: 0.05525 },
  { limit: 500_000, rate: 0.0637 },
  { limit: 1_000_000, rate: 0.0897 },
  { limit: Infinity, rate: 0.1075 },
];

const NJ_MARRIED_BRACKETS: readonly TaxBracket[] = [
  { limit: 20_000, rate: 0.014 },
  { limit: 50_000, rate: 0.0175 },
  { limit: 70_000, rate: 0.0245 },
  { limit: 80_000, rate: 0.035 },
  { limit: 150_000, rate: 0.05525 },
  { limit: 500_000, rate: 0.0637 },
  { limit: 1_000_000, rate: 0.0897 },
  { limit: Infinity, rate: 0.1075 },
];

const MA_BRACKETS: readonly TaxBracket[] = [
  { limit: 1_083_150, rate: 0.05 },
  { limit: Infinity, rate: 0.09 },
];

export const US_STATES_TAX_DATA: readonly StateTaxRule[] = [
  { code: "NONE", name: "No State Income Tax (0%)", model: "none", flatOrSummaryRate: 0 },
  { code: "AL", name: "Alabama (AL)", model: "flat", flatOrSummaryRate: 0.05, notes: "Top 5% marginal rate above $3,000 (Single)" },
  { code: "AK", name: "Alaska (AK)", model: "none", flatOrSummaryRate: 0, notes: "No state personal income tax" },
  { code: "AZ", name: "Arizona (AZ)", model: "flat", flatOrSummaryRate: 0.025, notes: "2.5% flat state income tax" },
  { code: "AR", name: "Arkansas (AR)", model: "flat", flatOrSummaryRate: 0.039, notes: "3.9% top state rate" },
  {
    code: "CA",
    name: "California (CA)",
    model: "progressive",
    flatOrSummaryRate: 0.093,
    brackets: { single: CA_SINGLE_BRACKETS, married: CA_MARRIED_BRACKETS },
    notes: "2026 FTB progressive tiers 1%–13.3% incl. $5,900/$11,800 std. ded. & $158/$316 credit (excl. LLC fee & optional DIEC)",
  },
  { code: "CO", name: "Colorado (CO)", model: "flat", flatOrSummaryRate: 0.044, notes: "4.4% flat state income tax" },
  { code: "CT", name: "Connecticut (CT)", model: "flat", flatOrSummaryRate: 0.055, notes: "Progressive 2%–6.99%; ~5.5% blended estimate" },
  { code: "DE", name: "Delaware (DE)", model: "flat", flatOrSummaryRate: 0.058, notes: "Progressive 2.2%–6.6%; ~5.8% blended estimate" },
  { code: "DC", name: "District of Columbia (DC)", model: "flat", flatOrSummaryRate: 0.085, notes: "Progressive 4%–10.75%; ~8.5% blended estimate" },
  { code: "FL", name: "Florida (FL)", model: "none", flatOrSummaryRate: 0, notes: "No state personal income tax" },
  { code: "GA", name: "Georgia (GA)", model: "flat", flatOrSummaryRate: 0.0519, notes: "Flat state income tax rate (~5.19%)" },
  { code: "HI", name: "Hawaii (HI)", model: "flat", flatOrSummaryRate: 0.075, notes: "Progressive 1.4%–11% + GET; ~7.5% blended estimate" },
  { code: "ID", name: "Idaho (ID)", model: "flat", flatOrSummaryRate: 0.05695, notes: "5.695% flat income tax above threshold" },
  { code: "IL", name: "Illinois (IL)", model: "flat", flatOrSummaryRate: 0.0495, notes: "4.95% flat personal income tax" },
  { code: "IN", name: "Indiana (IN)", model: "flat", flatOrSummaryRate: 0.03, notes: "~3.0% state flat rate (excludes county rates)" },
  { code: "IA", name: "Iowa (IA)", model: "flat", flatOrSummaryRate: 0.038, notes: "3.8% flat state income tax" },
  { code: "KS", name: "Kansas (KS)", model: "flat", flatOrSummaryRate: 0.052, notes: "Two-tier 5.2% / 5.58%" },
  { code: "KY", name: "Kentucky (KY)", model: "flat", flatOrSummaryRate: 0.04, notes: "4.0% flat state income tax" },
  { code: "LA", name: "Louisiana (LA)", model: "flat", flatOrSummaryRate: 0.03, notes: "3.0% flat state income tax" },
  { code: "ME", name: "Maine (ME)", model: "flat", flatOrSummaryRate: 0.0675, notes: "Progressive 5.8%–7.15%" },
  { code: "MD", name: "Maryland (MD)", model: "flat", flatOrSummaryRate: 0.0525, notes: "Progressive state rate (excludes ~3% local county tax)" },
  {
    code: "MA",
    name: "Massachusetts (MA)",
    model: "progressive",
    flatOrSummaryRate: 0.05,
    brackets: { single: MA_BRACKETS, married: MA_BRACKETS },
    notes: "5.0% flat rate + 4.0% Fair Share surtax above ~$1.08M (incl. $4,400/$8,800 personal exemption)",
  },
  { code: "MI", name: "Michigan (MI)", model: "flat", flatOrSummaryRate: 0.0425, notes: "4.25% flat state income tax" },
  { code: "MN", name: "Minnesota (MN)", model: "flat", flatOrSummaryRate: 0.068, notes: "Progressive 5.35%–9.85%; ~6.8% blended estimate" },
  { code: "MS", name: "Mississippi (MS)", model: "flat", flatOrSummaryRate: 0.044, notes: "~4.4% flat above $10,000" },
  { code: "MO", name: "Missouri (MO)", model: "flat", flatOrSummaryRate: 0.047, notes: "Top 4.7% marginal rate" },
  { code: "MT", name: "Montana (MT)", model: "flat", flatOrSummaryRate: 0.059, notes: "4.7% / 5.9% brackets" },
  { code: "NE", name: "Nebraska (NE)", model: "flat", flatOrSummaryRate: 0.052, notes: "Graduated top rate ~5.2%" },
  { code: "NV", name: "Nevada (NV)", model: "none", flatOrSummaryRate: 0, notes: "No state personal income tax" },
  { code: "NH", name: "New Hampshire (NH)", model: "none", flatOrSummaryRate: 0, notes: "No state personal wage/earned income tax" },
  {
    code: "NJ",
    name: "New Jersey (NJ)",
    model: "progressive",
    flatOrSummaryRate: 0.0637,
    brackets: { single: NJ_SINGLE_BRACKETS, married: NJ_MARRIED_BRACKETS },
    notes: "Progressive NJ GIT tiers 1.4%–10.75% (incl. $1k/$2k exemption; $10k/$20k filing threshold)",
  },
  { code: "NM", name: "New Mexico (NM)", model: "flat", flatOrSummaryRate: 0.049, notes: "Progressive 1.7%–5.9%; ~4.9% blended estimate" },
  {
    code: "NY",
    name: "New York (NY)",
    model: "progressive",
    flatOrSummaryRate: 0.06,
    brackets: { single: NY_SINGLE_BRACKETS, married: NY_MARRIED_BRACKETS },
    notes: "NY State progressive tiers 4%–10.9% incl. $8k/$16,050 std. ded. (NYC local tax ~3.88% extra if applicable)",
  },
  { code: "NC", name: "North Carolina (NC)", model: "flat", flatOrSummaryRate: 0.0425, notes: "4.25% flat state income tax" },
  { code: "ND", name: "North Dakota (ND)", model: "flat", flatOrSummaryRate: 0.0195, notes: "0%–2.5%; ~1.95% blended estimate" },
  { code: "OH", name: "Ohio (OH)", model: "flat", flatOrSummaryRate: 0.031, notes: "Graduated 0%–3.5% (excludes municipal income tax)" },
  { code: "OK", name: "Oklahoma (OK)", model: "flat", flatOrSummaryRate: 0.0475, notes: "Top 4.75% marginal rate" },
  { code: "OR", name: "Oregon (OR)", model: "flat", flatOrSummaryRate: 0.0875, notes: "Progressive 4.75%–9.9%; ~8.75% blended estimate" },
  { code: "PA", name: "Pennsylvania (PA)", model: "flat", flatOrSummaryRate: 0.0307, notes: "3.07% flat state tax (excludes local EIT)" },
  { code: "RI", name: "Rhode Island (RI)", model: "flat", flatOrSummaryRate: 0.0475, notes: "Progressive 3.75%–5.99%" },
  { code: "SC", name: "South Carolina (SC)", model: "flat", flatOrSummaryRate: 0.062, notes: "Progressive 0%–6.2%" },
  { code: "SD", name: "South Dakota (SD)", model: "none", flatOrSummaryRate: 0, notes: "No state personal income tax" },
  { code: "TN", name: "Tennessee (TN)", model: "none", flatOrSummaryRate: 0, notes: "No state personal income tax" },
  { code: "TX", name: "Texas (TX)", model: "none", flatOrSummaryRate: 0, notes: "0% personal state income tax ($2.65M Franchise Tax threshold for 2026–2027; PIR 05-102 / OIR 05-167 may apply)" },
  { code: "UT", name: "Utah (UT)", model: "flat", flatOrSummaryRate: 0.0455, notes: "4.55% flat state income tax" },
  { code: "VT", name: "Vermont (VT)", model: "flat", flatOrSummaryRate: 0.066, notes: "Progressive 3.35%–8.75%" },
  { code: "VA", name: "Virginia (VA)", model: "flat", flatOrSummaryRate: 0.055, notes: "Progressive 2%–5.75%" },
  { code: "WA", name: "Washington (WA)", model: "none", flatOrSummaryRate: 0, notes: "No state personal income tax (B&O tax may apply)" },
  { code: "WV", name: "West Virginia (WV)", model: "flat", flatOrSummaryRate: 0.048, notes: "Graduated 2.22%–4.82%" },
  { code: "WI", name: "Wisconsin (WI)", model: "flat", flatOrSummaryRate: 0.053, notes: "Progressive 3.5%–7.65%" },
  { code: "WY", name: "Wyoming (WY)", model: "none", flatOrSummaryRate: 0, notes: "No state personal income tax" },
];

export function getStateTaxRule(stateCode?: string): StateTaxRule | undefined {
  if (!stateCode) return undefined;
  return US_STATES_TAX_DATA.find((item) => item.code === stateCode.toUpperCase());
}

export function calculateBracketTax(
  taxableIncome: number,
  brackets: readonly TaxBracket[],
): number {
  const income = Number.isFinite(taxableIncome) ? Math.max(0, taxableIncome) : 0;
  let tax = 0;
  let previousLimit = 0;

  for (const bracket of brackets) {
    const slice = Math.max(0, Math.min(income, bracket.limit) - previousLimit);
    tax += slice * bracket.rate;
    previousLimit = bracket.limit;
    if (income <= bracket.limit) break;
  }

  return tax;
}

export function calculateStateIncomeTax(
  netProfit: number,
  filingStatus: FilingStatus,
  fallbackRate: number,
  stateCode?: string,
  deductibleHalfSETax = 0,
  taxYear: TaxYear = 2026,
): number {
  const positiveProfit = Number.isFinite(netProfit) ? Math.max(0, netProfit) : 0;
  if (positiveProfit === 0) return 0;

  const rule = getStateTaxRule(stateCode);
  if (!rule) {
    const safeRate = Math.min(1, Number.isFinite(fallbackRate) ? Math.max(0, fallbackRate) : 0);
    return positiveProfit * safeRate;
  }

  if (rule.model === "none") return 0;
  if (rule.model === "progressive" && rule.brackets) {
    if (rule.code === "CA") {
      const caHalfSE = Number.isFinite(deductibleHalfSETax) ? Math.max(0, deductibleHalfSETax) : 0;
      const caTaxable = Math.max(0, positiveProfit - caHalfSE - CA_STANDARD_DEDUCTION_BY_YEAR[taxYear][filingStatus]);
      const grossCaTax = calculateBracketTax(caTaxable, rule.brackets[filingStatus]);
      return Math.max(0, grossCaTax - CA_EXEMPTION_CREDIT_BY_YEAR[taxYear][filingStatus]);
    }
    if (rule.code === "NY") {
      const nyTaxable = Math.max(0, positiveProfit - NY_STANDARD_DEDUCTION[filingStatus]);
      return calculateBracketTax(nyTaxable, rule.brackets[filingStatus]);
    }
    if (rule.code === "NJ") {
      if (positiveProfit <= NJ_FILING_THRESHOLD[filingStatus]) return 0;
      const njTaxable = Math.max(0, positiveProfit - NJ_PERSONAL_EXEMPTION[filingStatus]);
      return calculateBracketTax(njTaxable, rule.brackets[filingStatus]);
    }
    if (rule.code === "MA") {
      const maTaxable = Math.max(0, positiveProfit - MA_PERSONAL_EXEMPTION[filingStatus]);
      return calculateBracketTax(maTaxable, rule.brackets[filingStatus]);
    }
    return calculateBracketTax(positiveProfit, rule.brackets[filingStatus]);
  }
  return positiveProfit * rule.flatOrSummaryRate;
}
