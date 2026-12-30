import type { Metadata } from "next";
import { ToastProvider } from "./components/ToastProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "next-dark-starter",
    template: "%s | next-dark-starter",
  },
  description:
    "Minimal dark-mode Next.js starter with Tailwind CSS v4, Motion, reusable UI primitives, and AI agent guardrails.",
  metadataBase: new URL("https://next-dark-starter.vercel.app"),
  openGraph: {
    title: "next-dark-starter",
    description:
      "Minimal dark-mode Next-js starter with Tailwind CSS v4, Motion, reusable UI primitives, and AI agent guardrails.",
    url: "https://next-dark-starter.vercel.app",
    siteName: "next-dark-starter",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "next-dark-starter",
    description:
      "Minimal dark-mode Next-js starter with Tailwind CSS v4, Motion, reusable UI primitives, and AI agent guardrails.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}