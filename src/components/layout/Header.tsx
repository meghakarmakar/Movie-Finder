export function Header() {
  return (
    <header className="border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.45em] text-blue-300/80">
            Movie Discovery
          </p>
          <h1 className="mt-2 text-xl font-semibold text-white sm:text-2xl">
            Movie Finder Megha
          </h1>
        </div>
        <div className="hidden rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-100 sm:block">
          Browse, search, and save favorites
        </div>
      </div>
    </header>
  );
}