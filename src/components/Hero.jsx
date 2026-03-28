import './Hero.css';
import heroImg from '../assets/food.png.jpeg';

function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-background">
        <img
          src={heroImg}
          alt="Lebanese Food"
          className="hero-background-img"
        />
        <div className="hero-overlay"></div>
      </div>
      <div className="hero-content">
        <div className="hero-text animate-fade-in">
          <div className="badge-wrap">
            <span className="badge">Depuis 2024</span>
          </div>
          <h2 className="hero-title">Lebanese<br />House</h2>
          <p className="hero-subtitle">
            Saveurs libanaises authentiques,<br />raffinées et modernes
          </p>
          <div className="hero-actions">
            <a href="#menu" className="btn btn-primary">Voir le menu</a>
            <a href="#menu" className="btn btn-secondary">Commander maintenant</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
