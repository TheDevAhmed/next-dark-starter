"use client";

import { useEffect, useState } from "react";

const actions = [
  { label: "Jump to Features", href: "#features", external: false },
  { label: "Jump to Quick Start", href: "#quickstart", external: false },
  {
    label: "Open GitHub Repository",
    href: "https://github.com/TheDevAhmed/next-dark-starter",
    external: true,
  },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase())
  );

  const handleCopyClone = async () => {
    try {
      await navigator.clipboard.writeText(
        "git clone https://github.com/TheDevAhmed/next-dark-starter.git"
      );
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
        setOpen(false);
      }, 900);
    } catch {
      setOpen(false);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-24 backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-xl border border-[#262626] bg-[#141414] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center border-b border-[#262626] px-4 py-3">
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search..."
            className="w-full bg-transparent text-sm text-[#f5f5f5] placeholder-[#a3a3a3] outline-none"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded border border-[#262626] px-1.5 py-0.5 text-[10px] text-[#a3a3a3] hover:text-[#f5f5f5]"
          >
            ESC
          </button>
        </div>

        <div className="max-h-64 overflow-y-auto p-2">
          <button
            type="button"
            onClick={handleCopyClone}
            className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm text-[#f5f5f5] transition hover:bg-[#262626]/70"
          >
            <span>{copied ? "Copied clone command!" : "Copy git clone command"}</span>
            <span className="text-xs text-[#d4af37]">Action</span>
          </button>

          {filtered.map((action) => (
            <a
              key={action.label}
              href={action.href}
              target={action.external ? "_blank" : undefined}
              rel={action.external ? "noreferrer" : undefined}
              onClick={() => setOpen(false)}
              className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm text-[#f5f5f5] transition hover:bg-[#262626]/70"
            >
              <span>{action.label}</span>
              <span className="text-xs text-[#a3a3a3]">
                {action.external ? "External" : "Jump"}
              </span>
            </a>
          ))}

          {filtered.length === 0 && (
            <p className="px-3 py-4 text-center text-xs text-[#a3a3a3]">
              No matching commands.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}