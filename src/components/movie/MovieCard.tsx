"use client";

import Image from "next/image";
import type { MovieSummary } from "@/types/movie";
import { FavoriteButton } from "./FavoriteButton";
import { formatRating, formatReleaseYear, getPosterUrl } from "@/utils/helpers";

interface MovieCardProps {
  movie: MovieSummary;
  isFavorite: boolean;
  onSelect: (movie: MovieSummary) => void;
  onToggleFavorite: (movie: MovieSummary) => void;
}

export function MovieCard({ movie, isFavorite, onSelect, onToggleFavorite }: MovieCardProps) {
  const posterUrl = getPosterUrl(movie.poster_path);

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onSelect(movie)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect(movie);
        }
      }}
      className="group overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 shadow-[0_20px_80px_rgba(15,23,42,0.45)] transition duration-300 hover:scale-105 hover:border-blue-400/35 hover:shadow-[0_30px_100px_rgba(59,130,246,0.18)] focus:outline-none focus:ring-2 focus:ring-blue-500/40"
      aria-label={`Open details for ${movie.title}`}
    >
      <div className="relative aspect-[2/3] overflow-hidden bg-slate-800">
        {posterUrl ? (
          <Image
            src={posterUrl}
            alt={movie.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 text-sm text-slate-400">
            Poster unavailable
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/15 to-transparent opacity-90" />
        <div className="absolute left-3 right-3 top-3 flex items-center justify-between">
          <span className="rounded-full border border-yellow-400/20 bg-slate-950/80 px-3 py-1 text-sm font-semibold text-yellow-300 shadow-lg">
            ★ {formatRating(movie.vote_average)}
          </span>
          <FavoriteButton
            movie={movie}
            isFavorite={isFavorite}
            onToggle={onToggleFavorite}
          />
        </div>
      </div>
      <div className="space-y-4 p-4">
        <div>
          <h3 className="line-clamp-2 text-lg font-semibold text-white transition group-hover:text-blue-200">
            {movie.title}
          </h3>
          <p className="mt-2 text-sm text-slate-400">Release Year {formatReleaseYear(movie.release_date)}</p>
        </div>
        <div className="flex items-center justify-between gap-3 text-sm text-slate-300">
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">Rating</span>
          <span className="rounded-full border border-yellow-400/20 bg-yellow-400/10 px-3 py-1.5 font-semibold text-yellow-300">
            {formatRating(movie.vote_average)} / 10
          </span>
        </div>
      </div>
    </article>
  );
}