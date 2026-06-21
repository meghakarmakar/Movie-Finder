import { RESULTS_PER_PAGE } from "@/constants/api";
import { createTmdbClient } from "@/lib/axios";
import type {
  MovieDetails,
  MovieSummary,
  TmdbMovieDetailsResponse,
  TmdbMovieListResponse,
} from "@/types/movie";

const TMDB_API_PAGE_SIZE = 20;

const client = createTmdbClient();

function normalizeMovie(movie: MovieSummary): MovieSummary {
  return {
    id: movie.id,
    title: movie.title,
    overview: movie.overview ?? "",
    poster_path: movie.poster_path ?? null,
    release_date: movie.release_date ?? "",
    vote_average: movie.vote_average ?? 0,
    vote_count: movie.vote_count ?? 0,
    backdrop_path: movie.backdrop_path ?? null,
    genre_ids: movie.genre_ids ?? [],
    original_title: movie.original_title ?? movie.title,
    popularity: movie.popularity ?? 0,
    adult: movie.adult ?? false,
    video: movie.video ?? false,
  };
}

async function fetchPagedMovies(
  endpoint: string,
  page: number,
  signal?: AbortSignal,
  query?: string,
): Promise<{ movies: MovieSummary[]; totalResults: number; totalPages: number }> {
  const targetPage = Math.max(1, page);
  const startIndex = (targetPage - 1) * RESULTS_PER_PAGE;
  const endIndex = startIndex + RESULTS_PER_PAGE;
  const firstApiPage = Math.floor(startIndex / TMDB_API_PAGE_SIZE) + 1;
  const lastApiPage = Math.floor((endIndex - 1) / TMDB_API_PAGE_SIZE) + 1;

  const responses = await Promise.all(
    Array.from({ length: lastApiPage - firstApiPage + 1 }, (_, offset) =>
      client.request<TmdbMovieListResponse>(endpoint, {
        signal,
        params: {
          page: firstApiPage + offset,
          ...(query ? { query } : {}),
        },
      }),
    ),
  );

  const totalResults = responses[0]?.total_results ?? 0;
  const totalPages = Math.max(1, Math.ceil(totalResults / RESULTS_PER_PAGE));
  const mergedMovies = responses.flatMap((response) =>
    response.results.map((movie) => normalizeMovie(movie)),
  );
  const sliceStart = startIndex - (firstApiPage - 1) * TMDB_API_PAGE_SIZE;

  return {
    movies: mergedMovies.slice(sliceStart, sliceStart + RESULTS_PER_PAGE),
    totalResults,
    totalPages,
  };
}

export async function getPopularMovies(page = 1, signal?: AbortSignal) {
  return fetchPagedMovies("/movie/popular", page, signal);
}

export async function searchMovies(
  query: string,
  page = 1,
  signal?: AbortSignal,
) {
  const cleanedQuery = query.trim();

  if (!cleanedQuery) {
    return getPopularMovies(page, signal);
  }

  return fetchPagedMovies("/search/movie", page, signal, cleanedQuery);
}

export async function getMovieDetails(
  movieId: number,
  signal?: AbortSignal,
): Promise<MovieDetails> {
  const response = await client.request<TmdbMovieDetailsResponse>(`/movie/${movieId}`, {
    signal,
  });

  return {
    ...normalizeMovie(response),
    genres: response.genres ?? [],
    runtime: response.runtime ?? null,
    status: response.status ?? "Unknown",
    tagline: response.tagline ?? null,
    homepage: response.homepage ?? null,
  };
}