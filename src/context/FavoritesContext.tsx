import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';
import { KEYS, storeData, getData } from '@/utils/storage';

interface FavoritesContextType {
  favorites: string[]; // concert IDs
  toggleFavorite: (concertId: string) => void;
  isFavorite: (concertId: string) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>([]);

  const loadFavorites = useCallback(async () => {
    const saved = await getData<string[]>(KEYS.FAVORITES);
    if (saved) setFavorites(saved);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadFavorites();
  }, [loadFavorites]);

  const toggleFavorite = useCallback((concertId: string) => {
    setFavorites((prev) => {
      const next = prev.includes(concertId)
        ? prev.filter((id) => id !== concertId)
        : [...prev, concertId];
      storeData(KEYS.FAVORITES, next);
      return next;
    });
  }, []);

  const isFavorite = useCallback(
    (concertId: string) => favorites.includes(concertId),
    [favorites]
  );

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider');
  return ctx;
}
