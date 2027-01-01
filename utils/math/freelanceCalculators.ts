import type {
  FilingStatus,
  HourlyRateConfig,
  HourlyRateResult,
  MarginInputPayload,
  MarginResult,
  Quarterly1040ESInput,
  Quarterly1040ESResult,
  SCorpComparisonInput,
  SCorpComparisonResult,
  TargetHourlyRateConfig,
  TaxBreakdownResult,
  TaxInputPayload,
  TaxYear,
  W2Vs1099Input,
  W2Vs1099Result,
} from "../../types/financial";
import {
  ADDITIONAL_MEDICARE_THRESHOLD,
  TAX_YEAR_CONFIGS,
} from "../data/taxConstants";
import {
  calculateBracketTax,
  calculateStateIncomeTax,
} from "../data/stateTaxData";

function nonNegative(value: number): number {
  return Number.isFinite(value) ? Math.max(0, value) : 0;
}

function calculateFederalTax(
  taxableIncome: number,
  filingStatus: FilingStatus,
  taxYear: TaxYear = 2026,
): number {
  const brackets = TAX_YEAR_CONFIGS[taxYear].federalBrackets[filingStatus];
  return calculateBracketTax(nonNegative(taxableIncome), brackets);
}

export function estimateSelfEmploymentTax(
  payload: TaxInputPayload,
): TaxBreakdownResult {
  const taxYear: TaxYear = payload.taxYear ?? 2026;
  const yearConfig = TAX_YEAR_CONFIGS[taxYear];
  const grossIncome = nonNegative(payload.grossIncome);
  const businessExpenses = nonNegative(payload.businessExpenses);
  const netProfit = grossIncome - businessExpenses;
  const taxableBaseSE = Math.max(0, netProfit) * 0.9235;

  const w2SocialSecurityWages = nonNegative(payload.w2SocialSecurityWages ?? 0);
  const w2MedicareWages = nonNegative(payload.w2MedicareWages ?? 0);
  const remainingSocialSecurityBase = Math.max(
    0,
    yearConfig.socialSecurityWageBase - w2SocialSecurityWages,
  );

  const socialSecurityTax =
    Math.min(taxableBaseSE, remainingSocialSecurityBase) * 0.124;
  const medicareTax = taxableBaseSE * 0.029;
  const selfEmploymentTax = socialSecurityTax + medicareTax;
  const additionalMedicareTax =
    Math.max(
      0,
      w2MedicareWages +
        taxableBaseSE -
        ADDITIONAL_MEDICARE_THRESHOLD[payload.filingStatus],
    ) * 0.009;

  const standardDeduction = yearConfig.standardDeduction[payload.filingStatus];
  const deductibleHalfSETax = selfEmploymentTax * 0.5;
  const qbiEligibleIncome = Math.max(0, netProfit - deductibleHalfSETax);
  const taxableIncomeBeforeQBI = Math.max(
    0,
    qbiEligibleIncome - standardDeduction,
  );

  // Assumes an eligible QBI business and no capital gains or high-income QBI phaseouts.
  const qbiDeduction = Math.min(
    qbiEligibleIncome * 0.2,
    taxableIncomeBeforeQBI * 0.2,
  );
  const taxableIncomeFed = taxableIncomeBeforeQBI - qbiDeduction;
  const estimatedFederalTax = calculateFederalTax(
    taxableIncomeFed,
    payload.filingStatus,
    taxYear,
  );
  const estimatedStateTax = calculateStateIncomeTax(
    netProfit,
    payload.filingStatus,
    payload.stateTaxRate,
    payload.stateCode,
    deductibleHalfSETax,
    taxYear,
  );
  const totalTax =
    selfEmploymentTax +
    additionalMedicareTax +
    estimatedFederalTax +
    estimatedStateTax;

  return {
    netProfit,
    taxableBaseSE,
    selfEmploymentTax,
    additionalMedicareTax,
    standardDeduction,
    qbiDeduction,
    taxableIncomeFed,
    estimatedFederalTax,
    estimatedStateTax,
    totalTax,
    netAfterTaxes: netProfit - totalTax,
  };
}

function getWorkCapacity(
  billableHoursPerWeek: number,
  weeksOff: number,
): Pick<HourlyRateResult, "totalWorkWeeks" | "totalBillableHours"> {
  const totalWorkWeeks = Math.max(0, 52 - nonNegative(weeksOff));
  const totalBillableHours = totalWorkWeeks * nonNegative(billableHoursPerWeek);

  return { totalWorkWeeks, totalBillableHours };
}

export function calculateHourlyRate(
  config: HourlyRateConfig,
): HourlyRateResult {
  const requiredGrossRevenue =
    nonNegative(config.targetNetSalary) +
    nonNegative(config.estimatedTaxes) +
    nonNegative(config.annualOverhead);
  const { totalWorkWeeks, totalBillableHours } = getWorkCapacity(
    config.billableHoursPerWeek,
    config.weeksOff,
  );

  return {
    requiredGrossRevenue,
    totalWorkWeeks,
    totalBillableHours,
    minimumHourlyRate:
      totalBillableHours > 0
        ? requiredGrossRevenue / totalBillableHours
        : null,
  };
}

export function calculateTargetHourlyRate(
  config: TargetHourlyRateConfig,
): HourlyRateResult {
  const targetNetSalary = nonNegative(config.targetNetSalary);
  const annualOverhead = nonNegative(config.annualOverhead);
  const { totalWorkWeeks, totalBillableHours } = getWorkCapacity(
    config.billableHoursPerWeek,
    config.weeksOff,
  );

  if (totalBillableHours === 0) {
    return {
      requiredGrossRevenue: 0,
      totalWorkWeeks,
      totalBillableHours,
      minimumHourlyRate: null,
    };
  }

  const netAfterTaxesAt = (grossIncome: number): number =>
    estimateSelfEmploymentTax({
      grossIncome,
      businessExpenses: annualOverhead,
      filingStatus: config.filingStatus,
      stateTaxRate: config.stateTaxRate,
      stateCode: config.stateCode,
      taxYear: config.taxYear ?? 2026,
      w2SocialSecurityWages: config.w2SocialSecurityWages,
      w2MedicareWages: config.w2MedicareWages,
    }).netAfterTaxes;

  let lowerBound = annualOverhead;
  let upperBound = Math.max(annualOverhead + targetNetSalary * 2 + 1, 1);

  while (netAfterTaxesAt(upperBound) < targetNetSalary) {
    upperBound *= 2;
  }

  for (let iteration = 0; iteration < 60; iteration += 1) {
    const midpoint = (lowerBound + upperBound) / 2;
    if (netAfterTaxesAt(midpoint) < targetNetSalary) {
      lowerBound = midpoint;
    } else {
      upperBound = midpoint;
    }
  }

  return {
    requiredGrossRevenue: upperBound,
    totalWorkWeeks,
    totalBillableHours,
    minimumHourlyRate: upperBound / totalBillableHours,
  };
}

export function estimateProjectMargin(
  payload: MarginInputPayload,
): MarginResult {
  const revenue = nonNegative(payload.projectFee);
  const directCosts = nonNegative(payload.directCosts);
  const grossMarginAmount = revenue - directCosts;

  return {
    grossMarginAmount,
    grossMarginPercentage:
      revenue > 0 ? (grossMarginAmount / revenue) * 100 : null,
  };
}

export function compare1099VsW2(input: W2Vs1099Input): W2Vs1099Result {
  const yearConfig = TAX_YEAR_CONFIGS[input.taxYear];
  const w2Salary = nonNegative(input.w2BaseSalary);
  const employerMatch =
    w2Salary * (nonNegative(input.employer401kMatchPercent) / 100);
  const employerHealth = nonNegative(input.employerHealthContribution);
  const w2EquivalentTotalValue = w2Salary + employerMatch + employerHealth;

  const w2FicaSS = Math.min(w2Salary, yearConfig.socialSecurityWageBase) * 0.062;
  const w2FicaMed = w2Salary * 0.0145;
  const w2AddMed =
    Math.max(0, w2Salary - ADDITIONAL_MEDICARE_THRESHOLD[input.filingStatus]) *
    0.009;
  const w2FedTaxable = Math.max(
    0,
    w2Salary - yearConfig.standardDeduction[input.filingStatus],
  );
  const w2FedTax = calculateFederalTax(
    w2FedTaxable,
    input.filingStatus,
    input.taxYear,
  );
  const w2StateTax = calculateStateIncomeTax(
    w2Salary,
    input.filingStatus,
    0,
    input.stateCode,
    0,
    input.taxYear,
  );
  const w2NetAfterTax =
    w2Salary - (w2FicaSS + w2FicaMed + w2AddMed + w2FedTax + w2StateTax);

  // Target net lifestyle includes replacing employer health (paid out-of-pocket) & 401(k) match
  const healthPremiums = nonNegative(input.selfFundedHealthAnnual);
  const businessOverhead = nonNegative(input.annualOverhead);
  const targetDisposableAfterHealth = w2NetAfterTax + employerMatch;

  const ptoWeeks = Math.min(26, nonNegative(input.paidTimeOffDays) / 5);
  const workWeeks = Math.max(1, 52 - ptoWeeks);
  const billableHoursPerYear =
    workWeeks * nonNegative(input.billableHoursPerWeek);

  // Per IRC §162(l), self-employed health insurance reduces federal income tax (not SECA tax)
  const disposableAfterHealthAt = (grossIncome: number): number => {
    const base = estimateSelfEmploymentTax({
      grossIncome,
      businessExpenses: businessOverhead,
      filingStatus: input.filingStatus,
      stateTaxRate: 0,
      stateCode: input.stateCode,
      taxYear: input.taxYear,
    });
    const allowedHealthDeduction = Math.min(
      healthPremiums,
      Math.max(0, base.netProfit - base.selfEmploymentTax * 0.5),
    );
    const fedTaxWithoutHealth = base.estimatedFederalTax;
    const adjustedFedTaxable = Math.max(
      0,
      base.taxableIncomeFed - allowedHealthDeduction * 0.8,
    );
    const fedTaxWithHealth = calculateFederalTax(
      adjustedFedTaxable,
      input.filingStatus,
      input.taxYear,
    );
    const healthTaxSavings = Math.max(0, fedTaxWithoutHealth - fedTaxWithHealth);
    return base.netAfterTaxes + healthTaxSavings - healthPremiums;
  };

  let required1099GrossRevenue = 0;
  if (billableHoursPerYear > 0) {
    let low = businessOverhead;
    let high = Math.max(businessOverhead + (targetDisposableAfterHealth + healthPremiums) * 2 + 1, 1);
    while (disposableAfterHealthAt(high) < targetDisposableAfterHealth) {
      high *= 2;
    }
    for (let i = 0; i < 60; i += 1) {
      const mid = (low + high) / 2;
      if (disposableAfterHealthAt(mid) < targetDisposableAfterHealth) {
        low = mid;
      } else {
        high = mid;
      }
    }
    required1099GrossRevenue = high;
  }

  const freelanceTaxesAtTarget = estimateSelfEmploymentTax({
    grossIncome: required1099GrossRevenue,
    businessExpenses: businessOverhead,
    filingStatus: input.filingStatus,
    stateTaxRate: 0,
    stateCode: input.stateCode,
    taxYear: input.taxYear,
  });

  const w2HourlyEquivalent = w2Salary / 2_080;
  const required1099HourlyRate =
    billableHoursPerYear > 0
      ? required1099GrossRevenue / billableHoursPerYear
      : null;
  const rateMultiplier =
    required1099HourlyRate !== null && w2HourlyEquivalent > 0
      ? required1099HourlyRate / w2HourlyEquivalent
      : null;

  return {
    w2EquivalentTotalValue,
    w2NetAfterTax,
    w2HourlyEquivalent,
    required1099GrossRevenue,
    required1099HourlyRate,
    rateMultiplier,
    billableHoursPerYear,
    freelanceTaxesAtTarget,
  };
}

export function estimateQuarterly1040ES(
  input: Quarterly1040ESInput,
): Quarterly1040ESResult {
  const breakdown = estimateSelfEmploymentTax({
    grossIncome: input.projectedGrossRevenue,
    businessExpenses: input.projectedBusinessExpenses,
    filingStatus: input.filingStatus,
    stateTaxRate: 0,
    stateCode: input.stateCode,
    taxYear: input.taxYear,
    w2SocialSecurityWages: input.w2SocialSecurityWages,
    w2MedicareWages: input.w2MedicareWages ?? input.w2SocialSecurityWages,
  });

  const currentYearFederalAndSE =
    breakdown.selfEmploymentTax +
    breakdown.additionalMedicareTax +
    breakdown.estimatedFederalTax;
  const requiredCurrentYear90 = currentYearFederalAndSE * 0.9;
  const safeHarborThresholdPercent: 100 | 110 = input.priorYearAgiOver150k
    ? 110
    : 100;
  const requiredPriorYearSafeHarbor =
    nonNegative(input.priorYearTotalTax) * (safeHarborThresholdPercent / 100);

  const safeHarborTargetAnnual =
    input.priorYearTotalTax > 0
      ? Math.min(requiredCurrentYear90, requiredPriorYearSafeHarbor)
      : requiredCurrentYear90;

  const w2Withholding = nonNegative(input.w2FederalWithholding);
  const remainingAnnualDueAfterWithholding = Math.max(
    0,
    safeHarborTargetAnnual - w2Withholding,
  );
  const netExpectedOwedAtFiling = Math.max(
    0,
    currentYearFederalAndSE - w2Withholding,
  );

  return {
    currentYearFederalAndSE,
    currentYearStateTax: breakdown.estimatedStateTax,
    requiredCurrentYear90,
    requiredPriorYearSafeHarbor,
    safeHarborTargetAnnual,
    safeHarborThresholdPercent,
    remainingAnnualDueAfterWithholding,
    quarterlyInstallment: remainingAnnualDueAfterWithholding / 4,
    quarterlyStateReserve: breakdown.estimatedStateTax / 4,
    requiresEstimatedPayments: netExpectedOwedAtFiling >= 1_000,
  };
}

export function compareSCorpVsSoleProp(
  input: SCorpComparisonInput,
): SCorpComparisonResult {
  const yearConfig = TAX_YEAR_CONFIGS[input.taxYear];
  const profit = nonNegative(input.netBusinessProfit);
  const standardDeduction = yearConfig.standardDeduction[input.filingStatus];

  // 1. Sole Proprietor / Single-Member LLC baseline
  const solePropSEBase = profit * 0.9235;
  const solePropSETax =
    Math.min(solePropSEBase, yearConfig.socialSecurityWageBase) * 0.124 +
    solePropSEBase * 0.029;
  const solePropAdjustedIncome = Math.max(0, profit - solePropSETax * 0.5);
  const solePropBeforeQbi = Math.max(
    0,
    solePropAdjustedIncome - standardDeduction,
  );
  const solePropQbiDeduction = Math.min(
    solePropAdjustedIncome * 0.2,
    solePropBeforeQbi * 0.2,
  );
  const solePropFederalTax = calculateFederalTax(
    solePropBeforeQbi - solePropQbiDeduction,
    input.filingStatus,
    input.taxYear,
  );
  const solePropTotalFedAndSE = solePropSETax + solePropFederalTax;

  // 2. S-Corporation (Form 2553)
  const adminCost = nonNegative(input.annualAdminAndPayrollCost);
  const profitAfterAdmin = Math.max(0, profit - adminCost);
  const salary = Math.min(nonNegative(input.reasonableW2Salary), profitAfterAdmin);

  const employerFica =
    Math.min(salary, yearConfig.socialSecurityWageBase) * 0.062 +
    salary * 0.0145;
  const employeeFica = employerFica;
  const scorpPayrollFica = employerFica + employeeFica;

  // Employer payroll tax reduces S-Corp ordinary business profit (K-1)
  const scorpShareholderDistribution = Math.max(
    0,
    profitAfterAdmin - salary - employerFica,
  );
  const scorpCombinedPersonalIncome = salary + scorpShareholderDistribution;
  const scorpBeforeQbi = Math.max(
    0,
    scorpCombinedPersonalIncome - standardDeduction,
  );
  // QBI deduction applies only to the K-1 pass-through business income, not W-2 officer salary
  const scorpQbiDeduction = Math.min(
    scorpShareholderDistribution * 0.2,
    scorpBeforeQbi * 0.2,
  );
  const scorpFederalTax = calculateFederalTax(
    scorpBeforeQbi - scorpQbiDeduction,
    input.filingStatus,
    input.taxYear,
  );
  const scorpTotalCost = scorpPayrollFica + scorpFederalTax + adminCost;
  const netAnnualSavings = solePropTotalFedAndSE - scorpTotalCost;

  return {
    solePropSETax,
    solePropQbiDeduction,
    solePropFederalTax,
    solePropTotalFedAndSE,
    scorpPayrollFica,
    scorpShareholderDistribution,
    scorpQbiDeduction,
    scorpFederalTax,
    scorpAdminCost: adminCost,
    scorpTotalCost,
    netAnnualSavings,
    recommended: netAnnualSavings > 1_500,
  };
}
