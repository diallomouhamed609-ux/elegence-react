import React from 'react';

const Presentation = () => {
  const stats = [
    { icon: '👥', number: '10K+', label: 'Clients satisfaits' },
    { icon: '🏆', number: '500+', label: 'Produits premium' },
    { icon: '❤️', number: '98%', label: 'Avis positifs' },
    { icon: '📈', number: '15+', label: "Années d'expérience" },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <h1>Notre Histoire</h1>
        <p>
          Depuis plus de 15 ans, nous sélectionnons les plus beaux accessoires pour vous offrir 
          une expérience de shopping unique.
        </p>
      </section>

      {/* About Section */}
      <section className="about-section">
        <div className="about-container">
          <div className="about-content">
            <h2>La passion du beau</h2>
            <p>
              Fondée à Paris, Élégance est née de la conviction que chaque 
              personne mérite d'accéder à des produits de qualité exceptionnelle. 
              Notre équipe parcourt le monde pour dénicher les pièces les plus raffinées.
            </p>
            <p>
              Nous collaborons avec des artisans renommés pour créer des 
              collections qui allient tradition et modernité, offrant à nos 
              clients des pièces uniques et intemporelles.
            </p>
          </div>
          <div className="about-image">
            🏢
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-item">
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Presentation;
