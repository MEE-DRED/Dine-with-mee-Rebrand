import { createContext, useCallback, useContext, useState } from "react";

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  const addFavorite = useCallback((item) => {
    setFavorites((current) => {
      if (current.some((fav) => fav.id === item.id)) {
        return current;
      }
      return [...current, item];
    });
  }, []);

  const removeFavorite = useCallback((itemId) => {
    setFavorites((current) => current.filter((fav) => fav.id !== itemId));
  }, []);

  const isFavorited = useCallback(
    (itemId) => favorites.some((fav) => fav.id === itemId),
    [favorites]
  );

  const clearFavorites = useCallback(() => {
    setFavorites([]);
  }, []);

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorited, clearFavorites }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }
  return context;
}
