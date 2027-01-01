export type FilingStatus = "single" | "married";
export type TaxYear = 2025 | 2026 | 2027;

export interface TaxInputPayload {
  grossIncome: number;
  businessExpenses: number;
  filingStatus: FilingStatus;
  stateTaxRate: number;
  /** Optional 2-letter US state code (e.g. "CA", "NY", "TX") for bracketed/flat state modeling. */
  stateCode?: string;
  /** Tax year used for IRS standard deduction, SS wage base, and federal brackets. Defaults to 2026. */
  taxYear?: TaxYear;
  /** Social Security wages from employment; used to reduce the remaining SS wage base. */
  w2SocialSecurityWages?: number;
  /** Medicare wages from employment; used for the Additional Medicare Tax estimate. */
  w2MedicareWages?: number;
}

export interface TaxBreakdownResult {
  /** Can be negative when deductible expenses exceed revenue. */
  netProfit: number;
  taxableBaseSE: number;
  selfEmploymentTax: number;
  additionalMedicareTax: number;
  standardDeduction: number;
  qbiDeduction: number;
  taxableIncomeFed: number;
  estimatedFederalTax: number;
  estimatedStateTax: number;
  totalTax: number;
  netAfterTaxes: number;
}

export interface HourlyRateConfig {
  /** Desired annual take-home pay after taxes. */
  targetNetSalary: number;
  /** Annual tax estimate, when using a manually supplied estimate. */
  estimatedTaxes: number;
  annualOverhead: number;
  /** Hours available to invoice after admin, sales, and delivery overhead. */
  billableHoursPerWeek: number;
  weeksOff: number;
}

export interface TargetHourlyRateConfig {
  targetNetSalary: number;
  annualOverhead: number;
  billableHoursPerWeek: number;
  weeksOff: number;
  filingStatus: FilingStatus;
  stateTaxRate: number;
  stateCode?: string;
  taxYear?: TaxYear;
  w2SocialSecurityWages?: number;
  w2MedicareWages?: number;
}

export interface HourlyRateResult {
  requiredGrossRevenue: number;
  totalWorkWeeks: number;
  totalBillableHours: number;
  /** Null means there are no billable hours available. */
  minimumHourlyRate: number | null;
}

export interface MarginInputPayload {
  projectFee: number;
  directCosts: number;
}

export interface MarginResult {
  grossMarginAmount: number;
  /** Null when revenue is zero because a percentage would be undefined. */
  grossMarginPercentage: number | null;
}

export interface W2Vs1099Input {
  w2BaseSalary: number;
  employerHealthContribution: number;
  employer401kMatchPercent: number;
  paidTimeOffDays: number;
  billableHoursPerWeek: number;
  annualOverhead: number;
  selfFundedHealthAnnual: number;
  filingStatus: FilingStatus;
  stateCode: string;
  taxYear: TaxYear;
}

export interface W2Vs1099Result {
  w2EquivalentTotalValue: number;
  w2NetAfterTax: number;
  w2HourlyEquivalent: number;
  required1099GrossRevenue: number;
  required1099HourlyRate: number | null;
  rateMultiplier: number | null;
  billableHoursPerYear: number;
  freelanceTaxesAtTarget: TaxBreakdownResult;
}

export interface Quarterly1040ESInput {
  projectedGrossRevenue: number;
  projectedBusinessExpenses: number;
  priorYearTotalTax: number;
  priorYearAgiOver150k: boolean;
  w2FederalWithholding: number;
  w2SocialSecurityWages: number;
  /** Optional Box 5 Medicare wages if higher than Box 3 Social Security wages (for Additional Medicare Tax). */
  w2MedicareWages?: number;
  filingStatus: FilingStatus;
  stateCode: string;
  taxYear: TaxYear;
}

export interface Quarterly1040ESResult {
  currentYearFederalAndSE: number;
  currentYearStateTax: number;
  requiredCurrentYear90: number;
  requiredPriorYearSafeHarbor: number;
  safeHarborTargetAnnual: number;
  safeHarborThresholdPercent: 100 | 110;
  remainingAnnualDueAfterWithholding: number;
  quarterlyInstallment: number;
  quarterlyStateReserve: number;
  requiresEstimatedPayments: boolean;
}

export interface SCorpComparisonInput {
  netBusinessProfit: number;
  reasonableW2Salary: number;
  annualAdminAndPayrollCost: number;
  filingStatus: FilingStatus;
  stateCode: string;
  taxYear: TaxYear;
}

export interface SCorpComparisonResult {
  solePropSETax: number;
  solePropQbiDeduction: number;
  solePropFederalTax: number;
  solePropTotalFedAndSE: number;
  scorpPayrollFica: number;
  scorpShareholderDistribution: number;
  scorpQbiDeduction: number;
  scorpFederalTax: number;
  scorpAdminCost: number;
  scorpTotalCost: number;
  netAnnualSavings: number;
  recommended: boolean;
}
