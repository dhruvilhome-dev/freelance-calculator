import type { FilingStatus, TaxYear } from "../../types/financial";

export interface TaxBracket {
  limit: number;
  rate: number;
}

export interface QuarterlyDeadline {
  quarter: "Q1" | "Q2" | "Q3" | "Q4";
  label: string;
  period: string;
  dueDate: string;
}

export interface QbiConfig {
  minDeduction: number;
  minActiveQbiForFloor: number;
  phaseInStart: Record<FilingStatus, number>;
  phaseOutRange: Record<FilingStatus, number>;
}

export interface YearTaxConfig {
  year: TaxYear;
  socialSecurityWageBase: number;
  standardDeduction: Record<FilingStatus, number>;
  federalBrackets: Record<FilingStatus, readonly TaxBracket[]>;
  businessMileageRateLabel: string;
  businessMileageRateShortLabel: string;
  solo401kTotalCap: number;
  solo401kEmployeeCap: number;
  revProcCitation: string;
  // Optional extensions so sidebar checklists, guides, and deadlines share one source
  solo401kCatchUp50?: number;
  solo401kSuperCatchUp60to63?: number;
  simpleIraDeferral?: number;
  rothCatchUpPriorYearWageThreshold?: number;
  section179MaxDeduction?: number;
  section179PhaseoutThreshold?: number;
  section179HeavySuvCap?: number;
  qbi?: QbiConfig;
  qbiNote: string;
  quarterlyDeadlines?: readonly QuarterlyDeadline[];
}

export const TAX_YEAR_CONFIGS: Record<TaxYear, YearTaxConfig> = {
  2025: {
    year: 2025,
    socialSecurityWageBase: 176_100,
    standardDeduction: {
      single: 15_750,
      married: 31_500,
    },
    federalBrackets: {
      single: [
        { limit: 11_925, rate: 0.1 },
        { limit: 48_475, rate: 0.12 },
        { limit: 103_350, rate: 0.22 },
        { limit: 197_300, rate: 0.24 },
        { limit: 250_525, rate: 0.32 },
        { limit: 626_350, rate: 0.35 },
        { limit: Infinity, rate: 0.37 },
      ],
      married: [
        { limit: 23_850, rate: 0.1 },
        { limit: 96_950, rate: 0.12 },
        { limit: 206_700, rate: 0.22 },
        { limit: 394_600, rate: 0.24 },
        { limit: 501_050, rate: 0.32 },
        { limit: 751_600, rate: 0.35 },
        { limit: Infinity, rate: 0.37 },
      ],
    },
    businessMileageRateLabel: "70.0¢/mile (IRS Notice 2025-5)",
    businessMileageRateShortLabel: "70.0¢/mi",
    solo401kTotalCap: 70_000,
    solo401kEmployeeCap: 23_500,
    solo401kCatchUp50: 7_500,
    solo401kSuperCatchUp60to63: 11_250,
    simpleIraDeferral: 16_500,
    section179MaxDeduction: 2_500_000,
    section179PhaseoutThreshold: 4_000_000,
    qbiNote:
      "IRC §199A QBI phase-in starts at $197,300 Single / $394,600 MFJ (+$50k / +$100k range) in 2025.",
    quarterlyDeadlines: [
      { quarter: "Q1", label: "Q1 2025", period: "Jan 1 – Mar 31, 2025", dueDate: "Apr 15, 2025" },
      { quarter: "Q2", label: "Q2 2025", period: "Apr 1 – May 31, 2025", dueDate: "Jun 16, 2025" },
      { quarter: "Q3", label: "Q3 2025", period: "Jun 1 – Aug 31, 2025", dueDate: "Sep 15, 2025" },
      { quarter: "Q4", label: "Q4 2025", period: "Sep 1 – Dec 31, 2025", dueDate: "Jan 15, 2026" },
    ],
    revProcCitation: "IRS Rev. Proc. 2024-40 & Public Law 119-21 (OBBBA)",
  },
  2026: {
    year: 2026,
    socialSecurityWageBase: 184_500,
    standardDeduction: {
      single: 16_100,
      married: 32_200,
    },
    federalBrackets: {
      single: [
        { limit: 12_400, rate: 0.1 },
        { limit: 50_400, rate: 0.12 },
        { limit: 105_700, rate: 0.22 },
        { limit: 201_775, rate: 0.24 },
        { limit: 256_225, rate: 0.32 },
        { limit: 640_600, rate: 0.35 },
        { limit: Infinity, rate: 0.37 },
      ],
      married: [
        { limit: 24_800, rate: 0.1 },
        { limit: 100_800, rate: 0.12 },
        { limit: 211_400, rate: 0.22 },
        { limit: 403_550, rate: 0.24 },
        { limit: 512_450, rate: 0.32 },
        { limit: 768_700, rate: 0.35 },
        { limit: Infinity, rate: 0.37 },
      ],
    },
    businessMileageRateLabel:
      "72.5¢/mile (Jan–Jun 2026, IR-2025-128) / 76.0¢/mile (Jul–Dec 2026, IR-2026-29)",
    businessMileageRateShortLabel: "72.5¢ (H1) / 76.0¢ (H2)",
    solo401kTotalCap: 72_000,
    solo401kEmployeeCap: 24_500,
    solo401kCatchUp50: 8_000,
    solo401kSuperCatchUp60to63: 11_250,
    simpleIraDeferral: 17_000,
    rothCatchUpPriorYearWageThreshold: 150_000,
    section179MaxDeduction: 2_560_000,
    section179PhaseoutThreshold: 4_090_000,
    section179HeavySuvCap: 32_000,
    qbi: {
      minDeduction: 400,
      minActiveQbiForFloor: 1_000,
      phaseInStart: {
        single: 201_750,
        married: 403_500,
      },
      phaseOutRange: {
        single: 75_000,
        married: 150_000,
      },
    },
    qbiNote:
      "Permanent §199A QBI: phase-in starts at $201,750 Single / $403,500 MFJ (+$75k / +$150k); $400 min deduction for ≥$1,000 active QBI.",
    quarterlyDeadlines: [
      { quarter: "Q1", label: "Q1 2026", period: "Jan 1 – Mar 31, 2026", dueDate: "Apr 15, 2026" },
      { quarter: "Q2", label: "Q2 2026", period: "Apr 1 – May 31, 2026", dueDate: "Jun 15, 2026" },
      { quarter: "Q3", label: "Q3 2026", period: "Jun 1 – Aug 31, 2026", dueDate: "Sep 15, 2026" },
      { quarter: "Q4", label: "Q4 2026", period: "Sep 1 – Dec 31, 2026", dueDate: "Fri, Jan 15, 2027" },
    ],
    revProcCitation: "IRS Rev. Proc. 2025-32, Notice 2025-67 & SSA 2026 Wage Base",
  },
  2027: {
    year: 2027,
    socialSecurityWageBase: 192_300,
    standardDeduction: {
      single: 16_600,
      married: 33_200,
    },
    federalBrackets: {
      single: [
        { limit: 12_800, rate: 0.1 },
        { limit: 52_025, rate: 0.12 },
        { limit: 109_125, rate: 0.22 },
        { limit: 208_325, rate: 0.24 },
        { limit: 264_550, rate: 0.32 },
        { limit: 661_375, rate: 0.35 },
        { limit: Infinity, rate: 0.37 },
      ],
      married: [
        { limit: 25_600, rate: 0.1 },
        { limit: 104_050, rate: 0.12 },
        { limit: 218_250, rate: 0.22 },
        { limit: 416_650, rate: 0.24 },
        { limit: 529_100, rate: 0.32 },
        { limit: 793_650, rate: 0.35 },
        { limit: Infinity, rate: 0.37 },
      ],
    },
    businessMileageRateLabel: "76.5¢/mile (IRS IR-2026-155)",
    businessMileageRateShortLabel: "76.5¢/mi",
    solo401kTotalCap: 75_000,
    solo401kEmployeeCap: 25_500,
    solo401kCatchUp50: 8_500,
    solo401kSuperCatchUp60to63: 11_750,
    simpleIraDeferral: 17_500,
    rothCatchUpPriorYearWageThreshold: 155_000,
    section179MaxDeduction: 2_640_000,
    section179PhaseoutThreshold: 4_230_000,
    section179HeavySuvCap: 33_100,
    qbi: {
      minDeduction: 415,
      minActiveQbiForFloor: 1_030,
      phaseInStart: {
        single: 208_300,
        married: 416_600,
      },
      phaseOutRange: {
        single: 75_000,
        married: 150_000,
      },
    },
    qbiNote:
      "Permanent §199A QBI: phase-in starts at $208,300 Single / $416,600 MFJ (+$75k / +$150k); $415 min deduction for ≥$1,030 active QBI.",
    quarterlyDeadlines: [
      { quarter: "Q1", label: "Q1 2027", period: "Jan 1 – Mar 31, 2027", dueDate: "Thu, Apr 15, 2027" },
      { quarter: "Q2", label: "Q2 2027", period: "Apr 1 – May 31, 2027", dueDate: "Tue, Jun 15, 2027" },
      { quarter: "Q3", label: "Q3 2027", period: "Jun 1 – Aug 31, 2027", dueDate: "Wed, Sep 15, 2027" },
      { quarter: "Q4", label: "Q4 2027", period: "Sep 1 – Dec 31, 2027", dueDate: "Tue, Jan 18, 2028" },
    ],
    revProcCitation: "IRS Rev. Proc. 2026-35, Notice 2026-66 & SSA 2027 Wage Base",
  },
};

export const ADDITIONAL_MEDICARE_THRESHOLD: Record<FilingStatus, number> = {
  single: 200_000,
  married: 250_000,
};

export const STATE_COMPLIANCE_CONSTANTS = {
  CA: {
    sdiRate: {
      2025: 0.012,
      2026: 0.013,
      2027: 0.014,
    } as Record<TaxYear, number>,
    sdiWageCap: null as number | null, // Eliminated Jan 1, 2024 under SB 951
    sdiMaxWeeklyBenefit: {
      2025: 1_681,
      2026: 1_765,
      2027: 1_848,
    } as Record<TaxYear, number>,
    llcMinimumFranchiseTax: 800,
    sb122EffectiveDate: "January 1, 2027",
    sb122Summary:
      "Expands California sales and use tax to digital products and SaaS ($500,000 economic nexus threshold) and reduces first-year LLC minimum franchise tax to $400 for taxable years beginning 2027–2029 ($800/yr thereafter).",
    sb132Summary:
      "Extends California's Pass-Through Entity (PTE) elective tax through 2030; beginning in 2026, a missed/short June 15 prepayment incurs a 12.5% credit reduction on the shortfall instead of disqualifying the election.",
  },
  TX: {
    franchiseTaxNoTaxDueThreshold: {
      "2024-2025": 2_470_000,
      "2026-2027": 2_650_000,
    },
    discontinuedForm: "Form 05-163 (No Tax Due Report)",
    requiredInfoForms:
      "Form 05-102 (Public Information Report) or Form 05-167 (Ownership Information Report)",
  },
} as const;
