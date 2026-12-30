import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  className?: string;
}

export default function Badge({ children, className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-block rounded-full border border-[#262626] bg-[#141414] px-3 py-1 text-xs uppercase tracking-widest text-[#d4af37] ${className}`}
    >
      {children}
    </span>
  );
}