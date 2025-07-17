import Layout from './components/Layout'

const galleryImages = [
  '/style1.jpg',
  '/style2.jpg',
  '/style3.jpg',
  '/style4.jpg',
  '/style5.jpg',
  '/style6.jpg',
]

export default function Gallery() {
  return (
    <Layout>
      <div style={{ padding: '20px' }}>
        <h1 style={{
          fontSize: '2.2rem',
          color: '#d63384',
          marginBottom: '30px',
          textAlign: 'center'
        }}>
          Our Work – Gallery
        </h1>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '20px'
        }}>
          {galleryImages.map((src, idx) => (
            <img
              key={idx}
              src={src}
              alt={`Salon style ${idx + 1}`}
              style={{
                width: '100%',
                borderRadius: '12px',
                objectFit: 'cover',
                boxShadow: '0 6px 12px rgba(0,0,0,0.1)',
                transition: 'transform 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
            />
          ))}
        </div>
      </div>
    </Layout>
  )
}
