import { TMDB_IMAGE_BASE_URL, TMDB_POSTER_SIZE } from "@/constants/api";

export function formatReleaseYear(releaseDate: string): string {
  if (!releaseDate) {
    return "Unknown";
  }

  return new Date(releaseDate).getFullYear().toString();
}

export function formatReleaseDate(releaseDate: string): string {
  if (!releaseDate) {
    return "Unknown";
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(releaseDate));
}

export function formatRating(rating: number): string {
  return rating > 0 ? rating.toFixed(1) : "0.0";
}

export function getPosterUrl(posterPath: string | null): string {
  if (!posterPath) {
    return "";
  }

  return `${TMDB_IMAGE_BASE_URL}/${TMDB_POSTER_SIZE}${posterPath}`;
}