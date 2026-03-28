import React, { useState, useEffect } from 'react';
import MealCard from './MealCard';
import { supabase } from '../lib/supabase';
import './Menu.css';

function Menu({ onAddToCart }) {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('id', { ascending: true });
        
      if (error) {
        console.error('Error fetching menu:', error);
      } else {
        // Filter only available in frontend, or backend (we do it frontend here to allow admin to see if it's there? No, we filter unavailable ones)
        setMeals((data || []).filter(item => item.available));
      }
      setLoading(false);
    };

    fetchProducts();
  }, []);

  return (
    <section id="menu" className="section menu-section">
      <div className="container">
        <div className="menu-header">
          <h2 className="menu-title">Explore Our Menu</h2>
          <div className="menu-divider"></div>
          <p className="menu-subtitle">Découvrez notre sélection de spécialités libanaises préparées avec passion</p>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#555' }}>Chargement du menu...</div>
        ) : (
          <div className="menu-grid">
            {meals.map(meal => (
              <MealCard 
                key={meal.id} 
                meal={meal} 
                onAddToCart={onAddToCart} 
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Menu;
