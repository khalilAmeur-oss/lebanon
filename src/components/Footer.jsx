import './Footer.css';
import logo1 from '../assets/logo1.jpeg';
import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_E164 } from '../config/contact';

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-main">
            <img src={logo1} alt="Lebanese House Logo" className="footer-logo" />
            <h2>Lebanese House</h2>
            <p className="footer-subtitle">L’Excellence des Saveurs Libanaises</p>
          </div>

          <div className="footer-links">
            <div className="footer-col">
              <h4>Contact</h4>
              <div className="footer-map-container" style={{ marginBottom: '12px' }}>
                <iframe
                  title="Emplacement Lebanese House"
                  src="https://maps.google.com/maps?q=36.8468017578125,10.273136138916016&z=17&output=embed"
                  width="100%"
                  height="120"
                  style={{ border: 0, borderRadius: '8px', marginBottom: '8px' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
                <p>📍 Les Berges du Lac 2, Rue Des Emeraudes</p>
              </div>
              <p>
                📞{' '}
                <a href={`tel:${CONTACT_PHONE_E164}`} className="footer-map-link">
                  {CONTACT_PHONE_DISPLAY}
                </a>
              </p>
            </div>

            <div className="footer-col">
              <h4>Horaires</h4>
              <p>Lun - Dim</p>
              <p>11h à 02h du matin</p>
            </div>

            <div className="footer-col">
              <h4>Suivez-nous</h4>
              <div className="social-icons">
                <a href="https://www.instagram.com/lebanese_housetn/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                </a>
                <a href="https://www.facebook.com/share/1AjSDyrZxR/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Lebanese House. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
