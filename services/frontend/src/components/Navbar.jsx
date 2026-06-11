import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav style={{
      background: '#1e293b',
      padding: '1rem 2rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      borderBottom: '1px solid #334155'
    }}>
      <Link to="/" style={{ fontSize: '1.25rem', fontWeight: '700', color: '#38bdf8' }}>
        urlshort
      </Link>
      <div style={{ display: 'flex', gap: '1.5rem' }}>
        <Link to="/">Home</Link>
        <Link to="/stats">Stats</Link>
      </div>
    </nav>
  )
}

export default Navbar