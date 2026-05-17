import { useState } from 'react'
import { useWeather } from './hooks/useWeather'
import SearchBar from './components/SearchBar'
import CurrentWeather from './components/CurrentWeather'
import Forecast from './components/Forecast'
import WindCard from './components/WindCard'
import EmptyState from './components/EmptyState'
import ErrorState from './components/ErrorState'

function LoadingSkeleton() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="skeleton" style={{ height: 340, borderRadius: 24 }} />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div className="skeleton" style={{ height: 280, borderRadius: 24 }} />
        <div className="skeleton" style={{ height: 280, borderRadius: 24 }} />
      </div>
    </div>
  )
}

export default function App() {
  const { data, loading, error, search } = useWeather()
  const [hasSearched, setHasSearched] = useState(false)

  const handleSearch = (city) => {
    setHasSearched(true)
    search(city)
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--sky)', position: 'relative', overflow: 'hidden' }}>
      {/* Background atmosphere */}
      <div style={{
        position: 'fixed',
        inset: 0,
        background: 'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(74,158,255,0.12) 0%, transparent 60%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'fixed',
        bottom: 0,
        left: '20%',
        width: '60%',
        height: '40%',
        background: 'radial-gradient(ellipse, rgba(74,158,255,0.04) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ position: 'relative', maxWidth: 860, margin: '0 auto', padding: '40px 20px 60px' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <h1 style={{
            fontFamily: 'DM Serif Display, serif',
            fontSize: 'clamp(32px, 5vw, 52px)',
            fontWeight: 400,
            letterSpacing: '-0.03em',
            color: 'var(--text)',
            lineHeight: 1,
            marginBottom: 8,
          }}>
            Weather
            <span style={{ color: 'var(--blue-accent)', fontStyle: 'italic' }}> Dashboard</span>
          </h1>
          <p style={{ color: 'var(--text-faint)', fontSize: 14 }}>
            Tiempo real · Pronóstico 5 días · API OpenWeatherMap
          </p>
        </div>

        {/* Search */}
        <div style={{ marginBottom: 36 }}>
          <SearchBar onSearch={handleSearch} loading={loading} />
        </div>

        {/* Content */}
        {loading && <LoadingSkeleton />}

        {!loading && error && <ErrorState message={error} />}

        {!loading && !error && !data && <EmptyState />}

        {!loading && !error && data && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <CurrentWeather data={data} />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
              <Forecast daily={data.daily} />
              <WindCard wind={data.wind} windDeg={data.windDeg} humidity={data.humidity} />
            </div>
          </div>
        )}

        {/* Footer */}
        <div style={{ textAlign: 'center', marginTop: 48, color: 'var(--text-faint)', fontSize: 12 }}>
          Datos de{' '}
          <a href="https://openweathermap.org" target="_blank" rel="noreferrer" style={{ color: 'var(--blue-accent)', textDecoration: 'none' }}>
            OpenWeatherMap
          </a>
          {' '}· Construido con React · Vite
        </div>
      </div>
    </div>
  )
}
