import avatar from '../assets/avatar.png'

const techStack = ['React', 'Tailwind', 'Node.js', 'Express', 'MySQL']

export default function Home({ setPage }) {
  return (
    <div className="section-page" style={{
      background: 'linear-gradient(135deg, #e0f2fe 0%, #f0f9ff 60%, #bae6fd 100%)',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Decorative blobs */}
      <div style={{
        position: 'absolute', right: -100, top: -100,
        width: 500, height: 500, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(14,165,233,0.12), transparent)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', left: -80, bottom: -80,
        width: 350, height: 350, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(56,189,248,0.1), transparent)',
        pointerEvents: 'none',
      }} />

      {/* Hero grid */}
      <div className="hero-grid" style={{
        display: 'flex', alignItems: 'center',
        gap: 48, maxWidth: 900,
        position: 'relative', zIndex: 1,
      }}>
        {/* Left: Text */}
        <div className="hero-text" style={{ flex: 1, minWidth: 0 }}>
          <p style={{
            color: '#0ea5e9', fontWeight: 600, fontSize: 12,
            letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 10,
          }}>
            Welcome to my portfolio
          </p>

          <h1 style={{ fontSize: 42, fontWeight: 800, color: '#1e293b', lineHeight: 1.15, marginBottom: 6 }}>
            Hello, I am<br />
            <span style={{ color: '#0ea5e9' }}>Doni Tri Surahman</span>
          </h1>

          <p style={{ color: '#64748b', fontWeight: 500, fontSize: 15, marginBottom: 10 }}>
            Full Stack Web Developer 
          </p>
          <p style={{ color: '#94a3b8', fontSize: 14, lineHeight: 1.75, marginBottom: 28, maxWidth: 420 }}>
            Saya seorang yang hobi coding dengan ai atau bisa disebut vibe coding,
            sekarang saya masih fresh graduate,tapi saya berusaha mencari pekerjaan disamping itu saya juga terus belajar skill baru.
          </p>

          {/* Buttons */}
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 32 }}>
            <button className="btn-primary" onClick={() => setPage('projects')}>Lihat Projects →</button>
          </div>

          {/* Tech stack badges */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 32 }}>
            {techStack.map(tech => (
              <span key={tech} style={{
                padding: '4px 14px', borderRadius: 9999,
                background: 'rgba(14,165,233,0.1)',
                color: '#0284c7', fontSize: 12, fontWeight: 600,
                border: '1px solid rgba(14,165,233,0.2)',
              }}>{tech}</span>
            ))}
          </div>

          {/* Stats */}
          <div className="stats-row" style={{ display: 'flex', gap: 40 }}>
            {[
              { num: '3+', label: 'Projects Selesai' }
            ].map(({ num, label }) => (
              <div key={label}>
                <div style={{ fontSize: 28, fontWeight: 800, color: '#0ea5e9', lineHeight: 1 }}>{num}</div>
                <div style={{ color: '#94a3b8', fontSize: 12, marginTop: 2 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Avatar */}
        <div style={{ position: 'relative', flexShrink: 0 }}>
          <div className="hero-avatar" style={{
            width: 280, height: 320, borderRadius: 24,
            overflow: 'hidden',
            background: 'linear-gradient(135deg, #0ea5e9, #0369a1)',
            boxShadow: '0 20px 60px rgba(14,165,233,0.3)',
          }}>
            <img src={avatar} alt="Hero"
                 style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />
          </div>
          {/* Badge available */}
          <div style={{
            position: 'absolute', bottom: -14, left: -20,
            background: 'white', borderRadius: 14,
            padding: '8px 16px', boxShadow: '0 4px 20px rgba(0,0,0,0.12)',
          }}>
            <div style={{ fontSize: 10, color: '#94a3b8', marginBottom: 2 }}>Status</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#0ea5e9', display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e', display: 'inline-block', animation: 'pulse 2s infinite' }} />
              Nganggur
            </div>
          </div>
          {/* Badge experience */}
         
        </div>
      </div>
    </div>
  )
}