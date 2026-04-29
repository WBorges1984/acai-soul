import React from 'react';
import './Footer.css';

export const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#" className="footer-logo">
              Açai<span>Soul</span>
            </a>
            <p>O melhor açaí da cidade, feito com amor e ingredientes frescos.</p>
            <div className="footer-social">
              <a href="#" aria-label="Instagram">📸</a>
              <a href="#" aria-label="WhatsApp">💬</a>
              <a href="#" aria-label="Facebook">👍</a>
            </div>
          </div>

          <div className="footer-links">
            <h4>Links Rápidos</h4>
            <ul>
              <li><a href="#menu">Cardápio</a></li>
              <li><a href="#featured">Promoções</a></li>
              <li><a href="#about">Sobre Nós</a></li>
              <li><a href="#contact">Contato</a></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4>Contato</h4>
            <ul>
              <li>Rua das Palmeiras, 123</li>
              <li>(11) 99999-9999</li>
              <li>contato@acaisoul.com.br</li>
            </ul>
          </div>

          <div className="footer-newsletter">
            <h4>Newsletter</h4>
            <p>Receba promoções exclusivas</p>
            <form className="newsletter-form">
              <input type="email" placeholder="Seu e-mail" />
              <button type="submit">OK</button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Açai Soul. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};