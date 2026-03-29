import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useNavigate } from 'react-router-dom';
import './Header.css';

function Header({ onOpenCart, cartCount }) {
  const [session, setSession] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };

  return (
    <header className="header">
      <div className="container header-content">
        <div className={`hamburger ${isMobileMenuOpen ? 'open' : ''}`} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>

        <div className="logo">
          <span className="logo-the"></span>
          <br />
          <h1 className="logo-main">Lebanese<br />House</h1>
        </div>

        <nav className="desktop-nav">
          <a href="/#hero">Accueil</a>
          <a href="/#about">Notre Histoire</a>
          <a href="/#menu">Menu</a>
        </nav>

        <div className="header-actions">
          {session ? (
            <>
              <button className="auth-btn" onClick={() => navigate('/admin')}>Dashboard</button>
              <button className="auth-btn logout-btn" onClick={handleLogout}>Déconnexion</button>
            </>
          ) : (
            <button className="auth-btn" onClick={() => navigate('/login')}>Connexion</button>
          )}

          {onOpenCart && (
            <button className="cart-btn" onClick={onOpenCart} aria-label="Ouvrir le panier">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
          )}
        </div>
      </div>
      
      <div className={`mobile-nav ${isMobileMenuOpen ? 'open' : ''}`}>
        <a href="/#hero" onClick={() => setIsMobileMenuOpen(false)}>Accueil</a>
        <a href="/#about" onClick={() => setIsMobileMenuOpen(false)}>Notre Histoire</a>
        <a href="/#menu" onClick={() => setIsMobileMenuOpen(false)}>Menu</a>
      </div>
    </header>
  );
}

export default Header;
