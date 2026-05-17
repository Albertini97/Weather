const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY
const BASE = 'https://api.openweathermap.org/data/2.5'
const GEO = 'https://api.openweathermap.org/geo/1.0'

export async function fetchWeather(city) {
  // Get coordinates first
  const geoRes = await fetch(`${GEO}/direct?q=${encodeURIComponent(city)}&limit=1&appid=${API_KEY}`)
  if (!geoRes.ok) throw new Error('Error de red')
  const geoData = await geoRes.json()
  if (!geoData.length) throw new Error('Ciudad no encontrada')

  const { lat, lon, name, country, state } = geoData[0]

  // Current weather + forecast in parallel
  const [currentRes, forecastRes] = await Promise.all([
    fetch(`${BASE}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=es`),
    fetch(`${BASE}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=es`)
  ])

  if (!currentRes.ok || !forecastRes.ok) throw new Error('Error al obtener datos')

  const current = await currentRes.json()
  const forecast = await forecastRes.json()

  // Group forecast by day (next 5 days, one entry per day at noon)
  const dailyMap = {}
  forecast.list.forEach(item => {
    const date = item.dt_txt.split(' ')[0]
    const hour = item.dt_txt.split(' ')[1]
    if (hour === '12:00:00' || !dailyMap[date]) {
      dailyMap[date] = item
    }
  })

  const today = new Date().toISOString().split('T')[0]
  const daily = Object.entries(dailyMap)
    .filter(([date]) => date !== today)
    .slice(0, 5)
    .map(([date, item]) => ({
      date,
      temp: Math.round(item.main.temp),
      tempMin: Math.round(item.main.temp_min),
      tempMax: Math.round(item.main.temp_max),
      icon: item.weather[0].icon,
      description: item.weather[0].description,
      humidity: item.main.humidity,
      wind: Math.round(item.wind.speed * 3.6), // m/s to km/h
    }))

  return {
    city: name,
    country,
    state,
    lat,
    lon,
    temp: Math.round(current.main.temp),
    feelsLike: Math.round(current.main.feels_like),
    tempMin: Math.round(current.main.temp_min),
    tempMax: Math.round(current.main.temp_max),
    humidity: current.main.humidity,
    wind: Math.round(current.wind.speed * 3.6),
    windDeg: current.wind.deg,
    visibility: current.visibility ? Math.round(current.visibility / 1000) : null,
    pressure: current.main.pressure,
    description: current.weather[0].description,
    icon: current.weather[0].icon,
    sunrise: current.sys.sunrise,
    sunset: current.sys.sunset,
    daily,
  }
}

export function formatTime(unix) {
  return new Date(unix * 1000).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
}

export function formatDay(dateStr) {
  const date = new Date(dateStr + 'T12:00:00')
  return date.toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric' })
}

export function getWindDirection(deg) {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO']
  return dirs[Math.round(deg / 45) % 8]
}

export function iconUrl(code) {
  return `https://openweathermap.org/img/wn/${code}@2x.png`
}

export function getTempColor(temp) {
  if (temp <= 0) return '#74b9ff'
  if (temp <= 10) return '#81ecec'
  if (temp <= 20) return '#55efc4'
  if (temp <= 28) return '#f5c842'
  if (temp <= 35) return '#fd9644'
  return '#ff6b6b'
}
