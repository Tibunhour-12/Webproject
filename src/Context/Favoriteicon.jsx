
import { createContext, useContext } from "react";
import { useFavorites as useFavoritesHook } from "../hook/Favicon";
const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const value = useFavoritesHook();
  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavorites must be used within FavoritesProvider");
  return ctx;
}