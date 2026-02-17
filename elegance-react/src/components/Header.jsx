import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const location = useLocation();

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <div className="logo-icon">📦</div>
          <span>Élégance</span>
        </Link>
        
        <nav className="nav">
          <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
            Accueil
          </Link>
          <Link to="/presentation" className={location.pathname === '/presentation' ? 'active' : ''}>
            Présentation
          </Link>
          <Link to="/services" className={location.pathname === '/services' ? 'active' : ''}>
            Services
          </Link>
          <Link to="/contact" className={location.pathname === '/contact' ? 'active' : ''}>
            Contact
          </Link>
        </nav>

        <div className="auth-buttons">
          <Link to="/connexion" className="btn btn-outline">
            Connexion
          </Link>
          <Link to="/inscription" className="btn btn-primary">
            Inscription
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
