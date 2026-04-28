import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import Button from './buttons/Button'

function Navbar({ onToggleTheme, theme }) {
  const [open, setOpen] = useState(false)

  const handleToggle = () => setOpen((prev) => !prev)
  const closeMenu = () => setOpen(false)

  return (
    <nav className="navbar navbar-expand-lg sticky-top site-nav py-3 navbar-dark">
      <div className="container">
        <NavLink className="navbar-brand site-brand" to="/" onClick={closeMenu}>
          Tawsif Ahmed
        </NavLink>
        <button
          className="navbar-toggler nav-toggle"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={handleToggle}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className={`collapse navbar-collapse ${open ? 'show' : ''}`}>
          <ul className="navbar-nav ms-auto nav nav-pills gap-2">
            <li className="nav-item">
              <NavLink className="nav-link" to="/" onClick={closeMenu}>
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/about" onClick={closeMenu}>
                About
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/education" onClick={closeMenu}>
                Education
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/projects" onClick={closeMenu}>
                Projects
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/contact" onClick={closeMenu}>
                Contact
              </NavLink>
            </li>
          </ul>
          <div className="ms-lg-3 mt-3 mt-lg-0 d-flex gap-2">
            <Button variant="outline" onClick={onToggleTheme}>
              {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
