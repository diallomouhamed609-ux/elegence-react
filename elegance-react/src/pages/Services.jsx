import React from 'react';

const Services = () => {
  const services = [
    {
      icon: '🚚',
      title: 'Livraison Express',
      description: 'Livraison gratuite en 24-48h pour toutes vos commandes en France métropolitaine.',
    },
    {
      icon: '🛡️',
      title: 'Garantie Authenticité',
      description: 'Tous nos produits sont certifiés authentiques avec garantie de 2 ans.',
    },
    {
      icon: '🔄',
      title: 'Retours Gratuits',
      description: 'Retournez vos articles sous 30 jours sans frais supplémentaires.',
    },
    {
      icon: '🎧',
      title: 'Service Client 24/7',
      description: 'Notre équipe est disponible à tout moment pour répondre à vos questions.',
    },
    {
      icon: '🎁',
      title: 'Emballage Cadeau',
      description: 'Offrez vos achats dans un écrin luxueux, disponible gratuitement.',
    },
    {
      icon: '💳',
      title: 'Paiement Sécurisé',
      description: 'Vos transactions sont 100% sécurisées avec cryptage SSL.',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <h1>Nos Services</h1>
        <p>
          Nous mettons tout en œuvre pour vous garantir une expérience d'achat 
          exceptionnelle.
        </p>
      </section>

      {/* Services Grid */}
      <div className="services-grid">
        {services.map((service, index) => (
          <div key={index} className="service-card">
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
