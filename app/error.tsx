"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-6 text-center">
      <p className="text-xs font-mono uppercase tracking-widest text-[var(--accent)]">
        Error
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight">
        Something went wrong
      </h1>
      <p className="mt-2 text-sm text-[#a3a3a3]">
        {error.message || "An unexpected rendering error occurred."}
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-6 rounded-lg border border-[#262626] bg-[#141414] px-4 py-2 text-sm font-medium text-[#f5f5f5] transition hover:border-[var(--accent)]"
      >
        Try again
      </button>
    </main>
  );
}