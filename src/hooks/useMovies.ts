"use client";

import { useEffect, useState } from "react";
import { getPopularMovies, searchMovies } from "@/services/tmdb";
import type { MovieSummary } from "@/types/movie";

interface UseMoviesParams {
  page: number;
  searchTerm: string;
  refreshToken: number;
}

export function useMovies({ page, searchTerm, refreshToken }: UseMoviesParams) {
  const [movies, setMovies] = useState<MovieSummary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalResults, setTotalResults] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const controller = new AbortController();
    let isActive = true;

    async function loadMovies() {
      setIsLoading(true);
      setError(null);

      try {
        const data = searchTerm.trim()
          ? await searchMovies(searchTerm, page, controller.signal)
          : await getPopularMovies(page, controller.signal);

        if (!isActive) {
          return;
        }

        setMovies(data.movies);
        setTotalResults(data.totalResults);
        setTotalPages(data.totalPages);
      } catch (requestError) {
        if (!isActive || controller.signal.aborted) {
          return;
        }

        setMovies([]);
        setTotalResults(0);
        setTotalPages(1);
        setError(
          requestError instanceof Error
            ? requestError.message
            : "Unable to load movies. Please try again.",
        );
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    loadMovies();

    return () => {
      isActive = false;
      controller.abort();
    };
  }, [page, refreshToken, searchTerm]);

  return {
    movies,
    isLoading,
    error,
    totalResults,
    totalPages,
  };
}