import avatar from '../assets/avatar.png'

const timeline = [
  { year: '2023', title: 'Mulai Belajar Web Dev', desc: 'HTML, CSS, JavaScript dasar.' },
  { year: '2024', title: 'Masuk React & Node.js', desc: 'Membangun project fullstack pertama.' },
  { year: '2025', title: 'Full Stack Developer', desc: 'React + Express + MySQL production apps.' },
]

export default function About({ setPage }) {
  return (
    <div className="section-page" style={{ background: 'white' }}>
      <div style={{ maxWidth: 860, width: '100%' }}>

        <p style={{ color: '#0ea5e9', fontWeight: 600, fontSize: 12, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 8 }}>
          Who I Am
        </p>
        <h2 className="section-heading" style={{ fontSize: 36, fontWeight: 700, color: '#1e293b', marginBottom: 36 }}>
          Tentang <span style={{ color: '#0ea5e9' }}>Saya</span>
        </h2>

        {/* Bio + Photo */}
        <div className="about-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, marginBottom: 48 }}>
          <div>
            <div style={{
              width: '100%', maxWidth: 280, height: 300, borderRadius: 20,
              overflow: 'hidden', margin: '0 auto',
              background: 'linear-gradient(135deg, #0ea5e9, #0369a1)',
              boxShadow: '0 12px 40px rgba(14,165,233,0.25)',
            }}>
              <img src={avatar} alt="About"
                   style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />
            </div>
          </div>

          <div>
            <p style={{ color: '#64748b', lineHeight: 1.85, marginBottom: 14, fontSize: 14 }}>
              Halo! Saya <strong style={{ color: '#0ea5e9' }}>Doni Tri Surahman</strong>, seorang Full Stack
              Web Developer dari Mojokerto, Indonesia. Saya passionate dalam membangun aplikasi web
              yang tidak hanya bekerja dengan baik, tapi juga enak dipandang.
            </p>
           

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
              {[
                { label: 'Nama',     value: 'Doni Tri Surahman' },
                { label: 'Email',    value: 'donisurahman014@email.com' },
                { label: 'Lokasi',   value: 'Mojokerto, Indonesia' },
                { label: 'Status',   value: 'Fresh Graduate' },
                { label: 'Bahasa',   value: 'Indonesia, English' },
              ].map(({ label, value }) => (
                <div key={label} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <span style={{ color: '#0ea5e9', fontWeight: 600, fontSize: 13, width: 64, flexShrink: 0 }}>{label}:</span>
                  <span style={{ color: '#475569', fontSize: 13 }}>{value}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 12 }}>
              <a href="/cv.pdf" className="btn-primary" style={{ fontSize: 13, padding: '10px 22px' }}>
                Download CV ↓
              </a>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <h3 style={{ fontSize: 20, fontWeight: 700, color: '#1e293b', marginBottom: 24 }}>
          Perjalanan Saya 🚀
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {timeline.map(({ year, title, desc }, i) => (
            <div key={year} style={{ display: 'flex', gap: 20, position: 'relative' }}>
              {/* Line */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{
                  width: 40, height: 40, borderRadius: '50%', flexShrink: 0,
                  background: 'linear-gradient(135deg, #0ea5e9, #0284c7)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'white', fontSize: 11, fontWeight: 700, boxShadow: '0 4px 12px rgba(14,165,233,0.35)',
                }}>{year}</div>
                {i < timeline.length - 1 && (
                  <div style={{ width: 2, flex: 1, background: 'linear-gradient(#0ea5e9, #bae6fd)', minHeight: 32 }} />
                )}
              </div>
              <div style={{ paddingBottom: 28, paddingTop: 8 }}>
                <div style={{ fontWeight: 600, color: '#1e293b', fontSize: 15, marginBottom: 4 }}>{title}</div>
                <div style={{ color: '#94a3b8', fontSize: 13 }}>{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}