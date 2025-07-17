import data from '../data.json'
import Layout from '../components/Layout'

export default function Home() {
  return (
    <Layout>
      {/* Sticky Navigation */}
      <nav style={{
        position: 'sticky',
        top: 0,
        backgroundColor: '#1c1c1e',
        zIndex: 1000,
        padding: '10px 20px',
        borderBottom: '1px solid #333',
        display: 'flex',
        gap: '20px',
        justifyContent: 'center'
      }}>
        {['About', 'Services', 'Gallery', 'Contact'].map(section => (
          <a
            key={section}
            href={`#${section.toLowerCase()}`}
            style={{ color: '#fff', textDecoration: 'none', fontWeight: '500' }}
          >
            {section}
          </a>
        ))}
      </nav>

      {/* Hero Image */}
      <img
        src="/banner.jpg"
        alt="Salon Banner"
        style={{
          width: '100%',
          borderRadius: '16px',
          marginBottom: '40px',
          maxHeight: '400px',
          objectFit: 'cover',
          boxShadow: '0 6px 20px rgba(0,0,0,0.4)'
        }}
      />

      <h1 style={{ fontSize: '3rem', color: '#fff', fontWeight: '700' }}>{data.name}</h1>
      <h2 style={{ color: '#bbb', fontStyle: 'italic', marginBottom: '30px' }}>{data.tagline}</h2>

      {/* Services */}
      <section id="services">
        <h3 style={{ color: '#d63384', fontSize: '1.5rem' }}>💇‍♀️ Services Offered</h3>
        <ul style={{ lineHeight: 2, color: '#e5e5e5', paddingLeft: 20 }}>
          {data.services.map((service, index) => (
            <li key={index}>• {service}</li>
          ))}
        </ul>
      </section>

      {/* WhatsApp Buttons */}
      <div style={{
        margin: '40px 0',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '15px'
      }}>
        <a href={`https://wa.me/${data.whatsapp}`} target="_blank" style={buttonStyle('#25D366')}>💬 Chat on WhatsApp</a>
        <a href={`https://wa.me/${data.whatsapp}?text=Ningependa%20kufanya%20booking`} target="_blank" style={buttonStyle('#d63384')}>📅 Book Appointment</a>
      </div>

      {/* About Section */}
      <section id="about" style={sectionStyle}>
        <h3 style={{ fontSize: '1.5rem', color: '#d63384' }}>About Us</h3>
        <p>{data.about}</p>
      </section>

      {/* Gallery Section */}
      <section id="gallery" style={{ marginTop: '60px' }}>
        <h3 style={{ fontSize: '1.8rem', marginBottom: '20px', color: '#d63384', fontWeight: '600' }}>Our Work</h3>
        <div style={galleryGrid}>
          {[...Array(6)].map((_, i) => (
            <img
              key={i}
              src={`/style${i + 1}.jpg`}
              alt={`Style ${i + 1}`}
              style={galleryImgStyle}
              onMouseOver={e => e.currentTarget.style.transform = 'scale(1.03)'}
              onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
            />
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section style={sectionStyle}>
        <h3 style={{ fontSize: '1.5rem', color: '#d63384' }}>What Our Clients Say</h3>
        <ul style={{ color: '#e5e5e5' }}>
          <li>“Absolutely loved my braids! ⭐⭐⭐⭐⭐” – Sarah M.</li>
          <li>“Very professional and kind staff.” – Judy W.</li>
        </ul>
      </section>

      {/* Contact/Location */}
      <section id="contact" style={sectionStyle}>
        <h3 style={{ fontSize: '1.5rem', color: '#d63384' }}>Find Us</h3>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12..."
          style={{ border: 0, width: '100%', height: '250px', borderRadius: '12px' }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </section>

      {/* Floating WhatsApp Button */}
      <a href={`https://wa.me/${data.whatsapp}`} target="_blank" style={floatingBtnStyle}>💬</a>

      {/* Footer */}
      <footer style={{ textAlign: 'center', padding: '20px', marginTop: '40px', color: '#777', fontSize: '0.9rem' }}>
        Website created by <strong>UNC BATMAN INC.</strong>
      </footer>
    </Layout>
  )
}

const buttonStyle = (bg) => ({
  flex: '1',
  padding: '14px 28px',
  background: bg,
  color: '#fff',
  borderRadius: '30px',
  fontWeight: 'bold',
  textDecoration: 'none',
  textAlign: 'center',
  fontSize: '1rem',
  minWidth: '180px'
})

const sectionStyle = {
  backgroundColor: '#2a2a2e',
  padding: '30px 20px',
  borderRadius: '12px',
  boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
  lineHeight: '1.7',
  fontSize: '1rem',
  color: '#e5e5e5',
  marginTop: '40px'
}

const galleryGrid = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
  gap: '20px'
}

const galleryImgStyle = {
  width: '100%',
  height: '220px',
  objectFit: 'cover',
  borderRadius: '12px',
  boxShadow: '0 4px 16px rgba(0,0,0,0.5)',
  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  cursor: 'pointer'
}

const floatingBtnStyle = {
  position: 'fixed',
  bottom: '20px',
  right: '20px',
  backgroundColor: '#25D366',
  color: '#fff',
  padding: '14px 18px',
  borderRadius: '50%',
  fontSize: '1.5rem',
  boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
  zIndex: 999,
  textAlign: 'center',
  textDecoration: 'none'
}
