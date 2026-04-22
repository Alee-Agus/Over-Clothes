
import React, { useState, useEffect } from 'react';
import { Heart, ShoppingBag } from 'lucide-react';
import './ShopPage.css';

const ShopPage = ({ filters, onAddToCart, onToggleFavorite, favoriteItems }) => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

  // Datos de ejemplo de productos
  const mockProducts = [
    {
      id: 1,
      name: 'Stan Smith Originals',
      price: 89.99,
      image: '/placeholder.svg',
      gender: 'unisex',
      category: 'calzado',
      featured: true
    },
    {
      id: 2,
      name: 'Ultraboost 22',
      price: 159.99,
      image: '/placeholder.svg',
      gender: 'hombre',
      category: 'calzado',
      featured: true
    },
    {
      id: 3,
      name: 'Camiseta 3-Stripes',
      price: 24.99,
      image: '/placeholder.svg',
      gender: 'mujer',
      category: 'ropa',
      featured: false
    },
    {
      id: 4,
      name: 'Mochila Classic',
      price: 39.99,
      image: '/placeholder.svg',
      gender: 'unisex',
      category: 'accesorios',
      featured: true
    },
    {
      id: 5,
      name: 'NMD_R1 V2',
      price: 129.99,
      image: '/placeholder.svg',
      gender: 'mujer',
      category: 'calzado',
      featured: false
    },
    {
      id: 6,
      name: 'Sudadera Essentials',
      price: 59.99,
      image: '/placeholder.svg',
      gender: 'hombre',
      category: 'ropa',
      featured: true
    }
  ];

  useEffect(() => {
    setProducts(mockProducts);
  }, []);

  useEffect(() => {
    let filtered = products;
    
    if (filters.gender && filters.gender !== '') {
      filtered = filtered.filter(product => product.gender === filters.gender);
    }
    
    if (filters.category && filters.category !== '') {
      filtered = filtered.filter(product => product.category === filters.category);
    }
    
    setFilteredProducts(filtered);
  }, [products, filters]);

  const isFavorite = (productId) => {
    return favoriteItems.some(item => item.id === productId);
  };

  const displayProducts = filteredProducts.length > 0 ? filteredProducts : products;

  return (
    <div className="shop-page">
      <div className="hero-section">
        <h1>Productos Destacados</h1>
        <p>Descubre la última colección de Adidas</p>
      </div>
      
      <div className="products-grid">
        {displayProducts.map(product => (
          <div key={product.id} className="product-card">
            <div className="product-image">
              <img src={product.image} alt={product.name} />
              <button 
                className={`favorite-btn ${isFavorite(product.id) ? 'favorited' : ''}`}
                onClick={() => onToggleFavorite(product)}
              >
                <Heart size={20} fill={isFavorite(product.id) ? '#ff4444' : 'none'} />
              </button>
            </div>
            
            <div className="product-info">
              <h3 className="product-name">{product.name}</h3>
              <p className="product-price">${product.price}</p>
              
              <button 
                className="add-to-cart-btn"
                onClick={() => onAddToCart(product)}
              >
                <ShoppingBag size={16} />
                Agregar al carrito
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShopPage;
