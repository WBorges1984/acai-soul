import React, { useState } from 'react';
import { menuItems } from '../data/products';
import './Menu.css';

export const Menu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('Açaí');
  const categories = ['Açaí', 'Smoothies', 'Sorvetes', 'Combos'];

  const filteredItems = menuItems.filter(item => item.category === activeCategory);

  return (
    <section className="menu" id="menu">
      <div className="container">
        <div className="menu-header">
          <span className="menu-label">Cardápio</span>
          <h2>Nossas Opções</h2>
          <p>Escolha seu favorito e peça agora mesmo</p>
        </div>
        <div className="menu-tabs">
          {categories.map((category) => (
            <button
              key={category}
              className={`menu-tab ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="menu-grid">
          {filteredItems.map((item) => (
            <div key={item.id} className="menu-item">
              <div className="menu-item-info">
                <h4>{item.name}</h4>
                <span>{item.description}</span>
              </div>
              <div className="menu-item-price">
                <span>R$ {item.price.toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};