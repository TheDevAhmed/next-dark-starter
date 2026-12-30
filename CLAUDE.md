# CLAUDE.md — Project Guidelines for AI Agents

This repository is **next-dark-starter**, a minimal dark-mode starter built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Motion**.

## Design Tokens (`app/globals.css`)
Always use these tokens instead of inventing random colors:
- Background: `#0a0a0a` (`--bg`)
- Surface / Card: `#141414` (`--surface`)
- Border: `#262626` (`--border`)
- Primary Text: `#f5f5f5` (`--text`)
- Muted Text: `#a3a3a3` (`--muted`)
- Accent: `#d4af37` (`--accent`)

## Architecture Rules
- Keep server components as the default; only add `"use client"` when using hooks, event handlers, or Motion animations.
- Place reusable components in `app/components/`.
- Use `MotionReveal` (`app/components/MotionReveal.tsx`) for scroll-triggered fade-ins instead of repeating inline Motion props.
- Use `CopyCommand` (`app/components/CopyCommand.tsx`) for any copyable CLI snippet.
- Import Motion from `"motion/react"` (not `"framer-motion"`).

## Commands
- `npm run dev` — Start local dev server
- `npm run build` — Verify production build before pushing
- `npm run lint` — Run ESLint checks

## Code Style
- Keep TypeScript types strict (avoid `any`).
- Prefer clean, minimal layouts with generous spacing and subtle borders.
- Do not install extra UI libraries unless explicitly asked.