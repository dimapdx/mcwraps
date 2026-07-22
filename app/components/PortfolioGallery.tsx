"use client";

import { portfolioFilters, portfolioItems } from "../lib/site-data";
import { useMemo, useState } from "react";
import { ResponsiveImage } from "./ResponsiveImage";

export function PortfolioGallery() {
  const [activeFilter, setActiveFilter] = useState("All");
  const visibleItems = useMemo(
    () =>
      activeFilter === "All"
        ? portfolioItems
        : portfolioItems.filter((item) => item.category === activeFilter),
    [activeFilter]
  );

  return (
    <div className="space-y-8">
      <div className="flex gap-2 overflow-x-auto pb-2">
        {portfolioFilters.map((filter) => (
          <button
            type="button"
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm transition ${
              activeFilter === filter
                ? "border-signal bg-signal text-ink"
                : "border-white/15 bg-white/[0.04] text-steel hover:border-white/35 hover:text-white"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((item) => (
          <article
            key={item.title}
            className="group overflow-hidden rounded-lg border border-white/10 bg-white/[0.04] shadow-premium"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <ResponsiveImage
                src={item.image}
                alt={item.title}
                widths={[480, 768, 1080]}
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
            </div>
            <div className="space-y-3 p-5">
              <p className="text-xs uppercase tracking-[0.22em] text-signal">{item.category}</p>
              <h3 className="font-display text-xl text-white">{item.title}</h3>
              <p className="text-sm leading-6 text-steel">{item.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
