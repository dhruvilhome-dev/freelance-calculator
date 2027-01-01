import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy & Cookie Policy",
  description:
    "Learn how Freelance Calc Suite handles browser-only calculations, Google AdSense advertising cookies, Consent Mode preferences, and analytics.",
  alternates: {
    canonical: "https://www.freelancecalcsuite.online/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-12 text-slate-300">
      <Link
        href="/"
        className="inline-flex items-center gap-2 mb-8 text-xs font-semibold text-cyan-400 no-underline hover:text-cyan-300 transition-colors"
      >
        <span>&larr;</span> Back to Calculator
      </Link>

      <div className="border-b border-white/10 pb-6 mb-8">
        <h1 className="page-title text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Privacy &amp; Cookie Policy
        </h1>
        <p className="mt-2 text-xs text-slate-400">Last updated: December 13, 2026</p>
      </div>

      <div className="space-y-8 text-sm leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">1. Client-Side Financial Data Processing</h2>
          <p>
            All income figures, deductible expenses, state selections, W-2 comparisons, and hourly rate inputs entered into Freelance Calc Suite are computed locally inside your web browser. We do not collect, transmit, store, or sell your personal financial inputs.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">2. Google AdSense &amp; Third-Party Advertising Cookies</h2>
          <p>
            This website uses Google AdSense to display advertisements. Google and its advertising partners may use cookies or local storage to serve ads based on your prior visits to this website or other websites, subject to your consent preferences.
          </p>
          <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-slate-400">
            <li>
              Google&apos;s use of advertising cookies enables it and its partners to serve ads to users based on visits to this site and other sites on the Internet.
            </li>
            <li>
              Learn more about how Google uses information from sites or apps that use its services at{" "}
              <a
                href="https://policies.google.com/technologies/partner-sites"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 underline hover:text-cyan-300"
              >
                Google Privacy &amp; Terms — Partner Sites
              </a>.
            </li>
            <li>
              You can opt out of personalized advertising by visiting{" "}
              <a
                href="https://adssettings.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 underline hover:text-cyan-300"
              >
                Google Ads Settings
              </a>{" "}
              or{" "}
              <a
                href="https://www.aboutads.info/choices/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 underline hover:text-cyan-300"
              >
                aboutads.info
              </a>.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">3. Consent Preferences &amp; Local Storage</h2>
          <p>
            We store two non-tracking preferences in your browser&apos;s <code className="text-cyan-300">localStorage</code>: your selected light/dark theme (<code className="text-cyan-300">freelance-calculator-theme</code>) and your cookie consent choice (<code className="text-cyan-300">fcs-cookie-consent</code>), which signals Google Consent Mode (<code className="text-cyan-300">ad_storage</code>, <code className="text-cyan-300">ad_user_data</code>, <code className="text-cyan-300">ad_personalization</code>, and <code className="text-cyan-300">analytics_storage</code>).
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">4. Aggregate Performance Analytics &amp; Contact Form</h2>
          <p>
            We use Vercel Web Analytics to monitor aggregate page load performance and Core Web Vitals without storing financial calculator inputs. If you submit an inquiry via our{" "}
            <Link href="/contact" className="text-cyan-400 underline hover:text-cyan-300">
              Contact Page
            </Link>{" "}
            or email{" "}
            <a href="mailto:support@freelancecalcsuite.online" className="text-cyan-400 underline hover:text-cyan-300">
              support@freelancecalcsuite.online
            </a>, your name, email address, and message are used solely to respond to your request.
          </p>
        </section>
      </div>
    </main>
  );
}
