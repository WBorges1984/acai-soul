import React from 'react';
import { benefits } from '../data/products';
import './Benefits.css';

export const Benefits: React.FC = () => {
  return (
    <section className="benefits" id="about">
      <div className="container">
        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <div key={index} className="benefit-card">
              <div className="benefit-icon">{benefit.icon}</div>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};