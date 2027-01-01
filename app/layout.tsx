import type { Metadata } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Header from "../components/Header";
import { Footer } from "../components/Footer";
import ThemeToggle from "../components/theme/ThemeToggle";
import CookieConsent from "../components/CookieConsent";

const themeBootstrapScript = `
  (() => {
    try {
      const storageKey = "freelance-calculator-theme";
      const savedPreference = localStorage.getItem(storageKey);
      const preference = ["light", "dark", "system"].includes(savedPreference) ? savedPreference : "system";
      const theme = preference === "system"
        ? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
        : preference;
      document.documentElement.dataset.theme = theme;
      document.documentElement.dataset.themePreference = preference;
      document.documentElement.style.colorScheme = theme;
      const meta = document.querySelector('meta[name="color-scheme"]');
      if (meta) {
        meta.setAttribute("content", preference === "system" ? "light dark" : theme);
      }
    } catch {}
  })();
`;

const consentDefaultScript = `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  window.gtag = window.gtag || gtag;
  try {
    const saved = localStorage.getItem("fcs-cookie-consent");
    const status = saved === "granted" ? "granted" : "denied";
    gtag("consent", "default", {
      ad_storage: status,
      ad_user_data: status,
      ad_personalization: status,
      analytics_storage: status,
      wait_for_update: 500
    });
  } catch {
    gtag("consent", "default", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "denied",
      wait_for_update: 500
    });
  }
`;

export const metadata: Metadata = {
  title: {
    default: "Freelance Calc Suite | 2026 & 2027 1099 Tax & Hourly Rate Calculator",
    template: "%s | Freelance Calc Suite",
  },
  description: "Calculate your 2026 & 2027 1099 self-employment tax, federal income brackets, 50-state tax, required billable hourly rate, 1099 vs. W-2 parity, and S-Corp savings.",
  metadataBase: new URL("https://www.freelancecalcsuite.online"),
  keywords: [
    "freelance tax calculator",
    "1099 self employment tax calculator",
    "hourly rate calculator",
    "1099 vs w2 calculator",
    "quarterly estimated taxes 1040-ES",
    "s-corp vs sole proprietor calculator",
    "schedule C tax deductions",
  ],
  authors: [{ name: "Freelance Calculator Suite" }],
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    title: "Freelance Calc Suite",
    description: "Free 2026 & 2027 tax estimation, 50-state modeling, 1099 vs. W-2 conversion, and S-Corp planning tools for US freelancers and contractors.",
    url: "https://www.freelancecalcsuite.online",
    siteName: "Freelance Calc Suite",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Freelance Calc Suite | 2026 & 2027 1099 Tax Calculator",
    description: "Free 2026 & 2027 tax estimation, 50-state modeling, 1099 vs. W-2 conversion, and S-Corp planning tools for US freelancers and contractors.",
  },
  other: {
    "google-adsense-account": "ca-pub-7576250688959009",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Freelance Calc Suite",
  url: "https://www.freelancecalcsuite.online",
  logo: "https://www.freelancecalcsuite.online/icon.png",
  description:
    "Independent financial modeling platform providing IRS-referenced tax calculators, 50-state modeling, and Schedule C educational guides for 1099 freelancers.",
  publisher: {
    "@type": "Organization",
    name: "Freelance Calculator Suite",
    url: "https://www.freelancecalcsuite.online",
  },
  contactPoint: {
    "@type": "ContactPoint",
    email: "support@freelancecalcsuite.online",
    contactType: "customer support",
  },
  sameAs: [
    "https://github.com/dhruvilhome-dev/freelance-calculator",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Freelance Calc Suite",
  url: "https://www.freelancecalcsuite.online",
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: "https://www.freelancecalcsuite.online/guides?q={search_term_string}",
    },
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: themeBootstrapScript }} />
        <script dangerouslySetInnerHTML={{ __html: consentDefaultScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        {/* Google AdSense official script tag */}
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7576250688959009"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </head>
      <body className="flex min-h-screen flex-col antialiased bg-[var(--background)] text-[var(--foreground)] selection:bg-cyan-500/20 selection:text-cyan-200">
        <Header />
        <main className="flex-1 page-content">
          {children}
        </main>
        <Footer />
        <ThemeToggle />
        <CookieConsent />
        <Analytics />
      </body>
    </html>
  );
}
