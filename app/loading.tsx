export default function Loading() {
  return (
    <div className="mx-auto max-w-5xl space-y-6 px-6 py-20">
      <div className="h-8 w-48 animate-pulse rounded bg-[#141414]" />
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="h-32 animate-pulse rounded-xl border border-[#262626] bg-[#141414]" />
        <div className="h-32 animate-pulse rounded-xl border border-[#262626] bg-[#141414]" />
        <div className="h-32 animate-pulse rounded-xl border border-[#262626] bg-[#141414]" />
      </div>
    </div>
  );
}