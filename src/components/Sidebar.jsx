import avatar from '../assets/avatar.png'

const navItems = [
  { id: 'home',     label: 'Home'     },
  { id: 'about',    label: 'About'    },
  { id: 'skills',   label: 'Skills'   },
  { id: 'projects', label: 'Projects' },
]

export default function Sidebar({ activePage, setPage, isOpen }) {
  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      {/* Avatar */}
      <div style={{
        width: 84, height: 84, borderRadius: '50%',
        overflow: 'hidden', border: '4px solid rgba(255,255,255,0.35)',
        marginBottom: 10, boxShadow: '0 4px 20px rgba(0,0,0,0.25)',
        flexShrink: 0,
      }}>
        <img src={avatar} alt="Avatar"
             style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />
      </div>

      <h2 style={{ color: 'white', fontWeight: 700, fontSize: 15, marginBottom: 3, textAlign: 'center', padding: '0 12px' }}>
        Doni Tri Surahman
      </h2>
      <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 11, textAlign: 'center', marginBottom: 28, padding: '0 12px' }}>
        Coding Adalah Hobi
      </p>

      {/* Divider */}
      <div style={{ width: '60%', height: 1, background: 'rgba(255,255,255,0.15)', marginBottom: 16 }} />

      {/* Nav */}
      <nav style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 2 }}>
        {navItems.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => setPage(id)}
            className={`nav-link ${activePage === id ? 'active' : ''}`}
          >
            {label}
          </button>
        ))}
      </nav>

      {/* Sosmed */}
      <div style={{ marginTop: 'auto', display: 'flex', gap: 10, paddingTop: 24 }}>
        {[
          { label: '𝔾', title: 'GitHub',    href: 'https://github.com/Dhonts18' },
          { label: 'in', title: 'LinkedIn',  href: 'https://www.linkedin.com/in/doni-surahman-b15635297/' },
          { label: '📷', title: 'Instagram', href: 'https://www.instagram.com/_dhonts?igsh=MTEwcHd4a3NwYTg3aQ==' },
        ].map(({ label, title, href }) => (
          <a key={title} href={href} target="_blank" rel="noreferrer" title={title}
             style={{
               width: 34, height: 34, borderRadius: '50%',
               background: 'rgba(255,255,255,0.15)',
               display: 'flex', alignItems: 'center', justifyContent: 'center',
               color: 'white', fontSize: 13, textDecoration: 'none',
               transition: 'background 0.2s',
             }}
             onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.3)'}
             onMouseOut={e  => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}>
            {label}
          </a>
        ))}
      </div>
    </aside>
  )
}