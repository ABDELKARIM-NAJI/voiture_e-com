import { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulated form submission
    console.log('Form Data:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  const contactInfo = [
    {
      icon: '📍',
      title: 'Adresse',
      details: 'Caasablanca, Maroc',
      link: '#'
    },
    {
      icon: '📞',
      title: 'Téléphone',
      details: '+212 (0) 660023478',
      link: 'tel:+212660023478'
    },
    {
      icon: '📧',
      title: 'Email',
      details: 'info@kemmoluxe.ma',
      link: 'mailto:info@kemmoluxe.ma'
    },
    {
      icon: '🕐',
      title: 'Horaires',
      details: 'Lun-Ven: 9h-20h | Sam-Dim: 10h-18h',
      link: '#'
    }
  ];

  return (
    <div className="page contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <h1>Nous Contacter</h1>
          <p>Prenez contact avec notre équipe d'experts pour une consultation personnalisée</p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="section contact-info-section">
        <div className="container">
          <div className="contact-info-grid grid grid-4">
            {contactInfo.map(info => (
              <a key={info.title} href={info.link} className="contact-info-card">
                <div className="contact-icon">{info.icon}</div>
                <h4>{info.title}</h4>
                <p>{info.details}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Form & Map Section */}
      <section className="section form-section">
        <div className="container">
          <div className="form-container-wrapper grid grid-2">
            {/* Form */}
            <div className="form-wrapper">
              <h2>Envoyez-nous un Message</h2>
              <div className="accent-line-small"></div>
              
              {submitted && (
                <div className="success-message">
                  <div className="success-icon">✓</div>
                  <p>Merci! Votre message a été envoyé avec succès. Nous vous répondrons bientôt.</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">Nom Complet *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Votre nom"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="votre.email@example.com"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Téléphone</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+212 6XX XXX XXX"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Sujet *</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Sélectionnez un sujet</option>
                    <option value="consultation">Consultation</option>
                    <option value="test-drive">Demande Essai</option>
                    <option value="financement">Financement</option>
                    <option value="maintenance">Maintenance</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Décrivez votre demande..."
                    rows="5"
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary btn-submit">
                  Envoyer le Message
                </button>
              </form>
            </div>

            {/* Info */}
            <div className="contact-info-wrapper">
              <div className="info-box">
                <h3>Informations Utiles</h3>
                <div className="accent-line-small"></div>
                
                <div className="info-section">
                  <h4>Pourquoi nous contacter?</h4>
                  <ul>
                    <li>Consultation sur les véhicules disponibles</li>
                    <li>Demandes d'essai routier</li>
                    <li>Options de financement</li>
                    <li>Service après-vente</li>
                    <li>Questions spéciales</li>
                  </ul>
                </div>

                <div className="accent-line"></div>

                <div className="info-section">
                  <h4>Temps de Réponse</h4>
                  <p>Nous répondons généralement à tous les messages dans les 2 heures pendant les heures d'ouverture.</p>
                </div>

                <div className="accent-line"></div>

                <div className="info-section">
                  <h4>Aide Immédiate?</h4>
                  <p>Appelez notre équipe directement au <strong>+212 (0) 5XX XXX XXX</strong> pour une assistance immédiate.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section faq-section">
        <div className="container">
          <h2 className="text-center">Questions Fréquentes</h2>
          <div className="accent-line"></div>

          <div className="faq-grid">
            <div className="faq-item">
              <h4>Offrez-vous des essais routiers?</h4>
              <p>Oui! Nous proposons des essais routiers gratuits pour tous les véhicules de notre catalogue. Contactez-nous pour prendre un rendez-vous.</p>
            </div>
            <div className="faq-item">
              <h4>Quelles sont les options de financement?</h4>
              <p>Nous offrons plusieurs options de financement flexible avec des partenaires bancaires de confiance. Consultez notre équipe pour les détails.</p>
            </div>
            <div className="faq-item">
              <h4>Offrez-vous une garantie?</h4>
              <p>Chaque véhicule bénéficie d'une garantie complète couvrant les défauts de fabrication et les réparations nécessaires.</p>
            </div>
            <div className="faq-item">
              <h4>Comment se fait la livraison?</h4>
              <p>Nous proposons une livraison gratuite à domicile pour tous les véhicules achetés. La livraison s'effectue dans un délai de 5 à 10 jours.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
