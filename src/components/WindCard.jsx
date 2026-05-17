import { getWindDirection } from '../utils/weather'

export default function WindCard({ wind, windDeg, humidity }) {
  const direction = getWindDirection(windDeg)
  const arrowStyle = {
    transform: `rotate(${windDeg}deg)`,
    transition: 'transform 1s ease',
  }

  return (
    <div className="fade-up-3" style={{
      background: 'linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.03) 100%)',
      border: '1px solid rgba(255,255,255,0.08)',
      borderRadius: 24,
      padding: '28px 32px',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 24,
    }}>
      {/* Wind compass */}
      <div style={{ textAlign: 'center' }}>
        <h3 style={{ fontSize: 11, color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 16 }}>Viento</h3>
        <div style={{ position: 'relative', width: 100, height: 100, margin: '0 auto' }}>
          {/* Compass circle */}
          <svg viewBox="0 0 100 100" style={{ position: 'absolute', inset: 0 }}>
            <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="2" />
            <circle cx="50" cy="50" r="38" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" strokeDasharray="4 4" />
            {['N','E','S','O'].map((d, i) => {
              const angle = i * 90
              const rad = (angle - 90) * Math.PI / 180
              const x = 50 + 40 * Math.cos(rad)
              const y = 50 + 40 * Math.sin(rad)
              return <text key={d} x={x} y={y} textAnchor="middle" dominantBaseline="middle" fill="rgba(255,255,255,0.2)" fontSize="8" fontFamily="DM Sans">{d}</text>
            })}
            {/* Arrow */}
            <g style={arrowStyle} transform-origin="50 50">
              <line x1="50" y1="50" x2="50" y2="16" stroke="var(--blue-accent)" strokeWidth="2.5" strokeLinecap="round" />
              <polygon points="50,10 46,20 54,20" fill="var(--blue-accent)" />
              <circle cx="50" cy="50" r="4" fill="var(--sky-mid)" stroke="var(--blue-accent)" strokeWidth="2" />
            </g>
          </svg>
        </div>
        <p style={{ marginTop: 12 }}>
          <span style={{ fontSize: 24, fontWeight: 600, color: 'var(--blue-accent)' }}>{wind}</span>
          <span style={{ fontSize: 12, color: 'var(--text-faint)', marginLeft: 4 }}>km/h</span>
        </p>
        <p style={{ fontSize: 13, color: 'var(--text-dim)' }}>{direction}</p>
      </div>

      {/* Humidity */}
      <div style={{ textAlign: 'center' }}>
        <h3 style={{ fontSize: 11, color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 16 }}>Humedad</h3>
        <div style={{ position: 'relative', width: 100, height: 100, margin: '0 auto' }}>
          <svg viewBox="0 0 100 100" style={{ position: 'absolute', inset: 0 }}>
            <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
            <circle
              cx="50" cy="50" r="40"
              fill="none"
              stroke="var(--blue-accent)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 40 * humidity / 100} ${2 * Math.PI * 40}`}
              transform="rotate(-90 50 50)"
              style={{ transition: 'stroke-dasharray 1s ease' }}
            />
            <text x="50" y="46" textAnchor="middle" dominantBaseline="middle" fill="var(--text)" fontSize="18" fontWeight="600" fontFamily="DM Sans">{humidity}%</text>
            <text x="50" y="62" textAnchor="middle" dominantBaseline="middle" fill="rgba(255,255,255,0.3)" fontSize="8" fontFamily="DM Sans">HUMEDAD</text>
          </svg>
        </div>
        <div style={{ marginTop: 12 }}>
          <p style={{ fontSize: 12, color: 'var(--text-dim)' }}>
            {humidity < 30 ? 'Ambiente seco' : humidity < 60 ? 'Confort óptimo' : 'Ambiente húmedo'}
          </p>
        </div>
      </div>
    </div>
  )
}
