"use client";

import { useMemo, useState } from "react";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { LoadingState } from "@/components/ui/LoadingState";
import { Pagination } from "@/components/ui/Pagination";
import { SearchBar } from "@/components/ui/SearchBar";
import { MovieGrid } from "@/components/movie/MovieGrid";
import { MovieModal } from "@/components/movie/MovieModal";
import { RESULTS_PER_PAGE } from "@/constants/api";
import { useDebounce } from "@/hooks/useDebounce";
import { useFavorites } from "@/hooks/useFavorites";
import { useMovies } from "@/hooks/useMovies";
import type { MovieSummary } from "@/types/movie";

export default function Home() {
  const [searchInput, setSearchInput] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedMovie, setSelectedMovie] = useState<MovieSummary | null>(null);
  const [refreshToken, setRefreshToken] = useState(0);
  const debouncedSearch = useDebounce(searchInput, 300);
  const { favorites, isFavorite, toggleFavorite } = useFavorites();
  const { movies, isLoading, error, totalResults, totalPages } = useMovies({
    page: currentPage,
    searchTerm: debouncedSearch,
    refreshToken,
  });

  const shouldShowEmptyState = !isLoading && !error && movies.length === 0;
  const isSearching = debouncedSearch.trim().length > 0;

  const displayTitle = useMemo(() => {
    if (isSearching) {
      return `Search results for “${debouncedSearch.trim()}”`;
    }

    return "Popular movies";
  }, [debouncedSearch, isSearching]);

  function handleSearchChange(value: string) {
    setSearchInput(value);
    setCurrentPage(1);
  }

  function handleRetry() {
    setRefreshToken((value) => value + 1);
  }

  function handleSelectMovie(movie: MovieSummary) {
    setSelectedMovie(movie);
  }

  function handleToggleFavorite(movie: MovieSummary) {
    toggleFavorite(movie);
    setRefreshToken((value) => value + 1);
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <section className="rounded-[2rem] border border-white/10 bg-slate-900/65 p-6 shadow-[0_30px_120px_rgba(15,23,42,0.5)] backdrop-blur-xl sm:p-8 lg:p-10">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-300/70">
              Discover movies faster
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Premium movie browsing with favorites, search, and pagination.
            </h2>
            <p className="max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
              Search titles instantly, browse exactly {RESULTS_PER_PAGE} movies per page, and open rich movie details in an accessible modal.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 text-sm sm:gap-4">
            <div className="rounded-2xl border border-yellow-400/20 bg-yellow-400/10 px-4 py-3 text-center text-yellow-200">
              Ratings
            </div>
            <div className="rounded-2xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-center text-red-100">
              Favorites
            </div>
            <div className="rounded-2xl border border-blue-400/20 bg-blue-500/10 px-4 py-3 text-center text-blue-100">
              Actions
            </div>
          </div>
        </div>

        <SearchBar value={searchInput} onChange={handleSearchChange} />

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-300">
          <p>{displayTitle}</p>
          <p>
            Favorites saved: <span className="font-semibold text-white">{favorites.length}</span>
          </p>
        </div>

        <div className="mt-6">
          {isLoading ? (
            <LoadingState />
          ) : error ? (
            <ErrorState message={error} onRetry={handleRetry} />
          ) : shouldShowEmptyState ? (
            <EmptyState />
          ) : (
            <MovieGrid
              movies={movies}
              isFavorite={isFavorite}
              onSelect={handleSelectMovie}
              onToggleFavorite={handleToggleFavorite}
            />
          )}
        </div>

        {!isLoading && !error && movies.length > 0 ? (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalResults={totalResults}
            onPrevious={() => setCurrentPage((value) => Math.max(1, value - 1))}
            onNext={() => setCurrentPage((value) => Math.min(totalPages, value + 1))}
          />
        ) : null}
      </section>

      <MovieModal
        movie={selectedMovie}
        isOpen={Boolean(selectedMovie)}
        onClose={() => setSelectedMovie(null)}
        isFavorite={selectedMovie ? isFavorite(selectedMovie.id) : false}
        onToggleFavorite={handleToggleFavorite}
      />
    </div>
  );
}
