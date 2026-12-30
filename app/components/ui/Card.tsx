import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export default function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`rounded-xl border border-[#262626] bg-[#141414] p-6 transition hover:border-[#d4af37]/50 ${className}`}
    >
      {children}
    </div>
  );
}