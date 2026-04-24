import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import './ShopPage.css';

const ShopPage = ({ filters, onAddToCart, onToggleFavorite, favoriteItems }) => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('http://127.0.0.1:8000/api/v1/Productos/');
        setProducts(response.data);
        setFilteredProducts(response.data);
      } catch (error) {
        console.error("Error conectando con el backend:", error);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    if (!filters) return;
    let result = products;

    if (filters.category && filters.category !== 'todo') {
      result = result.filter(p => p.category === filters.category);
    }
    if (filters.gender && filters.gender !== 'todos') {
      result = result.filter(p => p.gender === filters.gender);
    }
    if (filters.search) {
      result = result.filter(p =>
        p.name.toLowerCase().includes(filters.search.toLowerCase())
      );
    }
    setFilteredProducts(result);
  }, [filters, products]);

  return (
    <div className="shop-container">
      
      <div className="hero-banner">
        <div className="hero-grid">
          <div className="hero-item">
            <img src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1000&auto=format&fit=crop" alt="Modelo Urbano 1" />
          </div>
          <div className="hero-item">
            <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop" alt="Modelo Urbano 2" />
            <div className="hero-overlay-text">
              <h2>ESTILO OVERSIZED</h2>
              <p>La nueva colección urbana ya está aquí.</p>
              <button className="hero-btn">COMPRAR AHORA</button>
            </div>
          </div>
          <div className="hero-item">
            <img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1000&auto=format&fit=crop" alt="Modelo Urbano 3" />
          </div>
        </div>
      </div>

      <h2 className="section-title">NUESTROS PRODUCTOS</h2>

      {filteredProducts.length === 0 ? (
        <p className="no-products-msg">No se encontraron productos en stock para tu búsqueda.</p>
      ) : (
        <div className="products-grid">
          {filteredProducts.map((product) => {
            const isFavorite = favoriteItems?.some(item => item.id === product.id);

            return (
              <div key={product.id} className="product-card">
                <div className="product-card-inner">
                  <div className="product-image-container">
                    <Link to={`/producto/${product.id}`}>
                      <img
                        src={
                          product.image
                            ? product.image.startsWith('http')
                              ? product.image 
                              : `http://127.0.0.1:8000${product.image}`
                            : 'https://via.placeholder.com/300?text=Sin+Imagen'
                        }
                        alt={product.name}
                        className="product-image"
                      />
                    </Link>
                    <button
                      className={`favorite-btn ${isFavorite ? 'active' : ''}`}
                      onClick={() => onToggleFavorite(product)}
                      aria-label="Agregar a favoritos"
                    >
                      <Heart fill={isFavorite ? 'red' : 'none'} stroke={isFavorite ? 'red' : 'gray'} size={24} />
                    </button>
                  </div>

                  <div className="product-info">
                    <h3>{product.name}</h3>
                    <p className="product-price">${product.price}</p>
                    <button
                      className="add-to-cart-btn"
                      onClick={() => onAddToCart(product)}
                    >
                      <ShoppingBag size={18} style={{ marginRight: '8px' }} />
                      Agregar al carrito
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ShopPage;