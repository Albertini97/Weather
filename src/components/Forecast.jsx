import { iconUrl, formatDay, getTempColor } from '../utils/weather'

export default function Forecast({ daily }) {
  return (
    <div className="fade-up-2" style={{
      background: 'linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.03) 100%)',
      border: '1px solid rgba(255,255,255,0.08)',
      borderRadius: 24,
      padding: '28px 32px',
    }}>
      <h2 style={{
        fontFamily: 'DM Serif Display, serif',
        fontSize: 18,
        fontWeight: 400,
        color: 'var(--text-dim)',
        marginBottom: 20,
        letterSpacing: '-0.01em',
      }}>
        Próximos 5 días
      </h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {daily.map((day, i) => {
          const color = getTempColor(day.temp)
          return (
            <div
              key={day.date}
              className={`fade-up-${Math.min(i + 2, 4)}`}
              style={{
                display: 'grid',
                gridTemplateColumns: '80px 48px 1fr 60px',
                alignItems: 'center',
                gap: 12,
                padding: '10px 14px',
                borderRadius: 12,
                transition: 'background 0.2s',
                cursor: 'default',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.04)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <span style={{ fontSize: 14, color: 'var(--text-dim)', fontWeight: 500, textTransform: 'capitalize' }}>
                {formatDay(day.date)}
              </span>
              <img src={iconUrl(day.icon)} alt={day.description} style={{ width: 40, height: 40 }} />
              <div style={{ flex: 1 }}>
                <div style={{
                  height: 4,
                  borderRadius: 4,
                  background: 'rgba(255,255,255,0.06)',
                  position: 'relative',
                  overflow: 'hidden',
                }}>
                  <div style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    height: '100%',
                    width: `${Math.min(100, Math.max(20, ((day.temp + 10) / 50) * 100))}%`,
                    background: `linear-gradient(90deg, ${getTempColor(day.tempMin)}, ${color})`,
                    borderRadius: 4,
                    transition: 'width 0.8s ease',
                  }} />
                </div>
                <p style={{ fontSize: 11, color: 'var(--text-faint)', marginTop: 3, textTransform: 'capitalize' }}>
                  {day.description}
                </p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: 16, fontWeight: 600, color }}>
                  {day.temp}°
                </span>
                <span style={{ fontSize: 12, color: 'var(--text-faint)', marginLeft: 4 }}>
                  {day.tempMin}°
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
