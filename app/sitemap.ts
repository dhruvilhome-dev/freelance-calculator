import { MetadataRoute } from "next";
import { readdirSync } from "fs";
import { join } from "path";
import { NICHE_DATA } from "../utils/data/nicheData";

const LAST_MODIFIED = new Date("2027-01-01T00:00:00.000Z");

/** Auto-discovers guide slugs from the filesystem so the sitemap stays in sync
 *  whenever a new page.tsx is added under app/guides/[slug]/.
 */
function getGuideSlugs(): string[] {
  try {
    const guidesDir = join(process.cwd(), "app", "guides");
    return readdirSync(guidesDir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name);
  } catch {
    return [
      "quarterly-estimated-taxes",
      "freelance-tax-deductions",
      "1099-vs-w2-tax-difference",
      "dual-w2-and-1099-income-taxes",
      "self-employed-retirement-plans",
      "home-office-deduction-rules",
      "freelance-health-insurance-deduction",
      "california-state-taxes-freelancers",
      "remote-freelancer-multi-state-taxes",
      "s-corp-election-freelancers",
      "llc-vs-sole-proprietor-vs-scorp",
      "freelance-expense-recordkeeping-audit-guide",
    ];
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.freelancecalcsuite.online";

  const calculatorTools = [
    "calculators",
    "calculators/1099-vs-w2",
    "calculators/quarterly-taxes",
    "calculators/s-corp-savings",
  ].map((path) => ({
    url: `${baseUrl}/${path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const nicheCalculatorPages = Object.keys(NICHE_DATA).map((slug) => ({
    url: `${baseUrl}/calculator/${slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const guidePages = getGuideSlugs().map((slug) => ({
    url: `${baseUrl}/guides/${slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const trustPages = ["about", "contact", "guides"].map((page) => ({
    url: `${baseUrl}/${page}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const legalPages = ["privacy", "terms", "disclaimer"].map((page) => ({
    url: `${baseUrl}/${page}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: 0.3,
  }));

  return [
    {
      url: baseUrl,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly" as const,
      priority: 1.0,
    },
    ...calculatorTools,
    ...nicheCalculatorPages,
    ...guidePages,
    ...trustPages,
    ...legalPages,
  ];
}
