import React from 'react';
import { Button } from './Button';
import './Hero.css';

export const Hero: React.FC = () => {
  return (
    <section className="hero">
      <div className="hero-background">
        <img 
          src="https://images.unsplash.com/photo-1590301157890-4810ed352733?w=1920&h=1080&fit=crop" 
          alt="Açaí delicious"
        />
        <div className="hero-overlay"></div>
      </div>
      <div className="hero-content">
        <h1 className="hero-title">
          O Açaí Mais <span>Delicioso</span> da Cidade
        </h1>
        <p className="hero-subtitle">
          Feito com ingredientes frescos e naturais, direto da Amazônia para sua mesa
        </p>
        <div className="hero-buttons">
          <Button variant="secondary" size="lg">
            Ver Cardápio
          </Button>
          <Button variant="outline" size="lg">
            Nos Visite
          </Button>
        </div>
      </div>
      <div className="hero-scroll">
        <span>Scroll</span>
        <div className="scroll-indicator"></div>
      </div>
    </section>
  );
};