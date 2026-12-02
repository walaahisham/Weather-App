const GEO_FALLBACK =
  "https://geocoding-api.open-meteo.com/v1";

const WEATHER_FALLBACK =
  "https://api.open-meteo.com/v1";

export const GEO_URL =
  import.meta.env.VITE_GEO_URL || GEO_FALLBACK;

export const WEATHER_URL =
  import.meta.env.VITE_WEATHER_URL || WEATHER_FALLBACK;