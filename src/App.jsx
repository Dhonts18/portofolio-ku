import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Home from './pages/Home'
import About from './pages/About'
import Skills from './pages/Skills'
import Projects from './pages/Projects'

export default function App() {
  const [activePage, setActivePage] = useState('home')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const renderPage = () => {
    switch (activePage) {
      case 'home':     return <Home setPage={setActivePage} />
      case 'about':    return <About setPage={setActivePage} />
      case 'skills':   return <Skills />
      case 'projects': return <Projects />
      default:         return <Home setPage={setActivePage} />
    }
  }

  const handleSetPage = (page) => {
    setActivePage(page)
    setSidebarOpen(false)
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          style={{
            position: 'fixed', inset: 0,
            background: 'rgba(0,0,0,0.5)',
            zIndex: 40,
          }}
        />
      )}

      {/* Hamburger button - mobile only */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        style={{
          position: 'fixed', top: 16, left: 16, zIndex: 60,
          background: '#0ea5e9', border: 'none', borderRadius: 8,
          padding: '8px 10px', cursor: 'pointer',
          display: 'none',
        }}
        className="hamburger-btn"
      >
        <div style={{ width: 22, height: 2, background: 'white', marginBottom: 5 }} />
        <div style={{ width: 22, height: 2, background: 'white', marginBottom: 5 }} />
        <div style={{ width: 22, height: 2, background: 'white' }} />
      </button>

      <Sidebar
        activePage={activePage}
        setPage={handleSetPage}
        isOpen={sidebarOpen}
      />

      <main
        className="main-content"
        style={{ flex: 1, background: '#f0f9ff' }}
      >
        {renderPage()}
      </main>
    </div>
  )
}