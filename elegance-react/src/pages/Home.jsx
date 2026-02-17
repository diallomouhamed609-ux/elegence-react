import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const products = [
    { id: 1, name: 'Sac Parisien', price: '249€', rating: '⭐⭐⭐⭐⭐', icon: '👜' },
    { id: 2, name: 'Montre Classique', price: '389€', rating: '⭐⭐⭐⭐⭐', icon: '⌚' },
    { id: 3, name: 'Portefeuille Luxe', price: '129€', rating: '⭐⭐⭐⭐⭐', icon: '👛' },
    { id: 4, name: 'Parfum Élégance', price: '95€', rating: '⭐⭐⭐⭐⭐', icon: '🧴' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <h1>L'Art de l'Élégance</h1>
        <p>
          Découvrez notre collection exclusive d'accessoires de luxe, 
          soigneusement sélectionnés pour les amateurs de style.
        </p>
        <div className="hero-buttons">
          <Link to="/services" className="btn btn-primary btn-large">
            Découvrir →
          </Link>
          <button className="btn btn-secondary btn-large">
            En savoir plus
          </button>
        </div>
      </section>

      {/* Products Section */}
      <section className="products-section">
        <h2 className="section-title">Nos Produits Phares</h2>
        <p className="section-subtitle">
          Une sélection raffinée pour un style incomparable
        </p>

        <div className="products-grid">
          {products.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image">{product.icon}</div>
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <div className="product-rating">{product.rating}</div>
                <div className="product-footer">
                  <span className="product-price">{product.price}</span>
                  <button className="btn-add-cart">🛒</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section">
        <h2>Rejoignez notre communauté</h2>
        <p>
          Inscrivez-vous pour recevoir nos offres exclusives et découvrir 
          nos nouvelles collections.
        </p>
        <button className="btn btn-primary btn-large">
          S'inscrire maintenant
        </button>
      </section>
    </div>
  );
};

export default Home;
