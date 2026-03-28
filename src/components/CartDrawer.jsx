import { useState } from 'react';
import './CartDrawer.css';

function CartDrawer({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem }) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerNote, setCustomerNote] = useState('');

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleWhatsAppOrder = (e) => {
    e.preventDefault();
    
    if (cartItems.length === 0) return;
    if (!customerName || !customerPhone) {
      alert("Veuillez remplir votre nom et votre numéro de téléphone.");
      return;
    }

    const total = calculateTotal().toFixed(2);
    
    let message = `Bonjour, je souhaite passer une commande chez The Lebanese House.\n\n`;
    message += `Nom : ${customerName}\n`;
    message += `Téléphone : ${customerPhone}\n\n`;
    message += `Commande :\n`;
    
    cartItems.forEach(item => {
      message += `- ${item.name} x${item.quantity} — ${(item.price * item.quantity).toFixed(2)} DT\n`;
    });
    
    message += `\nTotal : ${total} DT\n`;
    
    if (customerNote) {
      message += `\nNote : ${customerNote}\n`;
    }
    
    message += `\nMerci.`;

    const whatsappNumber = "21655186055"; 
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className={`cart-overlay ${isOpen ? 'open' : ''}`}>
      <div className="cart-backdrop" onClick={onClose}></div>
      <div className="cart-drawer">
        <div className="cart-header">
          <h2>Votre Panier</h2>
          <button className="close-btn" onClick={onClose} aria-label="Fermer le panier">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>

        <div className="cart-content">
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="empty-cart-icon"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
              <p>Votre panier est vide.</p>
              <button className="btn btn-secondary" onClick={onClose}>Découvrir le menu</button>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cartItems.map(item => (
                  <div key={item.id} className="cart-item">
                    <img src={item.image} alt={item.name} className="cart-item-img" />
                    <div className="cart-item-details">
                      <h4>{item.name}</h4>
                      <div className="cart-item-price-actions">
                        <span className="cart-item-price">{(item.price * item.quantity).toFixed(2)} DT</span>
                        <div className="quantity-controls">
                          <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}>-</button>
                          <span>{item.quantity}</span>
                          <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}>+</button>
                        </div>
                      </div>
                    </div>
                    <button className="remove-item-btn" onClick={() => onRemoveItem(item.id)} aria-label="Supprimer">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                    </button>
                  </div>
                ))}
              </div>

              <div className="cart-summary">
                <div className="cart-total">
                  <span>Total :</span>
                  <span>{calculateTotal().toFixed(2)} DT</span>
                </div>
              </div>

              <form className="checkout-form" onSubmit={handleWhatsAppOrder}>
                <h3>Informations de commande</h3>
                <div className="form-group">
                  <label htmlFor="name">Nom / Prénom *</label>
                  <input 
                    type="text" 
                    id="name" 
                    value={customerName} 
                    onChange={(e) => setCustomerName(e.target.value)} 
                    required 
                    placeholder="Votre nom"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Téléphone *</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    value={customerPhone} 
                    onChange={(e) => setCustomerPhone(e.target.value)} 
                    required 
                    placeholder="Votre numéro de téléphone"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="note">Note (optionnel)</label>
                  <textarea 
                    id="note" 
                    value={customerNote} 
                    onChange={(e) => setCustomerNote(e.target.value)} 
                    placeholder="Instructions spéciales..."
                    rows="2"
                  ></textarea>
                </div>
                
                <button type="submit" className="btn btn-primary btn-block whatsapp-btn">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                  Confirmer sur WhatsApp
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default CartDrawer;
