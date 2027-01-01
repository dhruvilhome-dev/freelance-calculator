"use client";

import { useEffect, useSyncExternalStore } from "react";

type ThemePreference = "light" | "dark" | "system";

const STORAGE_KEY = "freelance-calculator-theme";
const THEME_CHANGE_EVENT = "freelance-calculator-theme-change";

function getPreference(): ThemePreference {
  try {
    const savedPreference = window.localStorage.getItem(STORAGE_KEY);
    return savedPreference === "light" || savedPreference === "dark" || savedPreference === "system"
      ? savedPreference
      : "system";
  } catch {
    return "system";
  }
}

function subscribeToThemePreference(onStoreChange: () => void): () => void {
  window.addEventListener(THEME_CHANGE_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(THEME_CHANGE_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function resolveTheme(preference: ThemePreference): "light" | "dark" {
  if (preference !== "system") return preference;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(preference: ThemePreference): void {
  const resolvedTheme = resolveTheme(preference);
  document.documentElement.dataset.theme = resolvedTheme;
  document.documentElement.dataset.themePreference = preference;
  document.documentElement.style.colorScheme = resolvedTheme;

  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute("content", preference === "system" ? "light dark" : resolvedTheme);
  }
}

export default function ThemeToggle() {
  const preference = useSyncExternalStore(
    subscribeToThemePreference,
    getPreference,
    () => "system",
  );

  useEffect(() => {
    applyTheme(getPreference());

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleSystemThemeChange = () => {
      if (document.documentElement.dataset.themePreference === "system") {
        applyTheme("system");
      }
    };

    mediaQuery.addEventListener("change", handleSystemThemeChange);
    return () => mediaQuery.removeEventListener("change", handleSystemThemeChange);
  }, []);

  const updatePreference = (nextPreference: ThemePreference) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, nextPreference);
    } catch {
      // Ignore storage errors
    }
    applyTheme(nextPreference);
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  };

  return (
    <div
      className="theme-toggle fixed bottom-4 right-4 z-40 flex items-center gap-0.5 rounded-2xl border p-1 shadow-xl backdrop-blur-md transition-opacity sm:bottom-5 sm:right-5 opacity-90 hover:opacity-100"
      role="group"
      aria-label="Color theme"
    >
      {(["light", "system", "dark"] as const).map((option) => (
        <button
          key={option}
          aria-pressed={preference === option}
          className={`rounded-xl px-2 py-1 text-[11px] font-bold capitalize transition ${
            preference === option ? "theme-toggle-active" : "theme-toggle-option"
          }`}
          type="button"
          onClick={() => updatePreference(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
