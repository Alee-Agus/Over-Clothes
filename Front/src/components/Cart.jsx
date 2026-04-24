import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, ArrowRight } from 'lucide-react';
import './Cart.css';

const CartPage = ({ cart, onRemoveFromCart }) => {
  // Calculamos el total sumando los precios (asegurándonos de que sean números)
  const total = cart.reduce((sum, item) => sum + parseFloat(item.price), 0);

  return (
    <div className="cart-page-container">
      <h1 className="page-title">TU BOLSA</h1>

      {cart.length === 0 ? (
        <div className="empty-state">
          <p>Tu bolsa está vacía.</p>
          <Link to="/" className="btn-primary">IR DE COMPRAS <ArrowRight size={20} /></Link>
        </div>
      ) : (
        <div className="cart-content">
          <div className="cart-items-section">
            {cart.map((item, index) => {
              // Lógica de imagen a prueba de balas
              const imageUrl = item.image 
                ? (item.image.startsWith('http') ? item.image : `http://127.0.0.1:8000${item.image}`)
                : 'https://via.placeholder.com/150';

              return (
                <div key={`${item.id}-${index}`} className="cart-item">
                  <img src={imageUrl} alt={item.name} className="cart-item-img" />
                  <div className="cart-item-details">
                    <div className="cart-item-header">
                      <h3>{item.name}</h3>
                      <p className="cart-item-price">${item.price}</p>
                    </div>
                    <p className="cart-item-category">{item.category || 'Categoría'}</p>
                    <button 
                      className="btn-remove"
                      onClick={() => onRemoveFromCart(item.id)}
                    >
                      <Trash2 size={18} /> Eliminar
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="cart-summary-section">
            <h2>RESUMEN DEL PEDIDO</h2>
            <div className="summary-row">
              <span>Subtotal ({cart.length} productos)</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Envío</span>
              <span>Gratis</span>
            </div>
            <div className="summary-row total-row">
              <span>TOTAL</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button className="btn-primary btn-checkout">
              IR A PAGAR <ArrowRight size={20} />
            </button>
            <p className="summary-note">Los métodos de pago y envío se seleccionarán en el siguiente paso.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;