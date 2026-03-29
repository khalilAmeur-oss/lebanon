import './About.css';
import about1 from '../assets/about1.jpeg';
import about2 from '../assets/about2.jpeg';
import about3 from '../assets/about3.jpeg';

function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="about-content">
          <div className="about-image-grid">
            {/* Disho inspired collage of photos */}
            <img src={about1} alt="Cuisine libanaise" className="about-img img-1" />
            <img src={about2} alt="Ingrédients frais" className="about-img img-2" />
            <img src={about3} alt="Plat traditionnel" className="about-img img-3" />
          </div>

          <div className="about-text">
            <h2 className="section-title">L’Excellence des<br/>Saveurs Libanaises</h2>
            
            <div className="stars">
              <span className="star">★</span>
              <span className="star">★</span>
              <span className="star">★</span>
            </div>
            
            <p className="lead-text">
              Fondé le 14 septembre 2024 par un étudiant libanais en ingénierie industrielle 
              installé en Tunisie, The Lebanese House est né d’une ambition claire : offrir 
              une expérience culinaire libanaise authentique, raffinée et moderne.
            </p>
            <p>
              Animé par la passion de la gastronomie et l’exigence du détail, le fondateur a 
              voulu créer un concept qui unit tradition et élégance contemporaine.
            </p>

            <div className="about-features">
              <div className="feature">
                <h3>🍽️ Une Signature Culinaire Distinctive</h3>
                <p>
                  Chaque création est élaborée à partir d’ingrédients soigneusement sélectionnés. 
                  Nos recettes traditionnelles sont sublimées avec finesse pour proposer une 
                  expérience gustative premium. Du shawarma aux mezzés raffinés, chaque plat 
                  reflète le savoir-faire et l’âme du Liban 🇱🇧.
                </p>
              </div>
              
              <div className="feature">
                <h3>✨ Notre Vision</h3>
                <p>
                  Apporter en Tunisie le véritable art de vivre libanais, dans un format 
                  moderne, exigeant et accessible. 
                  <br/><br/>
                  <strong>The Lebanese House n’est pas seulement une cuisine — c’est une signature.</strong>
                </p>
              </div>
            </div>
            
            <div className="signature">
              <span className="founder-name">The Founder</span>
              <span className="founder-title">Étudiant, Ingénieur & Passionné</span>
            </div>
            
            <div className="about-bottom-image">
              <img src={about3} alt="The Lebanese House Specialty" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
