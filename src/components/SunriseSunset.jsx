export default function SunriseSunset({ daily }) {
  const sunrise = new Date(daily.sunrise[0])
  const sunset = new Date(daily.sunset[0])
  const now = new Date()

  const totalMinutes = (sunset - sunrise) / 60000
  const elapsedMinutes = Math.max(0, Math.min(totalMinutes, (now - sunrise) / 60000))
  const progress = totalMinutes > 0 ? (elapsedMinutes / totalMinutes) * 100 : 0

  const fmt = (d) => `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`
  const hoursOfLight = Math.floor(totalMinutes / 60)
  const minsOfLight = Math.floor(totalMinutes % 60)

  // Arc path
  const W = 280, H = 110
  const cx = W / 2, cy = H + 10
  const r = H + 20
  const angle = (progress / 100) * Math.PI
  const sunX = cx - r * Math.cos(angle)
  const sunY = cy - r * Math.sin(angle)

  return (
    <div className="card fade-up-4" style={{ padding: '20px 24px' }}>
      <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 16 }}>
        Amanecer · Atardecer
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block', overflow: 'visible' }}>
        {/* Arc track */}
        <path
          d={`M 10 ${H} A ${r-20} ${r-20} 0 0 1 ${W-10} ${H}`}
          fill="none"
          stroke="var(--dim)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Arc progress */}
        <path
          d={`M 10 ${H} A ${r-20} ${r-20} 0 0 1 ${W-10} ${H}`}
          fill="none"
          stroke="url(#sunGrad)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={`${progress * 4.2} 420`}
        />
        <defs>
          <linearGradient id="sunGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ff7043" />
            <stop offset="100%" stopColor="#ffca28" />
          </linearGradient>
        </defs>
        {/* Sun dot */}
        {progress > 0 && progress < 100 && (
          <>
            <circle cx={10 + (progress / 100) * (W - 20)} cy={H - Math.sin((progress / 100) * Math.PI) * (H - 10)} r="8" fill="#ffca28" opacity="0.3" />
            <circle cx={10 + (progress / 100) * (W - 20)} cy={H - Math.sin((progress / 100) * Math.PI) * (H - 10)} r="5" fill="#ffca28" />
          </>
        )}
        {/* Labels */}
        <text x="10" y={H - 8} fill="var(--muted)" fontSize="10" textAnchor="middle">🌅</text>
        <text x={W - 10} y={H - 8} fill="var(--muted)" fontSize="10" textAnchor="middle">🌇</text>
      </svg>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12 }}>
        <div>
          <div style={{ fontSize: 11, color: 'var(--muted)' }}>Amanecer</div>
          <div style={{ fontSize: 20, fontFamily: 'Bebas Neue', letterSpacing: '0.05em', color: '#ff7043' }}>{fmt(sunrise)}</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 11, color: 'var(--muted)' }}>Luz del día</div>
          <div style={{ fontSize: 13, fontWeight: 500, marginTop: 4 }}>{hoursOfLight}h {minsOfLight}m</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 11, color: 'var(--muted)' }}>Atardecer</div>
          <div style={{ fontSize: 20, fontFamily: 'Bebas Neue', letterSpacing: '0.05em', color: '#ffca28' }}>{fmt(sunset)}</div>
        </div>
      </div>
    </div>
  )
}
