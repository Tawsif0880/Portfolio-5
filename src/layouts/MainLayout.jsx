import { useEffect, useState } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'

const THEME_KEY = 'lab5-theme'

function MainLayout() {
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    const saved = localStorage.getItem(THEME_KEY)
    if (saved === 'light' || saved === 'dark') {
      setTheme(saved)
    }
  }, [])

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark'
      localStorage.setItem(THEME_KEY, next)
      return next
    })
  }

  return (
    <div className={`app-shell theme-${theme}`}>
      <div className="page-shell">
        <Navbar onToggleTheme={toggleTheme} theme={theme} />
        <main className="main-content">
          <Outlet />
        </main>
        <footer className="footer">
          <div className="container text-center">
            <p className="mb-0 text-secondary">&copy; 2026 Tawsif Ahmed</p>
          </div>
        </footer>
      </div>
    </div>
  )
}

export default MainLayout
