import { create } from "zustand";
import {
  persist,
  createJSONStorage
} from "zustand/middleware";

export const useFavoritesStore = create(
  persist(
    (set) => ({
      favorites: [],

      toggleFavorite: (place) =>
        set((state) => {
          const exists = state.favorites.some(
            (item) => item.id === place.id
          );

          return {
            favorites: exists
              ? state.favorites.filter(
                  (item) => item.id !== place.id
                )
              : [...state.favorites, place],
          };
        }),

      removeFavorite: (id) =>
        set((state) => ({
          favorites: state.favorites.filter(
            (item) => item.id !== id
          ),
        })),
    }),
    {
      name: "weatherly-favorites",
      storage: createJSONStorage(() => localStorage),
    }
  )
);