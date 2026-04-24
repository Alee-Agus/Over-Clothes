import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Trash2, ArrowRight, ShieldCheck } from 'lucide-react';
import './Cart.css';

const CartPage = ({ cart, onRemoveFromCart, onClearCart }) => {
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);

  const total = cart.reduce((sum, item) => sum + parseFloat(item.price), 0);

  // LÓGICA DE COMPRA Y SIMULACIÓN DE BILLETERA VIRTUAL
  const handleCheckout = async () => {
    if (cart.length === 0) return;
    
    setIsProcessing(true);
    
    // Extraemos solo los IDs para que Django los procese
    const productIds = cart.map(item => item.id);

    try {
      const response = await axios.post('http://127.0.0.1:8000/api/v1/checkout/', {
        product_ids: productIds
      });
      
      alert(`✅ ${response.data.message}\nTransferencia simulada con Mercado Pago / Ualá.`);
      onClearCart();
      navigate('/'); // Te devuelve a la tienda
      
    } catch (error) {
      console.error("Error en el checkout:", error);
      alert(`❌ Error: ${error.response?.data?.error || "Hubo un problema al procesar el pago."}`);
    } finally {
      setIsProcessing(false);
    }
  };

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
                    <p className="cart-item-category">
                      {item.category} | Talle: <strong>{item.selectedSize || 'Único'}</strong>
                    </p>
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
              <span>Envío a domicilio</span>
              <span>Gratis</span>
            </div>
            <div className="summary-row total-row">
              <span>TOTAL</span>
              <span>${total.toFixed(2)}</span>
            </div>
            
            <button 
              className="btn-primary btn-checkout" 
              onClick={handleCheckout}
              disabled={isProcessing}
            >
              {isProcessing ? 'PROCESANDO PAGO...' : 'SIMULAR PAGO SEGURO'} <ShieldCheck size={20} />
            </button>
            <p className="summary-note">Al hacer clic en Simular Pago Seguro, se procesará la transacción digital y se actualizará el stock en tiempo real en la base de datos.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;