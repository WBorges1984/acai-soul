import React from 'react';
import { testimonials } from '../data/products';
import './Testimonials.css';

export const Testimonials: React.FC = () => {
  return (
    <section className="testimonials">
      <div className="container">
        <div className="testimonials-header">
          <span className="testimonials-label">Depoimentos</span>
          <h2>O que nossos clientes dizem</h2>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-stars">
                {Array.from({ length: testimonial.rating }, (_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>
              <p className="testimonial-text">"{testimonial.text}"</p>
              <div className="testimonial-author">
                <img src={testimonial.image} alt={testimonial.name} />
                <span>{testimonial.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};