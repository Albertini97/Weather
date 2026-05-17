# 🌤️ Weather Dashboard

Dashboard del tiempo en tiempo real para cualquier ciudad del mundo. Construido con React y la API de OpenWeatherMap.

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat&logo=vite&logoColor=white)
![OpenWeatherMap](https://img.shields.io/badge/OpenWeatherMap-API-orange?style=flat)

## Características

- Búsqueda de cualquier ciudad del mundo
- Temperatura actual, sensación térmica, mín/máx
- Pronóstico de los próximos 5 días
- Humedad, viento, visibilidad, presión
- Brújula de dirección del viento animada
- Colores dinámicos según temperatura
- Sugerencias de ciudades populares
- Diseño responsive — mobile y desktop

## Stack

- **React 18** con hooks personalizados
- **Vite** como bundler
- **OpenWeatherMap API** (gratuita)
- CSS puro con custom properties

## Cómo correrlo

### 1. Clona el repo

```bash
git clone https://github.com/Albertini97/weather-dashboard.git
cd weather-dashboard
```

### 2. Instala dependencias

```bash
npm install
```

### 3. Configura la API key

Regístrate gratis en [openweathermap.org](https://openweathermap.org/api) y copia tu API key.

```bash
cp .env.example .env
# Edita .env y añade tu API key:
# VITE_OPENWEATHER_API_KEY=tu_api_key_aqui
```

### 4. Arranca en local

```bash
npm run dev
# → http://localhost:5173
```

## Deploy en Vercel

1. Sube el repo a GitHub
2. Importa en [vercel.com](https://vercel.com)
3. Añade la variable de entorno `VITE_OPENWEATHER_API_KEY`
4. Deploy

## Estructura

```
src/
├── components/
│   ├── SearchBar.jsx       # Búsqueda con sugerencias
│   ├── CurrentWeather.jsx  # Tiempo actual + estadísticas
│   ├── Forecast.jsx        # Pronóstico 5 días
│   ├── WindCard.jsx        # Brújula + gráfico humedad
│   ├── EmptyState.jsx      # Estado inicial
│   └── ErrorState.jsx      # Manejo de errores
├── hooks/
│   └── useWeather.js       # Hook de datos (fetch + estado)
├── utils/
│   └── weather.js          # Llamadas API + helpers
└── App.jsx
```
