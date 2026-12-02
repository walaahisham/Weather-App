import { useFavoritesStore } from "../../store/favoritesStore";
import { StarIcon, TrashIcon } from "./Icons";

const FavoritesList = ({ activeId, onSelect }) => {
  const favorites = useFavoritesStore(
    (state) => state.favorites
  );

  const removeFavorite = useFavoritesStore(
    (state) => state.removeFavorite
  );

  return (
    <aside className="h-fit rounded-[28px] border border-line bg-surface p-5 shadow-sm sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-500 dark:bg-amber-400/10">
              <StarIcon filled className="h-4 w-4" />
            </span>

            <h2 className="text-lg font-extrabold">
              Favorite cities
            </h2>
          </div>

          <p className="mt-2 text-xs text-muted">
            Your saved places in one spot.
          </p>
        </div>

        <span className="rounded-full bg-surface-soft px-3 py-1 text-xs font-extrabold text-accent">
          {favorites.length}
        </span>
      </div>

      {favorites.length === 0 ? (
        <div className="mt-5 rounded-2xl border border-dashed border-line bg-bg/70 px-4 py-7 text-center">
          <span
            className="text-3xl"
            role="img"
            aria-label="Star"
          >
            ⭐
          </span>

          <p className="mt-3 text-sm font-bold">
            No favorites yet
          </p>

          <p className="mt-1 text-xs leading-5 text-muted">
            Search for a city and tap the star on its
            weather card to save it here.
          </p>
        </div>
      ) : (
        <ul className="mt-5 space-y-2">
          {favorites.map((place) => {
            const active = place.id === activeId;

            return (
              <li
                key={place.id}
                className={`group flex items-center gap-1 rounded-2xl border p-1 transition ${
                  active
                    ? "border-blue-300 bg-blue-50 dark:border-blue-700 dark:bg-blue-950/30"
                    : "border-transparent bg-bg hover:border-line"
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelect(place)}
                  className="min-w-0 flex-1 rounded-xl px-3 py-2.5 text-left"
                >
                  <span className="block truncate text-sm font-bold">
                    {place.name}
                  </span>

                  <span className="mt-0.5 block truncate text-xs text-muted">
                    {place.country || "Saved city"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => removeFavorite(place.id)}
                  aria-label={`Remove ${place.name} from favorites`}
                  title="Remove from favorites"
                  className="mr-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-muted opacity-70 transition hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40 sm:opacity-0 sm:group-hover:opacity-100">
                  <TrashIcon />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </aside>
  );
};

export default FavoritesList;