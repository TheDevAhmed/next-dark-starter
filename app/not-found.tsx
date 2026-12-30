import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-6 text-center">
      <p className="text-xs font-mono uppercase tracking-widest text-[var(--accent)]">
        404
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight">Page not found</h1>
      <p className="mt-2 text-sm text-[#a3a3a3]">
        The route you requested does not exist in this starter.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-lg bg-[#f5f5f5] px-4 py-2 text-sm font-medium text-[#0a0a0a] transition hover:bg-[var(--accent)]"
      >
        Back home
      </Link>
    </main>
  );
}