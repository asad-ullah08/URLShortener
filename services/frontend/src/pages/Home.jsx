import { useState } from 'react'
import axios from 'axios'

function Home() {
  const [longUrl, setLongUrl] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const res = await axios.post('/api/shorten', { longUrl })
      setResult(res.data)
    } catch (err) {
      setError('Something went wrong. Is the API running?')
    } finally {
      setLoading(false)
    }
  }

  const shortUrl = result ? `${window.location.origin}/${result.shortCode}` : null

  return (
    <div style={{ maxWidth: '600px', margin: '4rem auto', padding: '0 1rem' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '0.5rem' }}>
        Shorten a URL
      </h1>
      <p style={{ color: '#94a3b8', marginBottom: '2rem' }}>
        Paste a long URL and get a short one instantly.
      </p>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <input
          type="url"
          placeholder="https://example.com/very/long/url"
          value={longUrl}
          onChange={(e) => setLongUrl(e.target.value)}
          required
          style={{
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
            padding: '0.75rem',
            borderRadius: '8px',
            border: 'none',
            background: '#38bdf8',
            color: '#0f172a',
            fontWeight: '700',
            fontSize: '1rem',
            cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.7 : 1
          }}
        >
          {loading ? 'Shortening...' : 'Shorten URL'}
        </button>
      </form>

      {error && (
        <div style={{ marginTop: '1.5rem', color: '#f87171', background: '#1e293b', padding: '1rem', borderRadius: '8px' }}>
          {error}
        </div>
      )}

      {result && (
        <div style={{ marginTop: '1.5rem', background: '#1e293b', padding: '1.5rem', borderRadius: '8px', border: '1px solid #334155' }}>
          <p style={{ color: '#94a3b8', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Your short URL:</p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
            <a href={shortUrl} target="_blank" rel="noreferrer" style={{ fontSize: '1.125rem', fontWeight: '600' }}>
              {shortUrl}
            </a>
            <button
              onClick={() => navigator.clipboard.writeText(shortUrl)}
              style={{
                padding: '0.4rem 0.8rem',
                borderRadius: '6px',
                border: '1px solid #334155',
                background: 'transparent',
                color: '#94a3b8',
                cursor: 'pointer',
                fontSize: '0.8rem'
              }}
            >
              Copy
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Home