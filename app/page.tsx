import Link from "next/link";
import AccentSwitcher from "./components/AccentSwitcher";
import CommandPalette from "./components/CommandPalette";
import CopyCommand from "./components/CopyCommand";
import MotionReveal from "./components/MotionReveal";
import Badge from "./components/ui/Badge";
import Card from "./components/ui/Card";

const features = [
  {
    title: "Dark-Mode Design Tokens",
    description:
      "Matte-black surfaces, crisp borders, and customizable accent variables in app/globals.css with a live AccentSwitcher.",
  },
  {
    title: "AI Agent Guardrails",
    description:
      "Includes CLAUDE.md and a starter prompt library in prompts/ so coding agents follow your exact stack and tokens.",
  },
  {
    title: "UI Primitives & Motion",
    description:
      "Drop-in Button, Card, Badge, MotionReveal, and CopyCommand components ready to reuse across pages.",
  },
  {
    title: "Command Palette (Ctrl/Cmd + K)",
    description:
      "Keyboard-first navigation modal for jumping between sections, copying the clone command, or opening GitHub.",
  },
  {
    title: "API Route & Env Template",
    description:
      "Built-in /api/health endpoint and a safe .env.example template for quick backend and secret setup.",
  },
  {
    title: "SEO & OpenGraph Defaults",
    description:
      "Pre-configured metadata in app/layout.tsx plus app/robots.ts and app/sitemap.ts ready on day one.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <CommandPalette />

      {/* Sticky Navbar */}
      <header className="sticky top-0 z-10 border-b border-[#262626] bg-[#0a0a0a]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#" className="text-sm font-semibold tracking-wide text-[#f5f5f5]">
            next<span className="text-[var(--accent)]">-dark</span>-starter
          </a>
          <nav className="flex items-center gap-4 text-xs text-[#a3a3a3] sm:gap-6 sm:text-sm">
            <a href="#features" className="transition hover:text-[#f5f5f5]">
              Features
            </a>
            <Link href="/showcase" className="transition hover:text-[#f5f5f5]">
              Showcase
            </Link>
            <a href="#quickstart" className="transition hover:text-[#f5f5f5]">
              Quick Start
            </a>
            <span className="hidden rounded border border-[#262626] bg-[#141414] px-2 py-0.5 text-[11px] text-[#a3a3a3] sm:inline-block">
              Ctrl + K
            </span>
            <a
              href="https://github.com/TheDevAhmed/next-dark-starter"
              target="_blank"
              rel="noreferrer"
              className="rounded-md border border-[#262626] bg-[#141414] px-3 py-1.5 text-[#f5f5f5] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              GitHub
            </a>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="mx-auto flex max-w-4xl flex-col items-center justify-center px-6 py-24 text-center sm:py-32">
          <MotionReveal className="flex flex-col items-center space-y-6">
            <Badge className="text-[var(--accent)]">Next Dark Starter</Badge>

            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Minimal dark-mode foundation for fast builds.
            </h1>

            <p className="mx-auto max-w-2xl text-base text-[#a3a3a3] sm:text-lg">
              Built with Next.js, Tailwind CSS, and Motion—complete with AI
              agent rules, UI primitives, and a keyboard command palette.
            </p>

            <AccentSwitcher />

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <a
                href="#quickstart"
                className="rounded-lg bg-[#f5f5f5] px-5 py-2.5 text-sm font-medium text-[#0a0a0a] transition hover:bg-[var(--accent)]"
              >
                Get Started
              </a>
              <Link
                href="/showcase"
                className="rounded-lg border border-[#262626] bg-[#141414] px-5 py-2.5 text-sm font-medium text-[#f5f5f5] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                Showcase
              </Link>
              <a
                href="https://github.com/TheDevAhmed/next-dark-starter"
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-[#262626] bg-[#141414] px-5 py-2.5 text-sm font-medium text-[#f5f5f5] transition hover:border-[#a3a3a3]"
              >
                View GitHub
              </a>
            </div>
          </MotionReveal>
        </section>

        {/* Features Grid */}
        <section id="features" className="mx-auto max-w-5xl px-6 py-16">
          <MotionReveal className="mb-10 text-center">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              What&apos;s Included
            </h2>
            <p className="mt-2 text-sm text-[#a3a3a3] sm:text-base">
              Clean building blocks ready to extend for your next project.
            </p>
          </MotionReveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <MotionReveal key={feature.title} delay={index * 0.06}>
                <Card className="h-full hover:border-[var(--accent)]/50">
                  <h3 className="text-base font-semibold text-[#f5f5f5]">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#a3a3a3]">
                    {feature.description}
                  </p>
                </Card>
              </MotionReveal>
            ))}
          </div>
        </section>

        {/* Quick Start / Clone Box */}
        <section
          id="quickstart"
          className="mx-auto flex max-w-3xl flex-col items-center px-6 py-20 text-center"
        >
          <MotionReveal className="flex w-full flex-col items-center space-y-5">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Quick Start
            </h2>
            <p className="text-sm text-[#a3a3a3] sm:text-base">
              Clone the repo, copy <code>.env.example</code> to{" "}
              <code>.env.local</code>, and run the dev server.
            </p>
            <CopyCommand />
          </MotionReveal>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#262626] px-6 py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 text-xs text-[#a3a3a3] sm:flex-row">
          <p>MIT Licensed &middot; Maintained by TheDevAhmed</p>
          <div className="flex items-center gap-5">
            <Link href="/showcase" className="transition hover:text-[#f5f5f5]">
              Showcase
            </Link>
            <a href="/api/health" className="transition hover:text-[#f5f5f5]">
              API Health
            </a>
            <a
              href="https://github.com/TheDevAhmed/next-dark-starter"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-[#f5f5f5]"
            >
              GitHub
            </a>
            <a
              href="https://github.com/TheDevAhmed/next-dark-starter/blob/main/LICENSE"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-[#f5f5f5]"
            >
              License
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}