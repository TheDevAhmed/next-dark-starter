"use client";

import { useState } from "react";

const accents = [
  { name: "Gold", value: "#d4af37" },
  { name: "Silver", value: "#c0c0c0" },
  { name: "Crimson", value: "#e11d48" },
  { name: "Emerald", value: "#10b981" },
];

export default function AccentSwitcher() {
  const [active, setActive] = useState("#d4af37");

  const handleSelect = (hex: string) => {
    setActive(hex);
    document.documentElement.style.setProperty("--accent", hex);
  };

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-[#262626] bg-[#141414] px-3 py-1.5">
      <span className="text-[11px] uppercase tracking-wider text-[#a3a3a3]">
        Accent
      </span>
      <div className="flex items-center gap-1.5">
        {accents.map((accent) => (
          <button
            key={accent.name}
            type="button"
            title={accent.name}
            aria-label={`Set accent color to ${accent.name}`}
            onClick={() => handleSelect(accent.value)}
            className={`h-4 w-4 rounded-full transition cursor-pointer ${
              active === accent.value
                ? "ring-2 ring-[#f5f5f5] ring-offset-2 ring-offset-[#141414]"
                : "opacity-70 hover:opacity-100"
            }`}
            style={{ backgroundColor: accent.value }}
          />
        ))}
      </div>
    </div>
  );
}