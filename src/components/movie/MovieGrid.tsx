"use client";

import type { MovieSummary } from "@/types/movie";
import { MovieCard } from "./MovieCard";

interface MovieGridProps {
  movies: MovieSummary[];
  isFavorite: (movieId: number) => boolean;
  onSelect: (movie: MovieSummary) => void;
  onToggleFavorite: (movie: MovieSummary) => void;
}

export function MovieGrid({
  movies,
  isFavorite,
  onSelect,
  onToggleFavorite,
}: MovieGridProps) {
  return (
    <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          isFavorite={isFavorite(movie.id)}
          onSelect={onSelect}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </section>
  );
}