import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>
            <span className="logo-icon">📦</span>
            Élégance
          </h3>
          <p>
            Votre destination pour des produits de luxe soigneusement sélectionnés. 
            Qualité et élégance depuis 2024.
          </p>
        </div>

        <div className="footer-section">
          <h3>Navigation</h3>
          <ul className="footer-links">
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/presentation">Présentation</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact</h3>
          <div className="footer-contact-item">
            <span>✉️</span>
            <span>contact@elegance.fr</span>
          </div>
          <div className="footer-contact-item">
            <span>📞</span>
            <span>+33 1 23 45 67 89</span>
          </div>
          <div className="footer-contact-item">
            <span>📍</span>
            <span>Paris, France</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © 2024 Élégance. Tous droits réservés.
      </div>
    </footer>
  );
};

export default Footer;
