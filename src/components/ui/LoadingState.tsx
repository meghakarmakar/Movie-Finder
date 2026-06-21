export function LoadingState() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 12 }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 shadow-[0_20px_80px_rgba(15,23,42,0.45)]"
        >
          <div className="aspect-[2/3] animate-pulse bg-white/8" />
          <div className="space-y-3 p-4">
            <div className="h-4 w-4/5 animate-pulse rounded-full bg-white/10" />
            <div className="h-3 w-1/3 animate-pulse rounded-full bg-white/10" />
            <div className="flex items-center justify-between pt-2">
              <div className="h-6 w-20 animate-pulse rounded-full bg-yellow-400/15" />
              <div className="h-6 w-16 animate-pulse rounded-full bg-red-400/15" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}