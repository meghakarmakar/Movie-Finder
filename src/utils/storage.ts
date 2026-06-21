import { FAVORITES_STORAGE_KEY } from "@/constants/api";
import type { MovieSummary } from "@/types/movie";

export function readFavoritesFromStorage(): MovieSummary[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const storedValue = window.localStorage.getItem(FAVORITES_STORAGE_KEY);

    if (!storedValue) {
      return [];
    }

    const parsedValue = JSON.parse(storedValue) as MovieSummary[];

    return Array.isArray(parsedValue) ? parsedValue : [];
  } catch {
    return [];
  }
}

export function writeFavoritesToStorage(favorites: MovieSummary[]): void {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
}