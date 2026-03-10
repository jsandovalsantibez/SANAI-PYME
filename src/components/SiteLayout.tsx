import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'

export function SiteLayout() {
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '')
      window.requestAnimationFrame(() => {
        const element = document.getElementById(id)
        element?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
      return
    }

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname, location.hash])

  const currentYear = new Date().getFullYear()

  return (
    <>
      <div className="visual-orb orb-one" aria-hidden="true" />
      <div className="visual-orb orb-two" aria-hidden="true" />
      <div className="visual-orb orb-three" aria-hidden="true" />

      <div className="petal-field" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>

      <header className="site-header">
        <div className="container nav-shell">
          <NavLink className="brand" to="/" onClick={closeMenu}>
            <span className="brand-mark">FC</span>
            <span>
              <strong>Floreria Cascada</strong>
              <small>Detalles con vida</small>
            </span>
          </NavLink>

          <button
            className="menu-toggle"
            type="button"
            aria-label="Abrir menu"
            aria-controls="main-menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav id="main-menu" className={`main-nav${menuOpen ? ' open' : ''}`}>
            <NavLink to="/" end onClick={closeMenu}>
              Inicio
            </NavLink>
            <Link to="/#colecciones" onClick={closeMenu}>
              Colecciones
            </Link>
            <Link to="/#experiencia" onClick={closeMenu}>
              Experiencia
            </Link>
            <NavLink to="/contacto" onClick={closeMenu}>
              Contacto
            </NavLink>
            <NavLink className="btn btn-sm" to="/contacto" onClick={closeMenu}>
              Cotizar ahora
            </NavLink>
          </nav>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container footer-shell">
          <p>
            <strong>Floreria Cascada</strong> | San Miguel, Santiago | Lun a Sab 09:00 - 20:00
          </p>
          <NavLink to="/contacto">Hablar con asesor</NavLink>
        </div>
        <small className="copy">(c) {currentYear} Floreria Cascada. MVP template para pyme.</small>
      </footer>
    </>
  )
}
