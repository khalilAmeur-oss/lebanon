import './Footer.css';
import logo1 from '../assets/logo1.jpeg';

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
              <p>
                <a href="https://www.google.com/maps/place/36%C2%B050'41.3%22N+10%C2%B010'12.5%22E/@36.8448031,10.1675624,17z/data=!3m1!4b1!4m4!3m3!8m2!3d36.8448031!4d10.1701373!18m1!1e1?entry=ttu&g_ep=EgoyMDI2MDMyNC4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer" className="footer-map-link">
                  📍 Menzah 5, Tunisie
                </a>
              </p>
              <p>📞 +216 55 186 055</p>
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
