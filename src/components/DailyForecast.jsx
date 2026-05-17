import { getWeatherInfo, formatDate } from '../utils/weather.js'

export default function DailyForecast({ daily }) {
  const maxAll = Math.max(...daily.temperature_2m_max)
  const minAll = Math.min(...daily.temperature_2m_min)
  const range = maxAll - minAll || 1

  return (
    <div className="card fade-up-3" style={{ padding: '20px 24px' }}>
      <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 16 }}>
        Próximos 7 días
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {daily.time.map((date, i) => {
          const info = getWeatherInfo(daily.weather_code[i])
          const high = Math.round(daily.temperature_2m_max[i])
          const low = Math.round(daily.temperature_2m_min[i])
          const isToday = i === 0

          // Temp bar positioning
          const barStart = ((daily.temperature_2m_min[i] - minAll) / range) * 100
          const barWidth = ((daily.temperature_2m_max[i] - daily.temperature_2m_min[i]) / range) * 100

          return (
            <div key={date} style={{
              display: 'grid',
              gridTemplateColumns: '100px 32px 1fr 80px',
              alignItems: 'center',
              gap: 12,
              padding: '10px 8px',
              borderRadius: 10,
              background: isToday ? 'rgba(79,195,247,0.05)' : 'transparent',
              transition: 'background 0.15s',
            }}
            onMouseEnter={e => !isToday && (e.currentTarget.style.background = 'rgba(255,255,255,0.02)')}
            onMouseLeave={e => !isToday && (e.currentTarget.style.background = 'transparent')}
            >
              <div style={{ fontSize: 13, color: isToday ? 'var(--accent)' : 'var(--text)', fontWeight: isToday ? 500 : 400 }}>
                {isToday ? 'Hoy' : formatDate(date)}
              </div>
              <div style={{ fontSize: 18, textAlign: 'center' }}>{info.icon}</div>
              {/* Temp range bar */}
              <div style={{ position: 'relative', height: 6, background: 'var(--dim)', borderRadius: 3, overflow: 'hidden' }}>
                <div style={{
                  position: 'absolute',
                  left: `${barStart}%`,
                  width: `${barWidth}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #4fc3f7, #ff7043)',
                  borderRadius: 3,
                  minWidth: 6,
                }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, fontSize: 13 }}>
                <span style={{ color: 'var(--muted)' }}>{low}°</span>
                <span style={{ fontWeight: 500 }}>{high}°</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
