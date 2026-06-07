"use client";
import { createContext, useContext, useEffect, useState, ReactNode, useCallback } from "react";

interface FavoritesContextType {
  favorites: string[];
  toggle: (id: string) => boolean;
  isFavorite: (id: string) => boolean;
  clear: () => void;
  count: number;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("favorites");
      if (raw) setFavorites(JSON.parse(raw));
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try { localStorage.setItem("favorites", JSON.stringify(favorites)); } catch {}
  }, [favorites, hydrated]);

  const toggle = useCallback((id: string): boolean => {
    let added = false;
    setFavorites((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      added = true;
      return [...prev, id];
    });
    return added;
  }, []);

  const isFavorite = useCallback((id: string) => favorites.includes(id), [favorites]);

  const clear = useCallback(() => setFavorites([]), []);

  return (
    <FavoritesContext.Provider value={{ favorites, toggle, isFavorite, clear, count: favorites.length }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export const useFavorites = () => {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavorites must be used within FavoritesProvider");
  return ctx;
};
