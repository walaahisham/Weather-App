import { useCallback, useEffect, useState } from "react";

import SearchForm from "../components/shared/SearchForm";
import WeatherCard from "../components/shared/WeatherCard";
import FavoritesList from "../components/shared/FavoritesList";
import Loading from "../components/shared/Loading";
import ErrorMessage from "../components/shared/ErrorMessage";

import { GEO_URL, WEATHER_URL } from "../utils/api";
import { CloudSunIcon } from "../components/shared/Icons";

const Home = () => {
  const [target, setTarget] = useState({
    type: "search",
    name: "Cairo",
  });

  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadWeather = useCallback(
    async (requestTarget, signal) => {
      setLoading(true);
      setError("");

      try {
        let place = requestTarget.place;

        if (requestTarget.type === "search") {
          const geoResponse = await fetch(
            `${GEO_URL}/search?name=${encodeURIComponent(
              requestTarget.name
            )}&count=1&language=en&format=json`,
            { signal }
          );

          if (!geoResponse.ok) {
            throw new Error(
              "The city search service is temporarily unavailable. Please try again."
            );
          }

          const geoData = await geoResponse.json();

          if (!geoData.results?.length) {
            throw new Error(
              `We couldn't find "${requestTarget.name}". Check the spelling and try another city.`
            );
          }

          const result = geoData.results[0];

          place = {
            id:
              result.id ??
              `${result.latitude},${result.longitude}`,
            name: result.name,
            country: result.country,
            latitude: result.latitude,
            longitude: result.longitude,
          };
        }

        if (
          !Number.isFinite(Number(place?.latitude)) ||
          !Number.isFinite(Number(place?.longitude))
        ) {
          throw new Error(
            "This saved city doesn't have valid location coordinates. Search for it again."
          );
        }

        const weatherUrl = new URL(
          `${WEATHER_URL}/forecast`
        );

        weatherUrl.search = new URLSearchParams({
          latitude: place.latitude,
          longitude: place.longitude,
          current:
            "temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code",
          timezone: "auto",
        }).toString();

        const weatherResponse = await fetch(
          weatherUrl,
          { signal }
        );

        if (!weatherResponse.ok) {
          throw new Error(
            "The weather service couldn't respond right now. Please try again."
          );
        }

        const weatherData = await weatherResponse.json();

        if (!weatherData.current) {
          throw new Error(
            "Weather information is not available for this location."
          );
        }

        setWeather({
          place,
          current: weatherData.current,
        });
      } catch (err) {
        if (
          err instanceof Error &&
          err.name === "AbortError"
        ) {
          return;
        }

        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong. Please try again."
        );
      } finally {
        if (!signal?.aborted) {
          setLoading(false);
        }
      }
    },
    []
  );

  useEffect(() => {
    const controller = new AbortController();

    loadWeather(target, controller.signal);

    return () => controller.abort();
  }, [target, loadWeather]);

  // Search for a city.
  const handleSearch = (name) => {
    setTarget({
      type: "search",
      name,
    });
  };

  const handleSelectFavorite = (place) => {
    setTarget({
      type: "favorite",
      place,
    });
  };

  const handleRetry = () => {
    setTarget((current) => ({ ...current }));
  };

  return (
    <div className="weather-glow">
      <section className="mx-auto max-w-6xl px-4 pb-10 pt-9 sm:px-6 sm:pt-12">

        
        <div className="mb-8 max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-[11px] font-extrabold tracking-[0.12em] text-blue-700 uppercase dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-300">
            <CloudSunIcon className="h-4 w-4" />
            Weather made simple
          </div>

          <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            The weather,{" "}
            <span className="text-blue-600 dark:text-blue-400">
              at a glance.
            </span>
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-muted sm:text-base">
            Search any city around the world and get its
            current weather in seconds.
          </p>
        </div>

        
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-7">

         
          <div className="min-w-0">
            <SearchForm
              onSearch={handleSearch}
              loading={loading} />

            <div className="mt-5">
              {loading ? (
                <Loading />
              ) : error ? (
                <ErrorMessage
                  message={error}
                  onRetry={handleRetry}
                />
              ) : weather ? (
                <WeatherCard
                  weather={weather}
                  onRefresh={() =>
                    setTarget((current) => ({ ...current }))
                  }
                  refreshing={loading}
                />
              ) : null}
            </div>
          </div>

          <FavoritesList
            activeId={weather?.place.id}
            onSelect={handleSelectFavorite}
          />
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] font-medium text-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Live current conditions
          </span>

          <span>Free weather data</span>
          <span>No API key required</span>
        </div>

      </section>
    </div>
  );
};

export default Home;