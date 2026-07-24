"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

import type { PropertyItem } from "@/modules/properties/domain/property";
import { useToast } from "@/app/toast-provider";

const FAVORITES_STORAGE_KEY = "urbaterra:favorites";

type FavoritesContextValue = {
  favorites: PropertyItem[];
  isHydrated: boolean;
  isFavorite: (id: string) => boolean;
  toggleFavorite: (property: PropertyItem) => void;
  removeFavorite: (id: string) => void;
  clearFavorites: () => void;
};

const fallbackFavorites: FavoritesContextValue = {
  favorites: [],
  isHydrated: false,
  isFavorite: () => false,
  toggleFavorite: () => undefined,
  removeFavorite: () => undefined,
  clearFavorites: () => undefined,
};

const FavoritesContext = createContext<FavoritesContextValue>(fallbackFavorites);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<PropertyItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
      if (stored) {
        const parsed: unknown = JSON.parse(stored);
        if (Array.isArray(parsed)) window.queueMicrotask(() => setFavorites(parsed as PropertyItem[]));
      }
    } catch {
      window.localStorage.removeItem(FAVORITES_STORAGE_KEY);
    } finally {
      window.queueMicrotask(() => setIsHydrated(true));
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // Local UX still works when storage is unavailable or full.
    }
  }, [favorites, isHydrated]);

  const value = useMemo<FavoritesContextValue>(() => ({
    favorites,
    isHydrated,
    isFavorite: (id) => favorites.some((property) => property.id === id),
    toggleFavorite: (property) => {
      const removing = favorites.some((item) => item.id === property.id);
      setFavorites((current) => removing ? current.filter((item) => item.id !== property.id) : [...current, property]);
      showToast(removing ? `${property.title} se quitó de favoritos.` : `${property.title} se agregó a favoritos.`);
    },
    removeFavorite: (id) => {
      const property = favorites.find((item) => item.id === id);
      setFavorites((current) => current.filter((item) => item.id !== id));
      if (property) showToast(`${property.title} se quitó de favoritos.`);
    },
    clearFavorites: () => {
      if (favorites.length) showToast("Se limpiaron tus favoritos.");
      setFavorites([]);
    },
  }), [favorites, isHydrated, showToast]);

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  return useContext(FavoritesContext);
}
