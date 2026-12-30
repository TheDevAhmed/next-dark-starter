import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  children: ReactNode;
}

export default function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-medium transition cursor-pointer";
  const variants = {
    primary: "bg-[#f5f5f5] text-[#0a0a0a] hover:bg-[#d4af37]",
    secondary:
      "border border-[#262626] bg-[#141414] text-[#f5f5f5] hover:border-[#d4af37] hover:text-[#d4af37]",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}