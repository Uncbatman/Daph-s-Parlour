import Link from 'next/link'

export default function Layout({ children }) {
  return (
    <div style={{
      backgroundColor: '#1c1c1e',
      color: '#e5e5e5',
      fontFamily: "'Segoe UI', 'Roboto', sans-serif",
      minHeight: '100vh',
    }}>
      {/* Navigation */}
      <nav style={{
        backgroundColor: '#2c2c2e',
        padding: '20px',
        textAlign: 'center',
        borderBottom: '1px solid #444'
      }}>
        <Link href="/" style={{ margin: '0 15px', color: '#fff', textDecoration: 'none', fontWeight: 'bold' }}>Home</Link>
        <Link href="/gallery" style={{ margin: '0 15px', color: '#fff', textDecoration: 'none', fontWeight: 'bold' }}>Gallery</Link>
      </nav>

      {/* Page Content */}
      <div style={{ maxWidth: '1200px', margin: 'auto', padding: '30px 20px' }}>
        {children}
      </div>
    </div>
  )
}
