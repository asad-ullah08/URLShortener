import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div style={{ textAlign: 'center', marginTop: '6rem' }}>
      <h1 style={{ fontSize: '4rem', fontWeight: '700', color: '#38bdf8' }}>404</h1>
      <p style={{ color: '#94a3b8', marginBottom: '2rem' }}>This short URL doesn't exist.</p>
      <Link to="/" style={{ background: '#38bdf8', color: '#0f172a', padding: '0.75rem 1.5rem', borderRadius: '8px', fontWeight: '700' }}>
        Go home
      </Link>
    </div>
  )
}

export default NotFound