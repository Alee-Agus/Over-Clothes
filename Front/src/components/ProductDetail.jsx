import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ChevronLeft } from 'lucide-react';
import './ProductDetail.css';

const ProductDetail = ({ onAddToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState(null);

  // Simulamos los talles disponibles para la grilla estilo Nike
  const availableSizes = ['38', '39', '40', '40.5', '41', '42', '42.5', '43', '44', '45'];

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`http://127.0.0.1:8000/api/v1/Productos/${id}/`);
        setProduct(res.data);
      } catch (err) {
        console.error("Producto no encontrado");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <div className="detail-loading">Cargando producto...</div>;
  if (!product) return <div className="detail-error">Error 404: Producto no encontrado.</div>;

  const imageUrl = product.image 
    ? (product.image.startsWith('http') ? product.image : `http://127.0.0.1:8000${product.image}`)
    : 'https://via.placeholder.com/600?text=Sin+Imagen';

  const handleAddToCartClick = () => {
    if (!selectedSize) {
      alert("Por favor, selecciona un talle antes de agregar a la bolsa.");
      return;
    }
    // Opcional: Podés pasarle el talle al carrito sumándolo al objeto
    const productWithSize = { ...product, selectedSize };
    onAddToCart(productWithSize);
  };

  return (
    <div className="product-detail-page">
      <div className="nav-back">
        <button onClick={() => navigate(-1)} className="btn-back">
          <ChevronLeft size={20} /> Volver a la tienda
        </button>
      </div>

      <div className="nike-layout-container">
        
        {/* COLUMNA 1: Galería de miniaturas (Mock) */}
        <div className="thumbnail-gallery">
          {/* Repetimos la imagen para simular la galería de Nike */}
          {[1, 2, 3, 4, 5].map((item) => (
            <div key={item} className={`thumbnail-item ${item === 1 ? 'active-thumb' : ''}`}>
              <img src={imageUrl} alt={`Thumbnail ${item}`} />
            </div>
          ))}
        </div>

        {/* COLUMNA 2: Imagen Principal */}
        <div className="main-image-viewer">
          <div className="main-image-wrapper">
            <img src={imageUrl} alt={product.name} />
          </div>
        </div>

        {/* COLUMNA 3: Panel de Información y Compra */}
        <div className="product-buy-panel">
          
          <div className="product-header-info">
            <h1 className="product-title">{product.name}</h1>
            <p className="product-subtitle">{product.category || 'Zapatillas Urbanas'}</p>
            <p className="product-price-large">${product.price}</p>
            <p className="installment-info">Hasta 6x de ${(product.price / 6).toFixed(2)} sin interés</p>
          </div>

          {/* Simulador de variantes de color */}
          <div className="color-variants">
            <div className="color-thumb active-color">
              <img src={imageUrl} alt="Color 1" />
            </div>
            {/* Si tuvieras más colores en la base de datos, irían acá */}
          </div>

          <div className="size-selector-section">
            <div className="size-header">
              <span>Seleccionar Talle (EU)</span>
              <button className="size-guide-btn">Guía de talles</button>
            </div>
            
            <div className="size-grid">
              {availableSizes.map((size) => (
                <button 
                  key={size} 
                  className={`size-btn ${selectedSize === size ? 'selected' : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
            {!selectedSize && <p className="size-warning">Selecciona un talle para continuar.</p>}
          </div>

          <div className="action-buttons">
            <button 
              className={`add-bag-btn ${product.stock <= 0 ? 'disabled' : ''}`}
              disabled={product.stock <= 0}
              onClick={handleAddToCartClick}
            >
              {product.stock > 0 ? 'Agregar a la bolsa' : 'Agotado'}
            </button>
            <button className="favorite-action-btn">
              Favorito
            </button>
          </div>

          <div className="product-description-panel">
            <p className="stock-indicator">
              {product.stock > 0 ? `Quedan ${product.stock} unidades en stock.` : 'Sin stock disponible.'}
            </p>
            <p className="description-text">
              {product.description || "Un estilo clásico y atemporal. Diseñadas para ofrecer comodidad y durabilidad en tu día a día, combinando materiales de primera calidad con una silueta icónica."}
            </p>
            <ul className="details-list">
              <li>Color mostrado: Blanco/Negro</li>
              <li>Estilo: {product.id}</li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetail;