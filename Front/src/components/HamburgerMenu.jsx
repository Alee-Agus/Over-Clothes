
import React from 'react';
import { X } from 'lucide-react';
import './HamburgerMenu.css';

const HamburgerMenu = ({ isOpen, onClose, filters, onFilterChange }) => {
  const genderOptions = [
    { value: '', label: 'Todos' },
    { value: 'hombre', label: 'Hombre' },
    { value: 'mujer', label: 'Mujer' },
    { value: 'unisex', label: 'Unisex' }
  ];

  const categoryOptions = [
    { value: '', label: 'Todas las categorías' },
    { value: 'calzado', label: 'Calzado' },
    { value: 'ropa', label: 'Ropa' },
    { value: 'accesorios', label: 'Accesorios' },
    { value: 'deportes', label: 'Deportes' }
  ];

  const handleFilterChange = (filterType, value) => {
    onFilterChange(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  return (
    <>
      <div className={`menu-overlay ${isOpen ? 'open' : ''}`} onClick={onClose} />
      <div className={`hamburger-menu ${isOpen ? 'open' : ''}`}>
        <div className="menu-header">
          <h2>Filtros</h2>
          <button className="close-button" onClick={onClose}>
            <X size={24} />
          </button>
        </div>
        
        <div className="menu-content">
          <div className="filter-section">
            <h3>Género</h3>
            <div className="filter-options">
              {genderOptions.map(option => (
                <button
                  key={option.value}
                  className={`filter-option ${filters.gender === option.value ? 'active' : ''}`}
                  onClick={() => handleFilterChange('gender', option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-section">
            <h3>Categoría</h3>
            <div className="filter-options">
              {categoryOptions.map(option => (
                <button
                  key={option.value}
                  className={`filter-option ${filters.category === option.value ? 'active' : ''}`}
                  onClick={() => handleFilterChange('category', option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
          
          <div className="menu-actions">
            <button className="clear-filters" onClick={() => onFilterChange({ gender: '', category: '' })}>
              Limpiar filtros
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default HamburgerMenu;
