"use client";

import { useEffect, useState } from "react";
import type { MovieSummary } from "@/types/movie";
import {
  readFavoritesFromStorage,
  writeFavoritesToStorage,
} from "@/utils/storage";

export function useFavorites() {
  const [favorites, setFavorites] = useState<MovieSummary[]>([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setFavorites(readFavoritesFromStorage());
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!isReady) {
      return;
    }

    writeFavoritesToStorage(favorites);
  }, [favorites, isReady]);

  function addFavorite(movie: MovieSummary) {
    setFavorites((currentFavorites) => {
      if (currentFavorites.some((favorite) => favorite.id === movie.id)) {
        return currentFavorites;
      }

      return [...currentFavorites, movie];
    });
  }

  function removeFavorite(movieId: number) {
    setFavorites((currentFavorites) =>
      currentFavorites.filter((favorite) => favorite.id !== movieId),
    );
  }

  function toggleFavorite(movie: MovieSummary) {
    if (isFavorite(movie.id)) {
      removeFavorite(movie.id);
      return;
    }

    addFavorite(movie);
  }

  function isFavorite(movieId: number) {
    return favorites.some((favorite) => favorite.id === movieId);
  }

  return {
    favorites,
    isReady,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    isFavorite,
  };
}