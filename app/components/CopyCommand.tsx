"use client";

import { useState } from "react";

interface CopyCommandProps {
  command?: string;
}

export default function CopyCommand({
  command = "git clone https://github.com/TheDevAhmed/next-dark-starter.git",
}: CopyCommandProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored if clipboard permission is blocked
    }
  };

  return (
    <div className="flex w-full max-w-2xl items-center justify-between gap-3 rounded-xl border border-[#262626] bg-[#141414] px-4 py-3 text-left">
      <code className="overflow-x-auto whitespace-nowrap text-xs text-[#d4af37] sm:text-sm">
        $ {command}
      </code>
      <button
        type="button"
        onClick={handleCopy}
        className="shrink-0 rounded-md border border-[#262626] bg-[#0a0a0a] px-3 py-1.5 text-xs font-medium text-[#f5f5f5] transition hover:border-[#d4af37] hover:text-[#d4af37]"
      >
        {copied ? "Copied!" : "Copy"}
      </button>
    </div>
  );
}   