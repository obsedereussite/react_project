import logo from '../../assets/logo.png'
import './Footer.scss'

function Footer() {
  return (
    <footer className="footer">
      <img src={logo} alt="Kasa_logo" className="footer__logo-img" />
      <p className="footer__copyright">© 2020 Kasa. All rights reserved</p>
    </footer>
  )
}

export default Footer
