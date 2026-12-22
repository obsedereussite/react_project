import { Link, useLocation } from 'react-router-dom'
import logo from '../../assets/logo.png'
import './Header.scss'

function Header() {
  const location = useLocation()

  return (
    <header className="header">
      <Link to="/" className="header__logo">
        <img src={logo} alt="Kasa" className="header__logo-img" />
      </Link>
      <nav className="header__nav">
        <Link
          to="/"
          className={`header__nav-link ${location.pathname === '/' ? 'header__nav-link--active' : ''}`}
        >
          Accueil
        </Link>
        <Link
          to="/about"
          className={`header__nav-link ${location.pathname === '/about' ? 'header__nav-link--active' : ''}`}
        >
          A Propos
        </Link>
      </nav>
    </header>
  )
}

export default Header
