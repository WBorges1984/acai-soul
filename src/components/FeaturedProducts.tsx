import React from 'react';
import { products } from '../data/products';
import { Button } from './Button';
import './FeaturedProducts.css';

export const FeaturedProducts: React.FC = () => {
  const featuredProducts = products.filter(p => p.featured);

  return (
    <section className="featured" id="featured">
      <div className="container">
        <div className="featured-header">
          <span className="featured-label">Mais Vendidos</span>
          <h2>Nossos Favoritos</h2>
          <p>As delícias mais procuradas pelos nossos clientes</p>
        </div>
        <div className="featured-grid">
          {featuredProducts.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                <span className="product-badge">{product.category}</span>
              </div>
              <div className="product-content">
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <div className="product-footer">
                  <span className="product-price">R$ {product.price.toFixed(2)}</span>
                  <Button variant="primary" size="sm">
                    Pedir
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};