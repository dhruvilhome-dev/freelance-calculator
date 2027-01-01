import assert from "node:assert/strict";
import {
  calculateTargetHourlyRate,
  compare1099VsW2,
  compareSCorpVsSoleProp,
  estimateProjectMargin,
  estimateQuarterly1040ES,
  estimateSelfEmploymentTax,
} from "./utils/math/freelanceCalculators";

function approximatelyEqual(actual: number, expected: number, tolerance = 0.01): void {
  assert.ok(
    Math.abs(actual - expected) <= tolerance,
    `Expected ${actual} to be within ${tolerance} of ${expected}`,
  );
}

const zeroIncome = estimateSelfEmploymentTax({
  grossIncome: 0,
  businessExpenses: 0,
  filingStatus: "single",
  stateTaxRate: 0,
  taxYear: 2026,
});
assert.equal(zeroIncome.totalTax, 0);
assert.equal(zeroIncome.netAfterTaxes, 0);

const netLoss = estimateSelfEmploymentTax({
  grossIncome: 0,
  businessExpenses: 500,
  filingStatus: "single",
  stateTaxRate: 0,
  taxYear: 2026,
});
assert.equal(netLoss.netProfit, -500);
assert.equal(netLoss.totalTax, 0);
assert.equal(netLoss.netAfterTaxes, -500);

// 2025 SS wage base ($176,100) check
const highIncome2025 = estimateSelfEmploymentTax({
  grossIncome: 300_000,
  businessExpenses: 50_000,
  filingStatus: "single",
  stateTaxRate: 0,
  taxYear: 2025,
});
approximatelyEqual(highIncome2025.taxableBaseSE, 230_875);
approximatelyEqual(highIncome2025.selfEmploymentTax, 28_531.775);
approximatelyEqual(highIncome2025.additionalMedicareTax, 277.875);

// 2026 SS wage base ($184,500) check
const highIncome2026 = estimateSelfEmploymentTax({
  grossIncome: 300_000,
  businessExpenses: 50_000,
  filingStatus: "single",
  stateTaxRate: 0,
  taxYear: 2026,
});
approximatelyEqual(highIncome2026.selfEmploymentTax, 29_573.375);

// Progressive California vs Zero-Tax Texas state check
const caTax = estimateSelfEmploymentTax({
  grossIncome: 150_000,
  businessExpenses: 20_000,
  filingStatus: "single",
  stateTaxRate: 0,
  stateCode: "CA",
  taxYear: 2026,
});
const txTax = estimateSelfEmploymentTax({
  grossIncome: 150_000,
  businessExpenses: 20_000,
  filingStatus: "single",
  stateTaxRate: 0,
  stateCode: "TX",
  taxYear: 2026,
});
assert.equal(txTax.estimatedStateTax, 0);
approximatelyEqual(Math.round(caTax.estimatedStateTax), 6_847, 1);

const targetRate = calculateTargetHourlyRate({
  targetNetSalary: 80_000,
  annualOverhead: 20_000,
  billableHoursPerWeek: 30,
  weeksOff: 4,
  filingStatus: "single",
  stateTaxRate: 0,
  taxYear: 2026,
});
assert.notEqual(targetRate.minimumHourlyRate, null);
assert.ok(targetRate.requiredGrossRevenue > 100_000);

const zeroCapacityRate = calculateTargetHourlyRate({
  targetNetSalary: 80_000,
  annualOverhead: 20_000,
  billableHoursPerWeek: 0,
  weeksOff: 4,
  filingStatus: "single",
  stateTaxRate: 0,
  taxYear: 2026,
});
assert.equal(zeroCapacityRate.minimumHourlyRate, null);

const lossMargin = estimateProjectMargin({ projectFee: 1_000, directCosts: 1_500 });
assert.equal(lossMargin.grossMarginAmount, -500);
assert.equal(lossMargin.grossMarginPercentage, -50);
assert.equal(
  estimateProjectMargin({ projectFee: 0, directCosts: 500 }).grossMarginPercentage,
  null,
);

const w2Comparison = compare1099VsW2({
  w2BaseSalary: 100_000,
  employerHealthContribution: 8_000,
  employer401kMatchPercent: 4,
  paidTimeOffDays: 20,
  billableHoursPerWeek: 30,
  annualOverhead: 6_000,
  selfFundedHealthAnnual: 8_400,
  filingStatus: "single",
  stateCode: "TX",
  taxYear: 2026,
});
assert.ok(w2Comparison.required1099GrossRevenue > 120_000);
assert.ok((w2Comparison.rateMultiplier ?? 0) > 1.5);

const q1040 = estimateQuarterly1040ES({
  projectedGrossRevenue: 140_000,
  projectedBusinessExpenses: 20_000,
  priorYearTotalTax: 24_000,
  priorYearAgiOver150k: false,
  w2FederalWithholding: 0,
  w2SocialSecurityWages: 0,
  filingStatus: "single",
  stateCode: "TX",
  taxYear: 2026,
});
assert.equal(q1040.requiresEstimatedPayments, true);
approximatelyEqual(q1040.quarterlyInstallment, 6_000);

const scorp = compareSCorpVsSoleProp({
  netBusinessProfit: 160_000,
  reasonableW2Salary: 75_000,
  annualAdminAndPayrollCost: 2_500,
  filingStatus: "single",
  stateCode: "TX",
  taxYear: 2026,
});
assert.ok(scorp.netAnnualSavings > 3_000);
assert.equal(scorp.recommended, true);

// 2027 SS wage base ($192,300) check
const highIncome2027 = estimateSelfEmploymentTax({
  grossIncome: 300_000,
  businessExpenses: 50_000,
  filingStatus: "single",
  stateTaxRate: 0,
  taxYear: 2027,
});
approximatelyEqual(highIncome2027.selfEmploymentTax, 30_540.575);

// QA default check ($120k gross, $20k expenses, Single, 0% state) with rounded component sum
const qaCases = [
  { year: 2025 as const, expectedSE: 14_130, expectedFed: 8_499, expectedTotal: 22_629 },
  { year: 2026 as const, expectedSE: 14_130, expectedFed: 8_235, expectedTotal: 22_365, expectedQtr: 5_591 },
  { year: 2027 as const, expectedSE: 14_130, expectedFed: 7_976, expectedTotal: 22_106, expectedQtr: 5_527 },
];
for (const tc of qaCases) {
  const res = estimateSelfEmploymentTax({
    grossIncome: 120_000,
    businessExpenses: 20_000,
    filingStatus: "single",
    stateTaxRate: 0,
    taxYear: tc.year,
  });
  const se = Math.round(res.selfEmploymentTax);
  const fed = Math.round(res.estimatedFederalTax);
  assert.equal(se, tc.expectedSE);
  assert.equal(fed, tc.expectedFed);
  assert.equal(se + fed, tc.expectedTotal);
  if (tc.expectedQtr !== undefined) {
    assert.equal(Math.round((se + fed) / 4), tc.expectedQtr);
  }
}

// Dual W-2 + 1099 Box 5 Medicare wages > Box 3 SS wages check
const q1040WithMed = estimateQuarterly1040ES({
  projectedGrossRevenue: 50_000,
  projectedBusinessExpenses: 0,
  priorYearTotalTax: 0,
  priorYearAgiOver150k: true,
  w2FederalWithholding: 0,
  w2SocialSecurityWages: 184_500,
  w2MedicareWages: 220_000,
  filingStatus: "single",
  stateCode: "TX",
  taxYear: 2026,
});
const q1040WithoutMed = estimateQuarterly1040ES({
  projectedGrossRevenue: 50_000,
  projectedBusinessExpenses: 0,
  priorYearTotalTax: 0,
  priorYearAgiOver150k: true,
  w2FederalWithholding: 0,
  w2SocialSecurityWages: 184_500,
  filingStatus: "single",
  stateCode: "TX",
  taxYear: 2026,
});
assert.ok(q1040WithMed.currentYearFederalAndSE > q1040WithoutMed.currentYearFederalAndSE);

// State deduction/exemption checks (CA 2025 vs 2026, NY std ded, NJ threshold, MA exemption)
const ca2025 = estimateSelfEmploymentTax({ grossIncome: 150_000, businessExpenses: 20_000, filingStatus: "single", stateTaxRate: 0, stateCode: "CA", taxYear: 2025 });
assert.ok(ca2025.estimatedStateTax > caTax.estimatedStateTax);
const njBelow = estimateSelfEmploymentTax({ grossIncome: 10_000, businessExpenses: 0, filingStatus: "single", stateTaxRate: 0, stateCode: "NJ", taxYear: 2026 });
assert.equal(njBelow.estimatedStateTax, 0);
const maCheck = estimateSelfEmploymentTax({ grossIncome: 4_400, businessExpenses: 0, filingStatus: "single", stateTaxRate: 0, stateCode: "MA", taxYear: 2026 });
assert.equal(maCheck.estimatedStateTax, 0);
const nyCheck = estimateSelfEmploymentTax({ grossIncome: 8_000, businessExpenses: 0, filingStatus: "single", stateTaxRate: 0, stateCode: "NY", taxYear: 2026 });
assert.equal(nyCheck.estimatedStateTax, 0);

console.log("Calculator verification passed.");
