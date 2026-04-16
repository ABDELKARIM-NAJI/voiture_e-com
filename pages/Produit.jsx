import { useState } from 'react';
import './Produit.css';

export default function Produit() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const cars = [
    {
      id: 1,
      name: 'Ferrari SF90 Stradale',
      category: 'hypercar',
      price: 8500000,
      year: 2024,
      power: '963 ch',
      acceleration: '2.5s (0-100)',
      description: 'Hypercar hybride haute performance avec technologie V12 révolutionnaire',
      image: '/V1.jpg'
    },
    {
      id: 2,
      name: 'Lamborghini Revuelto',
      category: 'hypercar',
      price: 7200000,
      year: 2024,
      power: '1016 ch',
      acceleration: '2.5s (0-100)',
      description: 'Premier hyper-SUV Lamborghini avec design futuriste impressionnant',
      image: '/V2.jpg'
    },
    {
      id: 3,
      name: 'Porsche 911 Turbo S',
      category: 'sport',
      price: 4500000,
      year: 2024,
      power: '650 ch',
      acceleration: '2.7s (0-100)',
      description: 'Sportive emblématique allemande avec performance exceptionnelle',
      image: '/V3.jpg'
    },
    {
      id: 4,
      name: 'McLaren 720S',
      category: 'supercar',
      price: 5800000,
      year: 2024,
      power: '720 ch',
      acceleration: '2.9s (0-100)',
      description: 'Supercar britannique avec aérodynamique avancée',
      image: '/V4.jpg'
    },
    {
      id: 5,
      name: 'BMW M760i xDrive',
      category: 'luxe',
      price: 2800000,
      year: 2024,
      power: '625 ch',
      acceleration: '3.3s (0-100)',
      description: 'Berline luxe allemande avec technologie de pointe',
      image: '/V5.jpg'
    },
    {
      id: 6,
      name: 'Mercedes-AMG S63',
      category: 'luxe',
      price: 3200000,
      year: 2024,
      power: '630 ch',
      acceleration: '3.3s (0-100)',
      description: 'Berline de prestige avec confort ultime et performance',
      image: '/V6.jpg'
    },
    {
      id: 7,
      name: 'Aston Martin DB12',
      category: 'sport',
      price: 5200000,
      year: 2024,
      power: '680 ch',
      acceleration: '3.2s (0-100)',
      description: 'Gran turismo britannique d\'exception avec charme intemporel',
      image: '/V1.jpg'
    },
    {
      id: 8,
      name: 'Rolls-Royce Ghost',
      category: 'luxe',
      price: 9800000,
      year: 2024,
      power: '571 ch',
      acceleration: '4.6s (0-100)',
      description: 'Symbole suprême du luxe et du prestige automobile',
      image: '/V2.jpg'
    },
    {
      id: 9,
      name: 'Bugatti Bolide',
      category: 'hypercar',
      price: 12500000,
      year: 2024,
      power: '1850 ch',
      acceleration: '2.17s (0-100)',
      description: 'Hypercar la plus puissante au monde jamais créée',
      image: '/V3.jpg'
    },
    {
      id: 10,
      name: 'Pagani Utopia',
      category: 'hypercar',
      price: 11800000,
      year: 2024,
      power: '864 ch',
      acceleration: '2.8s (0-100)',
      description: 'Chef-d\'œuvre artisanal italien de mécanique et design',
      image: '/V4.jpg'
    },
    {
      id: 11,
      name: 'Bentley Flying Spur',
      category: 'luxe',
      price: 4100000,
      year: 2024,
      power: '635 ch',
      acceleration: '3.8s (0-100)',
      description: 'Berline grand tourisme britannique d\'une extrême élégance',
      image: '/V5.jpg'
    },
    {
      id: 12,
      name: 'Ferrari F8 Tributo',
      category: 'sport',
      price: 6500000,
      year: 2024,
      power: '710 ch',
      acceleration: '2.9s (0-100)',
      description: 'Berlinetta sportive hommage à l\'héritage Ferrari',
      image: '/V6.jpg'
    }
  ];

  const categories = [
    { id: 'all', label: 'Tous', icon: '🚗' },
    { id: 'hypercar', label: 'Hypercars', icon: '⚡' },
    { id: 'supercar', label: 'Supercars', icon: '🔥' },
    { id: 'sport', label: 'Sportives', icon: '🏁' },
    { id: 'luxe', label: 'Luxe', icon: '👑' }
  ];

  const filteredCars = selectedCategory === 'all' 
    ? cars 
    : cars.filter(car => car.category === selectedCategory);

  return (
    <div className="page produit-page">
      {/* Hero */}
      <section className="produit-hero">
        <div className="container">
          <h1>Notre Catalogue Exclusif</h1>
          <p>Découvrez notre sélection de véhicules de luxe premium</p>
        </div>
      </section>

      {/* Filters */}
      <section className="section filters-section">
        <div className="container">
          <h2 className="text-center">Filtrer par Catégorie</h2>
          <div className="filters-container">
            {categories.map(category => (
              <button
                key={category.id}
                className={`filter-btn ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                <span className="filter-icon">{category.icon}</span>
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Cars Grid */}
      <section className="section cars-section">
        <div className="container">
          <div className="cars-showcase-grid grid grid-3">
            {filteredCars.map(car => (
              <div key={car.id} className="car-showcase-card">
                <div className="car-showcase-image">
                  <img src={car.image} alt={car.name} className="car-image-img" />
                </div>
                <div className="car-showcase-content">
                  <div className="car-header">
                    <h3>{car.name}</h3>
                    <span className="car-year">{car.year}</span>
                  </div>
                  <p className="car-description">{car.description}</p>
                  
                  <div className="car-specs">
                    <div className="spec">
                      <span className="spec-label">Puissance</span>
                      <span className="spec-value">{car.power}</span>
                    </div>
                    <div className="spec">
                      <span className="spec-label">0-100 km/h</span>
                      <span className="spec-value">{car.acceleration}</span>
                    </div>
                  </div>

                  <div className="accent-line-small"></div>

                  <div className="car-footer-showcase">
                    <div>
                      <p className="price-label">Prix</p>
                      <p className="price-value">{car.price.toLocaleString('fr-MA')} DH</p>
                    </div>
                    <button className="btn btn-primary btn-contact">Nous Contacter</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredCars.length === 0 && (
            <div className="no-results">
              <p>Aucun véhicule trouvé pour cette catégorie.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
