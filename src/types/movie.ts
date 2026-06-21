export interface MovieSummary {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  backdrop_path?: string | null;
  genre_ids?: number[];
  original_title?: string;
  popularity?: number;
  adult?: boolean;
  video?: boolean;
}

export interface MovieDetails extends MovieSummary {
  genres: Array<{
    id: number;
    name: string;
  }>;
  runtime: number | null;
  status: string;
  tagline: string | null;
  homepage: string | null;
}

export interface TmdbMovieListResponse {
  page: number;
  results: MovieSummary[];
  total_pages: number;
  total_results: number;
}

export interface TmdbMovieDetailsResponse extends MovieDetails {}