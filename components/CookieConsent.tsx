"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const CONSENT_KEY = "fcs-cookie-consent";

type ConsentState = "granted" | "denied" | null;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function pushGoogleConsentUpdate(state: "granted" | "denied") {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("consent", "update", {
      ad_storage: state,
      ad_user_data: state,
      ad_personalization: state,
      analytics_storage: state,
    });
  }
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(CONSENT_KEY) as ConsentState | null;
      if (stored === "granted" || stored === "denied") {
        pushGoogleConsentUpdate(stored);
      } else {
        const t = setTimeout(() => setVisible(true), 800);
        return () => clearTimeout(t);
      }
    } catch {
      const t = setTimeout(() => setVisible(true), 800);
      return () => clearTimeout(t);
    }
  }, []);

  const handleChoice = (choice: "granted" | "denied") => {
    try {
      localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      // Ignore storage failures in private browsing
    }
    pushGoogleConsentUpdate(choice);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Cookie and advertising privacy preferences"
      className="cookie-banner fixed bottom-16 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-xl z-50 rounded-2xl border border-white/10 bg-slate-950/95 backdrop-blur-md p-4 sm:p-5 shadow-2xl"
    >
      <div className="space-y-3">
        <div className="space-y-1.5">
          <p className="text-xs font-bold text-white">
            Privacy &amp; Cookie Preferences
          </p>
          <p className="text-[11px] leading-relaxed text-slate-400">
            We use cookies for aggregate analytics and advertising via Google AdSense. All calculator inputs remain strictly in your browser. See our{" "}
            <Link href="/privacy" className="text-cyan-400 underline hover:text-cyan-300">
              Privacy Policy
            </Link>{" "}
            for details.
          </p>
        </div>
        <div className="flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={() => handleChoice("denied")}
            className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-300 hover:bg-white/10 transition-colors"
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={() => handleChoice("granted")}
            className="rounded-xl bg-cyan-400 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-cyan-300 transition-colors shadow-lg shadow-cyan-950/30"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}
