"use client";

import { motion } from "motion/react";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl space-y-6"
      >
        <span className="inline-block rounded-full border border-[#262626] bg-[#141414] px-3 py-1 text-xs uppercase tracking-widest text-[#d4af37]">
          Next Dark Starter
        </span>

        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          Minimal dark-mode foundation for fast builds.
        </h1>

        <p className="text-base text-[#a3a3a3] sm:text-lg">
          Built with Next.js, Tailwind CSS, and Motion. Clone, customize the
          tokens, and deploy in minutes.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <a
            href="#features"
            className="rounded-lg bg-[#f5f5f5] px-5 py-2.5 text-sm font-medium text-[#0a0a0a] transition hover:bg-[#d4af37]"
          >
            Get Started
          </a>
          <a
            href="https://github.com/TheDevAhmed/next-dark-starter"
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-[#262626] bg-[#141414] px-5 py-2.5 text-sm font-medium text-[#f5f5f5] transition hover:border-[#a3a3a3]"
          >
            View GitHub
          </a>
        </div>
      </motion.div>
    </main>
  );
}