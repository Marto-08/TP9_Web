import { NavLink } from 'react-router-dom'

function Header({ favoritesCount }) {
  return (
    <header className="app-header">
      <div className="brand-wrap">
        <span className="brand-mark">⚡</span>
        <h1>Pokedex</h1>
      </div>

      <nav className="main-nav" aria-label="Navegación principal">
        <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Inicio
        </NavLink>
        <NavLink
          to="/favoritos"
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
        >
          Favoritos ({favoritesCount})
        </NavLink>
      </nav>
    </header>
  )
}

export default Header
