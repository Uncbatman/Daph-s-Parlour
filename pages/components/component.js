import Link from 'next/link'

export default function Layout({ children }) {
  return (
    <>
      <nav style={{
        background: '#fff',
        borderBottom: '1px solid #eee',
        padding: '15px 30px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontFamily: 'Poppins, sans-serif'
      }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#d63384' }}>
          Daph's Parlour
        </h1>
        <div style={{ display: 'flex', gap: '20px' }}>
          <Link href="/" style={{ color: '#333', textDecoration: 'none' }}>Home</Link>
          <Link href="/gallery" style={{ color: '#333', textDecoration: 'none' }}>Gallery</Link>
          <Link href="/admin" style={{ color: '#333', textDecoration: 'none' }}>Admin</Link>
        </div>
      </nav>
      <main>{children}</main>
    </>
  )
}
