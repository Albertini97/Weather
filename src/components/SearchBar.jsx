import { useState } from 'react'

const SUGGESTIONS = ['Madrid', 'Barcelona', 'Zaragoza', 'Londres', 'París', 'Nueva York', 'Tokio', 'Dubai']

export default function SearchBar({ onSearch, loading }) {
  const [query, setQuery] = useState('')
  const [focused, setFocused] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim()) onSearch(query.trim())
  }

  const handleSuggestion = (city) => {
    setQuery(city)
    onSearch(city)
    setFocused(false)
  }

  return (
    <div style={{ position: 'relative', maxWidth: 560, margin: '0 auto', width: '100%' }}>
      <form onSubmit={handleSubmit}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          background: 'rgba(255,255,255,0.06)',
          border: `1px solid ${focused ? 'rgba(74,158,255,0.5)' : 'rgba(255,255,255,0.1)'}`,
          borderRadius: 16,
          padding: '4px 4px 4px 20px',
          gap: 8,
          transition: 'all 0.2s',
          boxShadow: focused ? '0 0 0 3px rgba(74,158,255,0.1)' : 'none',
        }}>
          <span style={{ fontSize: 18, opacity: 0.5 }}>🔍</span>
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setTimeout(() => setFocused(false), 150)}
            placeholder="Buscar ciudad..."
            style={{
              flex: 1,
              background: 'none',
              border: 'none',
              outline: 'none',
              color: 'var(--text)',
              fontSize: 15,
              fontFamily: 'DM Sans',
            }}
          />
          <button
            type="submit"
            disabled={loading || !query.trim()}
            style={{
              background: loading ? 'rgba(74,158,255,0.3)' : 'var(--blue-accent)',
              color: 'white',
              border: 'none',
              borderRadius: 12,
              padding: '10px 20px',
              fontSize: 14,
              fontWeight: 500,
              transition: 'all 0.2s',
              opacity: !query.trim() ? 0.4 : 1,
              cursor: !query.trim() ? 'not-allowed' : 'pointer',
            }}
          >
            {loading ? '...' : 'Buscar'}
          </button>
        </div>
      </form>

      {/* Suggestions */}
      {focused && !query && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          marginTop: 8,
          background: 'var(--sky-mid)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: 14,
          overflow: 'hidden',
          zIndex: 10,
          boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
        }}>
          <p style={{ padding: '10px 16px 6px', fontSize: 11, color: 'var(--text-faint)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Ciudades populares
          </p>
          {SUGGESTIONS.map(city => (
            <button
              key={city}
              onMouseDown={() => handleSuggestion(city)}
              style={{
                display: 'block',
                width: '100%',
                textAlign: 'left',
                padding: '10px 16px',
                background: 'none',
                border: 'none',
                color: 'var(--text)',
                fontSize: 14,
                cursor: 'pointer',
                transition: 'background 0.15s',
              }}
              onMouseEnter={e => e.target.style.background = 'rgba(255,255,255,0.05)'}
              onMouseLeave={e => e.target.style.background = 'none'}
            >
              📍 {city}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
