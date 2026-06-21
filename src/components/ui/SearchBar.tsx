"use client";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <label className="block">
      <span className="mb-3 block text-sm font-medium text-slate-300">
        Search by movie title
      </span>
      <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-4 shadow-[0_20px_80px_rgba(15,23,42,0.55)] backdrop-blur-xl transition focus-within:border-blue-400/50 focus-within:ring-2 focus-within:ring-blue-500/20">
        <span className="text-xl text-blue-300">⌕</span>
        <input
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Search titles, genres, and more..."
          className="w-full border-0 bg-transparent text-base text-white placeholder:text-slate-500 focus:outline-none sm:text-lg"
          aria-label="Search movies by title"
        />
        {value ? (
          <button
            type="button"
            onClick={() => onChange("")}
            className="rounded-full border border-white/10 px-3 py-2 text-sm text-slate-300 transition hover:border-blue-400/40 hover:text-white"
          >
            Clear
          </button>
        ) : null}
      </div>
    </label>
  );
}