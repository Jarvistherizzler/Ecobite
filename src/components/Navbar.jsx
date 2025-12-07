import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';
import Logo from './Logo';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="container">
        <div className="nav-content">
          <Link to="/" className="logo">
            <div className="logo-icon">
              <Logo width={45} height={45} />
            </div>
            <span className="logo-text">EcoBite</span>
          </Link>

          <ul className="nav-links">
            <li>
              <Link
                to="/"
                className={location.pathname === '/' ? 'active' : ''}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className={location.pathname === '/about' ? 'active' : ''}
              >
                About
              </Link>
            </li>
            <li>
              <Link
                to="/product"
                className={location.pathname === '/product' ? 'active' : ''}
              >
                Product
              </Link>
            </li>
            <li>
              <Link
                to="/faq"
                className={location.pathname === '/faq' ? 'active' : ''}
              >
                FAQ
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className={location.pathname === '/contact' ? 'active' : ''}
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
