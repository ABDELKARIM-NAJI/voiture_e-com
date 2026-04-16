import { Link } from 'react-router-dom';
import './Home.css';

export default function Home() {
  const featuredCars = [
    {
      id: 1,
      name: 'Ferrari SF90 Stradale',
      price: 8500000,
      image: '/V1.jpg',
      description: 'Hypercar hybride avec des performances exceptionnelles'
    },
    {
      id: 2,
      name: 'Lamborghini Revuelto',
      price: 7200000,
      image: '/V2.jpg',
      description: 'Design futuriste et technologie avancée'
    },
    {
      id: 3,
      name: 'Porsche 911 Turbo',
      price: 4500000,
      image: '/V3.jpg',
      description: 'Performance pure et élégance intemporelle'
    },
    {
      id: 4,
      name: 'McLaren 720S',
      price: 5800000,
      image: '/V4.jpg',
      description: 'Supercar britannique d\'exception'
    }
  ];

  const features = [
    {
      icon: '✨',
      title: 'Qualité Premium',
      description: 'Sélection rigoureuse des meilleures voitures de luxe'
    },
    {
      icon: '🛡️',
      title: 'Garantie Complète',
      description: 'Protection totale et service après-vente exception'
    },
    {
      icon: '🚀',
      title: 'Livraison Rapide',
      description: 'Livraison directe à votre domicile'
    },
    {
      icon: '💼',
      title: 'Financement Flexible',
      description: 'Options de paiement adaptées à votre situation'
    }
  ];

  return (
    <div className="page home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background" style={{ backgroundImage: 'url(/V1.jpg)' }}></div>
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1>Bienvenue chez KEMMOLUXE</h1>
            <p>Découvrez l'univers des voitures de luxe les plus prestigieuses au Maroc</p>
            <div className="accent-line-small"></div>
            <div className="hero-buttons">
              <Link to="/produit" className="btn btn-primary">
                Voir Notre Catalogue
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Nous Contacter
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section features-section">
        <div className="container">
          <h2 className="text-center">Pourquoi Choisir KEMMOLUXE?</h2>
          <div className="accent-line"></div>
          
          <div className="features-grid grid grid-4">
            {features.map((feature) => (
              <div key={feature.title} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h4>{feature.title}</h4>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Cars Section */}
      <section className="section featured-section">
        <div className="container">
          <h2 className="text-center">Nos Véhicules Vedettes</h2>
          <div className="accent-line"></div>
          
          <div className="cars-grid grid grid-4">
            {featuredCars.map((car) => (
              <div key={car.id} className="car-card">
                <div className="car-image">
                  <img src={car.image} alt={car.name} className="car-img" />
                </div>
                <h4>{car.name}</h4>
                <p className="car-description">{car.description}</p>
                <div className="car-footer">
                  <span className="car-price">{car.price.toLocaleString('fr-MA')} DH</span>
                  <Link to="/produit" className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                    Détails
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center" style={{ marginTop: '3rem' }}>
            <Link to="/produit" className="btn btn-primary btn-large">
              Voir Tous les Véhicules
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Prêt à Trouver Votre Voiture de Rêve?</h2>
          <p>Contactez notre équipe d'experts pour une consultation personnalisée</p>
          <Link to="/contact" className="btn btn-secondary btn-large">
            Demander une Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
