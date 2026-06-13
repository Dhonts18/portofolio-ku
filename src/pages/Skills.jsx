const skillGroups = [
  {
    category: 'Frontend', color: '#0ea5e9', icon: '🎨',
    skills: [
      { name: 'React',        level: 90 },
      { name: 'Tailwind CSS', level: 85 },
      { name: 'JavaScript',   level: 88 },
      { name: 'HTML & CSS',   level: 92 },
    ],
  },
  {
    category: 'Backend', color: '#0369a1', icon: '⚙️',
    skills: [
      { name: 'Node.js',   level: 85 },
      { name: 'Express',   level: 83 },
      { name: 'REST API',  level: 88 },
      { name: 'JWT Auth',  level: 80 },
      { name: 'Middleware', level: 78 },
    ],
  },
  {
    category: 'Database & Tools', color: '#0284c7', icon: '🛠️',
    skills: [
      { name: 'MySQL',     level: 82 },
      { name: 'Git',       level: 85 },
      { name: 'Postman',   level: 90 },
      { name: 'VS Code',   level: 95 },
      { name: 'Gemini,Claude,Chat GBT',   level: 95 },
    ],
  },
  {
    category: 'Analyst', color: '#0284c7', icon: '🔎',
    skills: [
      { name: 'Excell',     level: 82 },
      { name: 'Python',       level: 85 },
    ],
  },
]

const softSkills = [
  { label: 'Problem Solving', icon: '🧩' },
  { label: 'Team Work',       icon: '🤝' },
  { label: 'Communication',   icon: '💬' },
]

export default function Skills() {
  return (
    <div className="section-page" style={{ background: '#f0f9ff' }}>
      <div style={{ maxWidth: 900, width: '100%' }}>
        <p style={{ color: '#0ea5e9', fontWeight: 600, fontSize: 12, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 8 }}>
          What I Know
        </p>
        <h2 className="section-heading" style={{ fontSize: 36, fontWeight: 700, color: '#1e293b', marginBottom: 32 }}>
          Skill <span style={{ color: '#0ea5e9' }}>Saya</span>
        </h2>

        {/* Skill bars */}
        <div className="skills-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20, marginBottom: 40 }}>
          {skillGroups.map(({ category, color, icon, skills }) => (
            <div key={category} className="card">
              <h3 style={{ color, fontWeight: 700, fontSize: 13, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 6 }}>
                <span>{icon}</span> {category}
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {skills.map(({ name, level }) => (
                  <div key={name}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                      <span style={{ fontSize: 13, color: '#475569', fontWeight: 500 }}>{name}</span>
                      <span style={{ fontSize: 12, color: '#94a3b8', fontWeight: 600 }}>{level}%</span>
                    </div>
                    <div style={{ height: 7, background: '#e2e8f0', borderRadius: 9999, overflow: 'hidden' }}>
                      <div style={{
                        height: '100%', width: `${level}%`,
                        background: `linear-gradient(90deg, ${color}, ${color}cc)`,
                        borderRadius: 9999,
                      }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Soft skills */}
        <h3 style={{ fontSize: 20, fontWeight: 700, color: '#1e293b', marginBottom: 16 }}>Soft Skills</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {softSkills.map(({ label, icon }) => (
            <div key={label} style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '10px 18px', borderRadius: 12, background: 'white',
              border: '1px solid rgba(14,165,233,0.15)',
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
              fontSize: 13, fontWeight: 500, color: '#475569',
            }}>
              <span>{icon}</span> {label}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}