import React, { useState } from 'react';
import { Search, User, Heart, ShoppingBag } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = ({ cartCount, favoriteCount, setFilters }) => {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState(null);

  const handleFilter = (type, value) => {
    setFilters(prev => ({ ...prev, [type]: value }));
    setActiveMenu(null); 
    navigate('/');
  };

  return (
    <header className="site-header" onMouseLeave={() => setActiveMenu(null)}>
      <div className="top-bar-black">
        <p>NUEVA COLECCIÓN OVERSIZED YA DISPONIBLE 🚀 ENVIOS A TODO EL PAÍS</p>
      </div>

      <div className="main-nav">
        <div className="nav-logo">
          <Link to="/" style={{textDecoration: 'none', color: 'black'}} onClick={() => handleFilter('category', 'todo')}>
            <h2>OVER CLOTHES</h2>
          </Link>
        </div>

        <nav className="nav-links">
          
          {/* ==================================== */}
          {/* 1. MEGA MENU: CALZADO */}
          {/* ==================================== */}
          <div className="nav-item-wrapper" onMouseEnter={() => setActiveMenu('calzado')}>
            <button className="nav-btn">CALZADO</button>
            {activeMenu === 'calzado' && (
              <div className="mega-menu">
                <div className="mega-menu-content">
                  <div className="mega-column">
                    <h3>DESTACADOS</h3>
                    <button onClick={() => handleFilter('search', 'superstar')}>Superstar</button>
                    <button onClick={() => handleFilter('search', 'samba')}>Samba</button>
                    <button onClick={() => handleFilter('search', 'gazelle')}>Gazelle</button>
                    <button onClick={() => handleFilter('search', 'jordan')}>Jordan</button>
                  </div>
                  <div className="mega-column">
                    <h3>POR DEPORTE</h3>
                    <button onClick={() => handleFilter('category', 'running')}>Running</button>
                    <button onClick={() => handleFilter('category', 'futbol')}>Fútbol</button>
                    <button onClick={() => handleFilter('category', 'basket')}>Básquet</button>
                    <button onClick={() => handleFilter('category', 'training')}>Training</button>
                  </div>
                  <div className="mega-column">
                    <h3>ESTILO DE VIDA</h3>
                    <button onClick={() => handleFilter('category', 'sneakers')}>Sneakers Urbanas</button>
                    <button onClick={() => handleFilter('category', 'skate')}>Skate</button>
                    <button onClick={() => handleFilter('category', 'plataforma')}>Con Plataforma</button>
                  </div>
                  <div className="mega-promo">
                    <img src="https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=600&auto=format&fit=crop" alt="Calzado Destacado" />
                    <div className="mega-promo-text">
                      <h4>SNEAKER CULTURE</h4>
                      <p>Pisá fuerte en la calle.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ==================================== */}
          {/* 2. MEGA MENU: MUJER */}
          {/* ==================================== */}
          <div className="nav-item-wrapper" onMouseEnter={() => setActiveMenu('mujer')}>
            <button className="nav-btn" onClick={() => handleFilter('gender', 'mujer')}>MUJER</button>
            {activeMenu === 'mujer' && (
              <div className="mega-menu">
                <div className="mega-menu-content">
                  <div className="mega-column">
                    <h3>NUEVO Y DESTACADO</h3>
                    <button onClick={() => handleFilter('gender', 'mujer')}>Novedades</button>
                    <button onClick={() => handleFilter('search', 'streetwear')}>Streetwear</button>
                    <button onClick={() => handleFilter('search', 'bestsellers')}>Los Más Vendidos</button>
                  </div>
                  <div className="mega-column">
                    <h3>ROPA</h3>
                    <button onClick={() => handleFilter('category', 'remeras')}>Remeras Oversized</button>
                    <button onClick={() => handleFilter('category', 'buzos')}>Buzos y Canguros</button>
                    <button onClick={() => handleFilter('category', 'pantalones')}>Pantalones y Calzas</button>
                    <button onClick={() => handleFilter('category', 'tops')}>Tops Deportivos</button>
                  </div>
                  <div className="mega-column">
                    <h3>CALZADO</h3>
                    <button onClick={() => handleFilter('category', 'sneakers')}>Sneakers</button>
                    <button onClick={() => handleFilter('category', 'running')}>Running</button>
                  </div>
                  <div className="mega-promo">
                    <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600&auto=format&fit=crop" alt="Colección Mujer" />
                    <div className="mega-promo-text">
                      <h4>COLECCIÓN MUJER</h4>
                      <p>Comodidad sin perder el estilo.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ==================================== */}
          {/* 3. MEGA MENU: HOMBRE */}
          {/* ==================================== */}
          <div className="nav-item-wrapper" onMouseEnter={() => setActiveMenu('hombre')}>
            <button className="nav-btn" onClick={() => handleFilter('gender', 'hombre')}>HOMBRE</button>
            {activeMenu === 'hombre' && (
              <div className="mega-menu">
                <div className="mega-menu-content">
                  <div className="mega-column">
                    <h3>NUEVO Y DESTACADO</h3>
                    <button onClick={() => handleFilter('gender', 'hombre')}>Novedades</button>
                    <button onClick={() => handleFilter('search', 'streetwear')}>Streetwear</button>
                    <button onClick={() => handleFilter('search', 'bestsellers')}>Los Más Vendidos</button>
                  </div>
                  <div className="mega-column">
                    <h3>ROPA</h3>
                    <button onClick={() => handleFilter('category', 'remeras')}>Remeras Oversized</button>
                    <button onClick={() => handleFilter('category', 'buzos')}>Buzos</button>
                    <button onClick={() => handleFilter('category', 'pantalones')}>Pantalones Cargo</button>
                    <button onClick={() => handleFilter('category', 'camisetas')}>Camisetas de Fútbol</button>
                  </div>
                  <div className="mega-column">
                    <h3>CALZADO</h3>
                    <button onClick={() => handleFilter('category', 'sneakers')}>Sneakers Urbanas</button>
                    <button onClick={() => handleFilter('category', 'botines')}>Botines</button>
                  </div>
                  <div className="mega-promo">
                    <img src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600&auto=format&fit=crop" alt="Colección Hombre" />
                    <div className="mega-promo-text">
                      <h4>COLECCIÓN HOMBRE</h4>
                      <p>Rendimiento y actitud.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ==================================== */}
          {/* 4. MEGA MENU: OUTLET */}
          {/* ==================================== */}
          <div className="nav-item-wrapper" onMouseEnter={() => setActiveMenu('outlet')}>
            <button className="nav-btn nav-highlight" onClick={() => handleFilter('category', 'outlet')}>OUTLET</button>
            {activeMenu === 'outlet' && (
              <div className="mega-menu">
                <div className="mega-menu-content">
                  <div className="mega-column">
                    <h3>POR CATEGORÍA</h3>
                    <button onClick={() => handleFilter('category', 'sale-calzado')}>Calzado en Sale</button>
                    <button onClick={() => handleFilter('category', 'sale-ropa')}>Ropa en Sale</button>
                    <button onClick={() => handleFilter('category', 'sale-accesorios')}>Accesorios</button>
                  </div>
                  <div className="mega-column">
                    <h3>POR GÉNERO</h3>
                    <button onClick={() => handleFilter('gender', 'hombre')}>Sale Hombre</button>
                    <button onClick={() => handleFilter('gender', 'mujer')}>Sale Mujer</button>
                  </div>
                  <div className="mega-column">
                    <h3>MÁS BUSCADOS</h3>
                    <button onClick={() => handleFilter('search', 'ultimos-talles')}>Últimos Talles</button>
                    <button onClick={() => handleFilter('search', 'descuentos-50')}>50% de Descuento</button>
                  </div>
                  <div className="mega-promo">
                    <img src="https://images.unsplash.com/photo-1607083206869-4c76720d23fb?q=80&w=600&auto=format&fit=crop" alt="Outlet y Sale" />
                    <div className="mega-promo-text">
                      <h4 style={{color: '#e32b2b'}}>MID SEASON SALE</h4>
                      <p>Hasta agotar stock.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

        </nav>

        <div className="nav-icons">
          <div className="search-bar">
            <input 
              type="text" 
              placeholder="Buscar" 
              onChange={(e) => handleFilter('search', e.target.value)}
            />
            <Search size={20} className="search-icon" />
          </div>
          
          <Link to="/login" className="icon-btn"><User size={24} color="black" /></Link>
          <Link to="/favoritos" className="icon-btn">
            <Heart size={24} color="black" />
            {favoriteCount > 0 && <span className="badge">{favoriteCount}</span>}
          </Link>
          <Link to="/carrito" className="icon-btn">
            <ShoppingBag size={24} color="black" />
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </Link>
        </div>
      </div>

      <div className="promo-bar-gray">
        <p>TU EXPERIENCIA PERSONALIZADA TE ESPERA. <Link to="/login">INICIÁ SESIÓN Y DESCUBRILA.</Link></p>
      </div>
    </header>
  );
};

export default Navbar;