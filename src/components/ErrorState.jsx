export default function ErrorState({ message }) {
  return (
    <div className="fade-up" style={{ textAlign: 'center', padding: '60px 24px' }}>
      <div style={{ fontSize: 48, marginBottom: 16 }}>⚠️</div>
      <h3 style={{ fontFamily: 'DM Serif Display', fontSize: 22, fontWeight: 400, color: 'var(--text)', marginBottom: 8 }}>
        Algo salió mal
      </h3>
      <p style={{ color: 'var(--red)', fontSize: 14 }}>{message}</p>
      <p style={{ color: 'var(--text-faint)', fontSize: 13, marginTop: 8 }}>
        Comprueba que la ciudad esté bien escrita e inténtalo de nuevo.
      </p>
    </div>
  )
}
