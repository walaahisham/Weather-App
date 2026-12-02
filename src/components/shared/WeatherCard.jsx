import { useFavoritesStore } from "../../store/favoritesStore";
import { getWeatherInfo } from "../../utils/weatherCodes";

import {
  DropletsIcon,
  MapPinIcon,
  StarIcon,
  WindIcon,
} from "./Icons";

const WeatherCard = ({
  weather,
  onRefresh,
  refreshing = false,
}) => {
  const { place, current } = weather;

  const { emoji, label } = getWeatherInfo(
    current.weather_code
  );

  const isFavorite = useFavoritesStore((state) =>
    state.favorites.some(
      (favorite) => favorite.id === place.id
    )
  );

  const toggleFavorite = useFavoritesStore(
    (state) => state.toggleFavorite
  );

  const timeLabel = current.time
    ? new Date(current.time).toLocaleString(undefined, {
        weekday: "long",
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
      })
    : "Current conditions";

  return (
    <article className="weather-hero relative isolate overflow-hidden rounded-[30px] p-6 text-white shadow-xl shadow-blue-900/15 sm:p-8">
      <div className="pointer-events-none absolute -right-10 -top-14 -z-10 h-64 w-64 rounded-full border border-white/10" />

      <div className="pointer-events-none absolute -right-1 top-8 -z-10 h-44 w-44 rounded-full border border-white/10" />

      <div className="pointer-events-none absolute -bottom-24 left-1/3 -z-10 h-64 w-64 rounded-full bg-white/5 blur-2xl" />

      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-extrabold tracking-[0.16em] text-blue-50 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_10px_rgba(110,231,183,0.9)]" />
            Current weather
          </div>

          <h2 className="mt-5 truncate font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            {place.name}
          </h2>

          <p className="mt-2 flex items-center gap-1.5 text-sm text-blue-100">
            <MapPinIcon />
            {place.country || "Selected location"}
          </p>

          <p className="mt-1 text-xs text-blue-100/75">
            {timeLabel}
          </p>
        </div>

        <button
          type="button"
          onClick={() => toggleFavorite(place)}
          aria-label={
            isFavorite
              ? "Remove from favorites"
              : "Add to favorites"
          }
          aria-pressed={isFavorite}
          title={
            isFavorite
              ? "Remove from favorites"
              : "Add to favorites"
          }
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border transition ${
            isFavorite
              ? "border-amber-200/60 bg-amber-300 text-amber-950"
              : "border-white/25 bg-white/10 text-white hover:bg-white/20"
          }`}
        >
          <StarIcon filled={isFavorite} />
        </button>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
        <div className="flex items-center gap-4 sm:gap-6">
          <span
            className="select-none text-7xl drop-shadow sm:text-8xl"
            role="img"
            aria-label={label}
          >
            {emoji}
          </span>

          <div>
            <p className="font-display text-6xl font-extrabold leading-none tracking-[-0.07em] sm:text-7xl">
              {Math.round(current.temperature_2m)}
              °
              <span className="ml-1 text-3xl font-bold tracking-normal text-blue-100">
                C
              </span>
            </p>

            <p className="mt-3 text-base font-semibold text-blue-50">
              {label}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onRefresh}
          disabled={refreshing}
          className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-3.5 py-2.5 text-xs font-bold text-white transition hover:bg-white/20 disabled:opacity-60"
        >
          <span className={refreshing ? "animate-spin" : ""}>
            ↻
          </span>
          {refreshing ? "Updating" : "Refresh"}
        </button>
      </div>

      <div className="mt-9 grid grid-cols-2 gap-3 border-t border-white/20 pt-5">
        <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
          <div className="flex items-center gap-2 text-blue-100">
            <DropletsIcon className="h-5 w-5" />
            <span className="text-xs font-semibold">
              Humidity
            </span>
          </div>

          <p className="mt-3 text-2xl font-extrabold">
            {current.relative_humidity_2m}
            <span className="ml-0.5 text-sm font-semibold text-blue-100">
              %
            </span>
          </p>
        </div>

        <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
          <div className="flex items-center gap-2 text-blue-100">
            <WindIcon className="h-5 w-5" />
            <span className="text-xs font-semibold">
              Wind speed
            </span>
          </div>

          <p className="mt-3 text-2xl font-extrabold">
            {current.wind_speed_10m}
            <span className="ml-1 text-sm font-semibold text-blue-100">
              km/h
            </span>
          </p>
        </div>
      </div>
    </article>
  );
};

export default WeatherCard;