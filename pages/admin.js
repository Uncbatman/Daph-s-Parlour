import { useState } from 'react'

export default function Admin() {
  const [password, setPassword] = useState('')
  const [authorized, setAuthorized] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    if (password === 'D.aphParlour') {
      setAuthorized(true)
      setError('')
    } else {
      setError('Incorrect password.')
    }
  }

  if (!authorized) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'sans-serif',
        backgroundColor: '#fffafc',
        padding: '40px'
      }}>
        <h2 style={{ marginBottom: '20px' }}>🔒 Admin Login</h2>
        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Enter password"
            style={{
              padding: '12px',
              borderRadius: '8px',
              border: '1px solid #ccc',
              fontSize: '1rem',
              width: '250px'
            }}
          />
          <button
            type="submit"
            style={{
              padding: '12px',
              backgroundColor: '#d63384',
              color: '#fff',
              fontWeight: 'bold',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
            Login
          </button>
          {error && <p style={{ color: 'red' }}>{error}</p>}
        </form>
      </div>
    )
  }

  // Content after successful login
  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      <h1>Welcome to the Admin Dashboard</h1>
      <p>You are now logged in.</p>
    </div>
  )
}
