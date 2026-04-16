import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content grid grid-3">
          <div className="footer-section">
            <h4>KEMMOLUXE</h4>
            <p>Le premier choix pour les voitures de luxe au Maroc. Qualité, élégance et prestige garantis.</p>
            <div className="social-links">
              <a href="#" title="Facebook">f</a>
              <a href="#" title="Instagram">📷</a>
              <a href="#" title="Twitter">𝕏</a>
              <a href="#" title="LinkedIn">in</a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Navigation Rapide</h4>
            <ul>
              <li><a href="#home">Accueil</a></li>
              <li><a href="#produit">Produits</a></li>
              <li><a href="#about">À Propos</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact</h4>
            <p>
              <strong>Téléphone:</strong><br/>
              +212 (0) 5XX XXX XXX
            </p>
            <p>
              <strong>Email:</strong><br/>
              info@kemmoluxe.ma
            </p>
          </div>
        </div>

        <div className="accent-line" style={{ margin: '2rem 0' }}></div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} KEMMOLUXE. Tous droits réservés.</p>
          <div className="footer-links">
            <a href="#">Politique de Confidentialité</a>
            <span>•</span>
            <a href="#">Conditions d'Utilisation</a>
            <span>•</span>
            <a href="#">Mentions Légales</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
