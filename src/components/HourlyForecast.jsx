import { getWeatherInfo, formatHour } from '../utils/weather.js'

export default function HourlyForecast({ hourly }) {
  const now = new Date()
  const currentHour = now.getHours()

  // Get next 24 hours from current hour
  const startIdx = hourly.time.findIndex(t => {
    const h = new Date(t)
    return h >= now
  })

  const slice = hourly.time.slice(startIdx, startIdx + 24)
  const temps = hourly.temperature_2m.slice(startIdx, startIdx + 24)
  const codes = hourly.weather_code.slice(startIdx, startIdx + 24)
  const precip = hourly.precipitation_probability.slice(startIdx, startIdx + 24)

  const maxTemp = Math.max(...temps)
  const minTemp = Math.min(...temps)
  const range = maxTemp - minTemp || 1

  return (
    <div className="card fade-up-2" style={{ padding: '20px 24px' }}>
      <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 16 }}>
        Próximas 24 horas
      </div>
      <div style={{ overflowX: 'auto', paddingBottom: 4 }}>
        <div style={{ display: 'flex', gap: 4, minWidth: 'max-content' }}>
          {slice.map((time, i) => {
            const info = getWeatherInfo(codes[i])
            const heightPct = ((temps[i] - minTemp) / range) * 40 + 20
            const isNow = i === 0

            return (
              <div key={time} style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 6,
                padding: '12px 10px',
                borderRadius: 12,
                background: isNow ? 'rgba(79,195,247,0.08)' : 'transparent',
                border: isNow ? '1px solid rgba(79,195,247,0.2)' : '1px solid transparent',
                minWidth: 60,
                transition: 'background 0.2s',
                cursor: 'default',
              }}>
                <div style={{ fontSize: 11, color: isNow ? 'var(--accent)' : 'var(--muted)', fontWeight: isNow ? 600 : 400 }}>
                  {isNow ? 'Ahora' : formatHour(time)}
                </div>
                <div style={{ fontSize: 20 }}>{info.icon}</div>
                {/* Temp bar */}
                <div style={{ height: 48, display: 'flex', alignItems: 'flex-end' }}>
                  <div style={{
                    width: 4,
                    height: `${heightPct}%`,
                    background: `hsl(${200 + (temps[i] / maxTemp) * 60}, 80%, 60%)`,
                    borderRadius: 2,
                    minHeight: 4,
                  }} />
                </div>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{Math.round(temps[i])}°</div>
                {precip[i] > 20 && (
                  <div style={{ fontSize: 10, color: 'var(--accent)', fontWeight: 500 }}>
                    {precip[i]}%
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
