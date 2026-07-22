"use client";

import { useState } from "react";
import { ResponsiveImage } from "./ResponsiveImage";

export function BeforeAfterSlider() {
  const [position, setPosition] = useState(58);

  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.04] p-3 shadow-premium">
      <div className="relative aspect-[16/9] overflow-hidden rounded-md">
        <ResponsiveImage
          src="./images/before-after-wrap.png"
          alt="Vehicle before wrap transformation"
          widths={[640, 960, 1280]}
          sizes="(min-width: 1024px) 55vw, 100vw"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover grayscale"
        />
        <div
          className="absolute inset-y-0 left-0 overflow-hidden"
          style={{ width: `${position}%` }}
        >
          <div className="relative h-full" style={{ width: `${10000 / position}%` }}>
            <ResponsiveImage
              src="./images/before-after-wrap.png"
              alt="Vehicle after wrap transformation"
              widths={[640, 960, 1280]}
              sizes="(min-width: 1024px) 55vw, 100vw"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
        <div
          className="absolute inset-y-0 w-px bg-signal shadow-glow"
          style={{ left: `${position}%` }}
        />
        <div
          className="absolute top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-signal bg-ink/80 text-signal shadow-glow"
          style={{ left: `${position}%` }}
        >
          <span className="text-lg">↔</span>
        </div>
        <input
          aria-label="Compare before and after wrap"
          type="range"
          min="20"
          max="80"
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          className="comparison-range absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
        <div className="absolute left-4 top-4 rounded-full bg-ink/75 px-3 py-1 text-xs uppercase tracking-[0.2em] text-steel">
          Before
        </div>
        <div className="absolute right-4 top-4 rounded-full bg-ink/75 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white">
          After
        </div>
      </div>
    </div>
  );
}
