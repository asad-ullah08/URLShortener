import { useState } from 'react'
import axios from 'axios'

function Stats() {
  const [shortCode, setShortCode] = useState('')
  const [stats, setStats] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleLookup = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setStats(null)

    try {
      const res = await axios.get(`/api/stats/${shortCode}`)
      setStats(res.data)
    } catch (err) {
      setError('Short code not found.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: '600px', margin: '4rem auto', padding: '0 1rem' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '0.5rem' }}>
        URL Stats
      </h1>
      <p style={{ color: '#94a3b8', marginBottom: '2rem' }}>
        Enter a short code to see how many times it was clicked.
      </p>

      <form onSubmit={handleLookup} style={{ display: 'flex', gap: '0.75rem' }}>
        <input
          type="text"
          placeholder="e.g. abc123"
          value={shortCode}
          onChange={(e) => setShortCode(e.target.value)}
          required
          style={{
            flex: 1,
            padding: '0.75rem 1rem',
            borderRadius: '8px',
            border: '1px solid #334155',
            background: '#1e293b',
            color: '#f1f5f9',
            fontSize: '1rem',
            outline: 'none'
          }}
        />
        <button
          type="submit"
          disabled={loading}
          style={{
            padding: '0.75rem 1.5rem',
            borderRadius: '8px',
            border: 'none',
            background: '#38bdf8',
            color: '#0f172a',
            fontWeight: '700',
            cursor: 'pointer'
          }}
        >
          {loading ? '...' : 'Look up'}
        </button>
      </form>

      {error && (
        <div style={{ marginTop: '1.5rem', color: '#f87171', background: '#1e293b', padding: '1rem', borderRadius: '8px' }}>
          {error}
        </div>
      )}

      {stats && (
        <div style={{ marginTop: '1.5rem', background: '#1e293b', padding: '1.5rem', borderRadius: '8px', border: '1px solid #334155' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div style={{ background: '#0f172a', padding: '1rem', borderRadius: '8px' }}>
              <p style={{ color: '#94a3b8', fontSize: '0.8rem', marginBottom: '0.25rem' }}>Short code</p>
              <p style={{ fontWeight: '700', fontSize: '1.25rem' }}>{stats.shortCode}</p>
            </div>
            <div style={{ background: '#0f172a', padding: '1rem', borderRadius: '8px' }}>
              <p style={{ color: '#94a3b8', fontSize: '0.8rem', marginBottom: '0.25rem' }}>Total clicks</p>
              <p style={{ fontWeight: '700', fontSize: '1.25rem' }}>{stats.clicks}</p>
            </div>
          </div>
          <div style={{ marginTop: '1rem', background: '#0f172a', padding: '1rem', borderRadius: '8px' }}>
            <p style={{ color: '#94a3b8', fontSize: '0.8rem', marginBottom: '0.25rem' }}>Original URL</p>
            <a href={stats.longUrl} target="_blank" rel="noreferrer" style={{ wordBreak: 'break-all' }}>
              {stats.longUrl}
            </a>
          </div>
        </div>
      )}
    </div>
  )
}

export default Stats