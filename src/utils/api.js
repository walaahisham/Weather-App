const GEO_URL = import.meta.env.VITE_GEO_URL
const WEATHER_URL = import.meta.env.VITE_WEATHER_URL

async function searchCity(name, language) {
  const res = await fetch(
    `${GEO_URL}/search?name=${encodeURIComponent(name)}&count=5&language=${language}`
  )
  if (!res.ok) throw new Error('Failed to search')
  const geo = await res.json()
  return geo.results || []
}

async function fetchCurrentWeather(latitude, longitude) {
  const res = await fetch(
    `${WEATHER_URL}/forecast?latitude=${latitude}&longitude=${longitude}` +
      `&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`
  )
  if (!res.ok) throw new Error('Failed to load weather')
  const data = await res.json()
  return data.current
}

// City name -> coordinates -> weather (the second fetch uses the first result)
export async function getWeatherByName(name) {
  const isArabic = /[\u0600-\u06FF]/.test(name)
  const first = isArabic ? 'ar' : 'en'
  const second = isArabic ? 'en' : 'ar'

  let results = await searchCity(name, first)
  if (results.length === 0) results = await searchCity(name, second)
  if (results.length === 0) throw new Error('City not found')

  const best = results.find((r) => r.feature_code?.startsWith('PPL')) || results[0]
  const { name: cityName, country, latitude, longitude } = best
  const city = { name: cityName, country, latitude, longitude }
  const current = await fetchCurrentWeather(latitude, longitude)
  return { city, current }
}

// For favorites: coordinates are already saved, so one fetch is enough
export async function getWeatherByCity(city) {
  const current = await fetchCurrentWeather(city.latitude, city.longitude)
  return { city, current }
}
