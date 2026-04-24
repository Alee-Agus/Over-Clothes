import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ShopPage from './components/ShopPage';
import ProductDetail from './components/ProductDetail';
import Navbar from './components/Navbar';
import CartPage from './components/Cart';
import FavoritesPage from './components/Favorites';
import LoginPage from './components/LoginModal';

function App() {
  const [cart, setCart] = useState([]);
  const [favoriteItems, setFavoriteItems] = useState([]);
  const [filters, setFilters] = useState({ category: 'todo', gender: 'todos', search: '' });

  const handleAddToCart = (product) => {
    if (product.stock > 0) {
      setCart([...cart, product]);
      alert(`${product.name} agregado al carrito!`);
    } else {
      alert("Lo sentimos, no hay stock disponible.");
    }
  };

  // NUEVA FUNCIÓN: Para borrar cosas del carrito
  const handleRemoveFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const handleToggleFavorite = (product) => {
    const isFav = favoriteItems.find(item => item.id === product.id);
    if (isFav) {
      setFavoriteItems(favoriteItems.filter(item => item.id !== product.id));
    } else {
      setFavoriteItems([...favoriteItems, product]);
    }
  };

  return (
    <Router>
      <Navbar 
        cartCount={cart.length} 
        favoriteCount={favoriteItems.length} 
        setFilters={setFilters} 
      />
      
      <Routes>
        <Route 
          path="/" 
          element={
            <ShopPage 
              onAddToCart={handleAddToCart} 
              onToggleFavorite={handleToggleFavorite}
              favoriteItems={favoriteItems}
              filters={filters} 
            />
          } 
        />
        <Route 
          path="/producto/:id" 
          element={<ProductDetail onAddToCart={handleAddToCart} />} 
        />
        
        {/* RUTAS NUEVAS CONECTADAS */}
        <Route 
          path="/carrito" 
          element={
            <CartPage 
              cart={cart} 
              onRemoveFromCart={handleRemoveFromCart} 
            />
          } 
        />
        <Route 
          path="/favoritos" 
          element={
            <FavoritesPage 
              favoriteItems={favoriteItems} 
              onAddToCart={handleAddToCart} 
              onToggleFavorite={handleToggleFavorite} 
            />
          } 
        />
        <Route 
          path="/login" 
          element={<LoginPage />} 
        />
      </Routes>
    </Router>
  );
}

export default App;