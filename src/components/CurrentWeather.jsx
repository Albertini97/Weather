import { iconUrl, formatTime, getTempColor } from '../utils/weather'

export default function CurrentWeather({ data }) {
  const tempColor = getTempColor(data.temp)

  return (
    <div className="fade-up" style={{
      background: 'linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.03) 100%)',
      border: '1px solid rgba(255,255,255,0.08)',
      borderRadius: 24,
      padding: '32px 36px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background glow */}
      <div style={{
        position: 'absolute',
        top: -60,
        right: -60,
        width: 220,
        height: 220,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${tempColor}18 0%, transparent 70%)`,
        pointerEvents: 'none',
      }} />

      {/* City */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{
          fontFamily: 'DM Serif Display, serif',
          fontSize: 'clamp(28px, 4vw, 42px)',
          fontWeight: 400,
          letterSpacing: '-0.02em',
          lineHeight: 1.1,
          color: 'var(--text)',
        }}>
          {data.city}
          {data.state ? `, ${data.state}` : ''}
        </h1>
        <p style={{ color: 'var(--text-dim)', fontSize: 14, marginTop: 4 }}>
          {data.country} · {new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}
        </p>
      </div>

      {/* Main temp + icon */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
        <div className="float">
          <img src={iconUrl(data.icon)} alt={data.description} style={{ width: 90, height: 90, filter: 'drop-shadow(0 8px 24px rgba(0,0,0,0.4))' }} />
        </div>
        <div>
          <div style={{
            fontFamily: 'DM Serif Display, serif',
            fontSize: 'clamp(64px, 8vw, 96px)',
            fontWeight: 400,
            lineHeight: 1,
            color: tempColor,
            textShadow: `0 0 40px ${tempColor}40`,
            letterSpacing: '-0.03em',
          }}>
            {data.temp}°
          </div>
          <p style={{ color: 'var(--text-dim)', fontSize: 15, textTransform: 'capitalize', marginTop: 4 }}>
            {data.description}
          </p>
          <p style={{ color: 'var(--text-faint)', fontSize: 13, marginTop: 2 }}>
            Sensación {data.feelsLike}° · {data.tempMin}° / {data.tempMax}°
          </p>
        </div>
      </div>

      {/* Stats row */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
        gap: 12,
        marginTop: 8,
        paddingTop: 24,
        borderTop: '1px solid rgba(255,255,255,0.06)',
      }}>
        {[
          { icon: '💧', label: 'Humedad', value: `${data.humidity}%` },
          { icon: '💨', label: 'Viento', value: `${data.wind} km/h` },
          { icon: '👁️', label: 'Visibilidad', value: data.visibility ? `${data.visibility} km` : 'N/A' },
          { icon: '🔵', label: 'Presión', value: `${data.pressure} hPa` },
          { icon: '🌅', label: 'Amanecer', value: formatTime(data.sunrise) },
          { icon: '🌇', label: 'Atardecer', value: formatTime(data.sunset) },
        ].map(({ icon, label, value }) => (
          <div key={label} style={{
            background: 'rgba(255,255,255,0.03)',
            borderRadius: 12,
            padding: '12px 14px',
            border: '1px solid rgba(255,255,255,0.04)',
          }}>
            <p style={{ fontSize: 18, marginBottom: 4 }}>{icon}</p>
            <p style={{ fontSize: 11, color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 500 }}>{label}</p>
            <p style={{ fontSize: 15, fontWeight: 500, color: 'var(--text)', marginTop: 2 }}>{value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
