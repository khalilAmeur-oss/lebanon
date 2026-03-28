import React from 'react';
import './MealCard.css';

function MealCard({ meal, onAddToCart }) {
  const imageSrc = meal.image_url || meal.image || '';

  return (
    <div className="meal-card animate-fade-in">
      <div className="meal-image-container">
        <img
          src={imageSrc || 'https://via.placeholder.com/400'}
          alt={meal.name}
          className="meal-image"
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={(e) => {
            e.currentTarget.src = 'https://via.placeholder.com/400';
          }}
        />
      </div>

      <div style={{ padding: '8px', fontSize: '12px', wordBreak: 'break-all' }}>
        <a href={imageSrc} target="_blank" rel="noreferrer">
          Ouvrir l’image
        </a>
      </div>

      <div className="meal-content">
        <h3 className="meal-name">{meal.name}</h3>
        <p className="meal-desc">{meal.description}</p>

        <div className="meal-footer">
          <span className="meal-price">{Number(meal.price).toFixed(2)} DT</span>
          <button
            className="add-to-cart-btn btn"
            onClick={() => onAddToCart(meal)}
            aria-label={`Ajouter ${meal.name} au panier`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            <span>Ajouter</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default MealCard;