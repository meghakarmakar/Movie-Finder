"use client";

import type { MovieSummary } from "@/types/movie";

interface FavoriteButtonProps {
  movie: MovieSummary;
  isFavorite: boolean;
  onToggle: (movie: MovieSummary) => void;
}

export function FavoriteButton({ movie, isFavorite, onToggle }: FavoriteButtonProps) {
  return (
    <button
      type="button"
      onClick={(event) => {
        event.stopPropagation();
        onToggle(movie);
      }}
      aria-pressed={isFavorite}
      aria-label={isFavorite ? `Remove ${movie.title} from favorites` : `Add ${movie.title} to favorites`}
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-medium transition ${
        isFavorite
          ? "border-red-400/40 bg-red-500/20 text-red-100 hover:bg-red-500/30"
          : "border-white/10 bg-white/5 text-slate-200 hover:border-red-400/40 hover:bg-red-500/10 hover:text-white"
      }`}
    >
      <span className="text-base">{isFavorite ? "♥" : "♡"}</span>
      <span>Favorite</span>
    </button>
  );
}