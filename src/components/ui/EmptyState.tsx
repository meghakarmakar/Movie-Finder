export function EmptyState() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center rounded-3xl border border-white/10 bg-slate-900/70 px-6 py-12 text-center shadow-[0_20px_80px_rgba(15,23,42,0.35)]">
      <h2 className="text-2xl font-semibold text-white">No movies found. Try another search.</h2>
      <p className="mt-3 text-sm leading-6 text-slate-300">
        Clear the search field to return to popular movies.
      </p>
    </div>
  );
}