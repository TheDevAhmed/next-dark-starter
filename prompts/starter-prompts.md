# AI Prompt Library

Copy and paste these prompts into **Claude Code**, **Cursor**, or your preferred coding agent while working inside `next-dark-starter`.

---

## 1. Add a New Page
> Follow `CLAUDE.md`. Create a new App Router page at `app/[page-name]/page.tsx` using the dark-mode CSS tokens in `app/globals.css`. Keep it a Server Component, wrap sections with `MotionReveal`, and add a link to it in the sticky navbar inside `app/page.tsx`.

## 2. Build a Pricing Section
> Follow `CLAUDE.md`. Add a clean 3-tier pricing section using `#141414` cards, `#262626` borders, and `#d4af37` accents for the highlighted plan. Wrap each card in `MotionReveal` with staggered delays (`index * 0.08`). Do not install any new packages.

## 3. Add a Reusable Component
> Follow `CLAUDE.md`. Create a typed React component at `app/components/[ComponentName].tsx`. Only add `"use client"` if it uses hooks, events, or Motion. Keep Tailwind classes minimal and strictly tied to the starter's dark-mode palette.

## 4. Fix Layout / Responsive Issues
> Review `app/page.tsx` and `app/components/` for mobile spacing, overflow, or contrast issues. Fix them using Tailwind CSS responsive prefixes (`sm:`, `md:`, `lg:`) without changing the color tokens in `app/globals.css`.

## 5. Pre-Push Check
> Run `npm run lint` and `npm run build`. Fix any TypeScript, ESLint, or Next.js build errors you find without removing existing features.