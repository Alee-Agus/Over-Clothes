
import React from 'react';
import { X, ShoppingBag, Heart } from 'lucide-react';
import './Favorites.css';

const Favorites = ({ isOpen, onClose, items, onAddToCart, onRemoveFromFavorites }) => {
  return (
    <>
      <div className={`favorites-overlay ${isOpen ? 'open' : ''}`} onClick={onClose} />
      <div className={`favorites-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="favorites-header">
          <h2>Favoritos ({items.length})</h2>
          <button className="close-button" onClick={onClose}>
            <X size={24} />
          </button>
        </div>
        
        <div className="favorites-content">
          {items.length === 0 ? (
            <div className="empty-favorites">
              <Heart size={48} color="#ccc" />
              <p>No tienes productos favoritos</p>
            </div>
          ) : (
            <div className="favorites-items">
              {items.map(item => (
                <div key={item.id} className="favorite-item">
                  <div className="item-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="item-details">
                    <h4>{item.name}</h4>
                    <p className="item-price">${item.price}</p>
                    <div className="item-actions">
                      <button 
                        className="add-to-cart-btn"
                        onClick={() => onAddToCart(item)}
                      >
                        <ShoppingBag size={16} />
                        Agregar
                      </button>
                      <button 
                        className="remove-favorite"
                        onClick={() => onRemoveFromFavorites(item)}
                      >
                        <Heart size={16} fill="#ff4444" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Favorites;
