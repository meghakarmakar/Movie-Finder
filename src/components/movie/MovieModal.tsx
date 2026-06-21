"use client";

import Image from "next/image";
import { useEffect } from "react";
import type { MovieSummary } from "@/types/movie";
import { FavoriteButton } from "./FavoriteButton";
import { formatRating, formatReleaseDate, getPosterUrl } from "@/utils/helpers";

interface MovieModalProps {
  movie: MovieSummary | null;
  isOpen: boolean;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: (movie: MovieSummary) => void;
}

export function MovieModal({
  movie,
  isOpen,
  onClose,
  isFavorite,
  onToggleFavorite,
}: MovieModalProps) {
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !movie) {
    return null;
  }

  const posterUrl = getPosterUrl(movie.poster_path);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 px-4 py-8 backdrop-blur-md"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={`movie-modal-${movie.id}`}
        className="relative grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950 shadow-[0_40px_140px_rgba(15,23,42,0.85)] md:grid-cols-[320px_minmax(0,1fr)]"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-full border border-white/10 bg-slate-950/80 px-3 py-2 text-sm text-white transition hover:border-blue-400/40 hover:bg-blue-500/20"
          aria-label="Close movie details"
        >
          Close
        </button>
        <div className="relative min-h-[320px] bg-slate-900 md:min-h-full">
          {posterUrl ? (
            <Image
              src={posterUrl}
              alt={movie.title}
              fill
              sizes="(max-width: 768px) 100vw, 320px"
              className="object-cover"
              priority
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 text-slate-400">
              Poster unavailable
            </div>
          )}
        </div>
        <div className="space-y-6 p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-yellow-400/20 bg-yellow-400/10 px-3 py-1.5 text-sm font-semibold text-yellow-300">
              ★ {formatRating(movie.vote_average)}
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-300">
              Release Date {formatReleaseDate(movie.release_date)}
            </span>
          </div>
          <div>
            <h2 id={`movie-modal-${movie.id}`} className="text-3xl font-semibold text-white">
              {movie.title}
            </h2>
            <p className="mt-3 text-sm uppercase tracking-[0.35em] text-blue-300/70">
              Full Overview
            </p>
            <p className="mt-3 max-h-[40vh] overflow-y-auto pr-2 text-base leading-7 text-slate-300">
              {movie.overview || "No overview available for this movie."}
            </p>
          </div>
          <FavoriteButton movie={movie} isFavorite={isFavorite} onToggle={onToggleFavorite} />
        </div>
      </div>
    </div>
  );
}