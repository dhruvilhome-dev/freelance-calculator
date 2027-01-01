"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

export interface GuideCatalogItem {
  slug: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  badgeColor: string;
}

export default function GuidesExplorer({ guides }: { guides: GuideCatalogItem[] }) {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(guides.map((g) => g.category)));
    return ["All", ...unique];
  }, [guides]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return guides.filter((g) => {
      const matchesCat = selectedCategory === "All" || g.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        g.title.toLowerCase().includes(q) ||
        g.description.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q)
      );
    });
  }, [guides, query, selectedCategory]);

  return (
    <div className="mt-8 space-y-8">
      {/* Search & Category Filter Bar */}
      <div className="theme-card rounded-2xl border border-white/10 bg-slate-900/70 p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
          <div className="relative flex-1">
            <label htmlFor="guides-search" className="sr-only">
              Search freelance tax guides
            </label>
            <input
              id="guides-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search guides (e.g., S-Corp, 1040-ES, W-2, Home Office, California)..."
              className="theme-input h-10 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
            />
          </div>
          <span className="text-xs font-medium text-slate-400 shrink-0">
            Showing {filtered.length} of {guides.length} guides
          </span>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter guides by category">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-cyan-400 text-slate-950"
                    : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Guides Grid */}
      {filtered.length === 0 ? (
        <div className="theme-card rounded-3xl border border-white/10 bg-slate-900/70 p-8 text-center space-y-3">
          <p className="text-base font-bold text-white">No matching guides found</p>
          <p className="text-xs text-slate-400">
            Try clearing your search filter or browsing all categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("All");
            }}
            className="rounded-xl bg-cyan-400 px-4 py-2 text-xs font-bold text-slate-950"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((guide) => (
            <article
              key={guide.slug}
              className="theme-card group relative flex flex-col justify-between rounded-3xl border border-white/10 bg-slate-900/70 p-6 sm:p-7 hover:border-cyan-400/50 transition-all backdrop-blur-sm"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className={`rounded-full border px-3 py-0.5 text-xs font-semibold ${guide.badgeColor}`}>
                    {guide.category}
                  </span>
                  <span className="text-xs text-slate-400">{guide.readTime}</span>
                </div>
                <h2 className="mt-4 text-lg font-bold text-white group-hover:text-cyan-300 transition-colors sm:text-xl">
                  <Link href={`/guides/${guide.slug}`}>
                    <span className="absolute inset-0" />
                    {guide.title}
                  </Link>
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {guide.description}
                </p>
              </div>

              <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-cyan-400">
                <span>Read complete guide</span>
                <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
