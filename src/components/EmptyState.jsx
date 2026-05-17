export default function EmptyState() {
  return (
    <div className="fade-up" style={{ textAlign: 'center', padding: '80px 24px' }}>
      <div style={{ fontSize: 64, marginBottom: 20 }}>🌍</div>
      <h2 style={{
        fontFamily: 'DM Serif Display, serif',
        fontSize: 28,
        fontWeight: 400,
        color: 'var(--text)',
        marginBottom: 10,
        letterSpacing: '-0.02em',
      }}>
        ¿Qué tiempo hace hoy?
      </h2>
      <p style={{ color: 'var(--text-dim)', fontSize: 15, maxWidth: 360, margin: '0 auto' }}>
        Busca cualquier ciudad del mundo para ver el tiempo actual y el pronóstico de los próximos 5 días.
      </p>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center', marginTop: 28 }}>
        {['🌞 Madrid', '🌧️ Londres', '❄️ Moscú', '🌴 Miami', '🗼 París'].map(city => (
          <span key={city} style={{
            padding: '6px 14px',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 20,
            fontSize: 13,
            color: 'var(--text-dim)',
          }}>
            {city}
          </span>
        ))}
      </div>
    </div>
  )
}
