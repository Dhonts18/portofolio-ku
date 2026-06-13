const projects = [
  {
    title: 'Photobooth',
    desc: 'Aplikasi photobooth dengan fitur filter real-time, pembayaran manual, dan galeri online untuk berbagi hasil foto.',
    tags: ['React', 'Node.js', 'MySQL', 'Express'],
    color: '#0ea5e9', github: 'https://github.com/Dhonts18/toko-photo', demo: '#', emoji: '📷',
  },
  {
    title: 'TokoBerkah',
    desc: 'Sistem kasir digital dengan manajemen stok, Manajemen Orders, Analytics dengan grafik',
    tags: ['React', 'Express', 'MySQL', 'Node.js', 'Tailwind CSS'],
    color: '#0ea5e9', github: 'https://github.com/Dhonts18/TOKOBERKAH', demo: '#', emoji: '🛒',
  },
]

export default function Projects() {
  return (
    <div className="section-page" style={{ background: 'white' }}>
      <div style={{ maxWidth: 900, width: '100%' }}>
        <p style={{ color: '#0ea5e9', fontWeight: 600, fontSize: 12, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 8 }}>
          My Work
        </p>
        <h2 className="section-heading" style={{ fontSize: 36, fontWeight: 700, color: '#1e293b', marginBottom: 8 }}>
          Projects <span style={{ color: '#0ea5e9' }}>Saya</span>
        </h2>
        <p style={{ color: '#94a3b8', fontSize: 14, marginBottom: 32 }}>
          Beberapa project yang telah saya buat.
        </p>

        <div className="projects-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          {projects.map((p) => (
            <div key={p.title} className="card" style={{ position: 'relative', overflow: 'hidden' }}>
              {/* Top accent */}
              <div style={{ height: 5, borderRadius: 9999, background: p.color, marginBottom: 16 }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <span style={{ fontSize: 24 }}>{p.emoji}</span>
                <h3 style={{ fontWeight: 700, fontSize: 16, color: '#1e293b' }}>{p.title}</h3>
              </div>
              <p style={{ color: '#64748b', fontSize: 13, lineHeight: 1.7, marginBottom: 14 }}>{p.desc}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
                {p.tags.map(tag => (
                  <span key={tag} style={{
                    padding: '3px 10px', borderRadius: 9999, fontSize: 11,
                    fontWeight: 600, color: p.color,
                    background: `${p.color}18`,
                    border: `1px solid ${p.color}30`,
                  }}>{tag}</span>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <a href={p.github} style={{
                  padding: '7px 16px', borderRadius: 9999, fontSize: 12, fontWeight: 600,
                  border: '1px solid #e2e8f0', color: '#475569', textDecoration: 'none',
                  transition: 'all 0.2s',
                }}>⭐ GitHub</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}