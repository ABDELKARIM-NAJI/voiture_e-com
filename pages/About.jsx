import './About.css';

export default function About() {
  const values = [
    {
      icon: '💎',
      title: 'Excellence',
      description: 'Nous sélectionnons uniquement les meilleurs véhicules du marché'
    },
    {
      icon: '🤝',
      title: 'Intégrité',
      description: 'Transparence totale dans toutes nos transactions commerciales'
    },
    {
      icon: '🌟',
      title: 'Service Premium',
      description: 'Support client exceptionnel avant et après la vente'
    },
    {
      icon: '🔒',
      title: 'Sécurité',
      description: 'Garantie complète et protection des achats assurée'
    }
  ];

  const team = [
    {
      name: 'Ahmed Kemmol',
      role: 'Fondateur & PDG',
      icon: '👔'
    },
    {
      name: 'Fatima Bennani',
      role: 'Directrice Commerciale',
      icon: '📊'
    },
    {
      name: 'Morocco Sales Team',
      role: 'Équipe de Vente Expert',
      icon: '🎯'
    },
    {
      name: 'Support 24/7',
      role: 'Service Client',
      icon: '📞'
    }
  ];

  return (
    <div className="page about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <h1>À Propos de KEMMOLUXE</h1>
          <p>L'excellence dans le secteur automobile de luxe au Maroc</p>
        </div>
      </section>

      {/* Story Section */}
      <section className="section story-section">
        <div className="container">
          <div className="story-grid">
            <div className="story-content">
              <h2>Notre Histoire</h2>
              <div className="accent-line-small"></div>
              <p>
                KEMMOLUXE a été fondée avec une vision claire : offrir aux clients marocains l'accès aux voitures de luxe les plus prestigieuses du monde. Avec des années d'expertise dans le secteur automobile, nous nous engageons à fournir une expérience d'achat incomparable.
              </p>
              <p>
                Basée à Marrakech, notre marque s'est imposée comme leader incontesté dans le domaine du luxe automobile. Nous travaillons en partenariat avec les plus grands constructeurs mondiaux pour vous proposer une sélection exceptionnelle.
              </p>
              <p>
                Chaque véhicule que nous proposons est soigneusement testé et certifié. Nous garantissons l'authenticité, la qualité et la performance de chaque automobile de notre catalogue.
              </p>
            </div>
            <div className="story-image">
              <img src="/V5.jpg" alt="KEMMOLUXE Building" className="story-img" />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section values-section">
        <div className="container">
          <h2 className="text-center">Nos Valeurs</h2>
          <div className="accent-line"></div>
          
          <div className="values-grid grid grid-4">
            {values.map(value => (
              <div key={value.title} className="value-card">
                <div className="value-icon">{value.icon}</div>
                <h4>{value.title}</h4>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section team-section">
        <div className="container">
          <h2 className="text-center">Notre Équipe</h2>
          <div className="accent-line"></div>
          
          <div className="team-grid grid grid-4">
            {team.map(member => (
              <div key={member.name} className="team-card">
                <div className="team-avatar">{member.icon}</div>
                <h4>{member.name}</h4>
                <p className="team-role">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section stats-section">
        <div className="container">
          <div className="stats-grid grid grid-4">
            <div className="stat-card">
              <div className="stat-number">500+</div>
              <p>Véhicules Vendus</p>
            </div>
            <div className="stat-card">
              <div className="stat-number">100%</div>
              <p>Satisfaction Client</p>
            </div>
            <div className="stat-card">
              <div className="stat-number">15+</div>
              <p>Marques de Luxe</p>
            </div>
            <div className="stat-card">
              <div className="stat-number">24/7</div>
              <p>Service d'Assistance</p>
            </div>
          </div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="commitment-section">
        <div className="container">
          <h2>Notre Engagement</h2>
          <p>
            Chez KEMMOLUXE, nous ne vendons pas seulement des voitures. Nous créons des expériences inoubliables et établissons des relations durables avec nos clients. Votre satisfaction est notre priorité absolue.
          </p>
          <div className="commitment-features">
            <div className="commitment-item">
              <span>✓</span>
              <div>
                <h4>Authentification Complète</h4>
                <p>Chaque véhicule est vérifié et certifié authentique</p>
              </div>
            </div>
            <div className="commitment-item">
              <span>✓</span>
              <div>
                <h4>Financement Flexible</h4>
                <p>Options de paiement adaptées à votre budget</p>
              </div>
            </div>
            <div className="commitment-item">
              <span>✓</span>
              <div>
                <h4>Support Limité Illimité</h4>
                <p>Assistance technique et service après-vente exceptional</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
